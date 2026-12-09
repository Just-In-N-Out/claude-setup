# Small admin-page fixes: company sign-in link, setup count, workspace rename history

Cards: [Bug: no page links to company sign-in](https://app.clickup.com/t/1k5ntztyukj) (F-007), [Bug: admin home says setup is 2 of 3 done](https://app.clickup.com/t/1k5ntztyukh) (F-003), [Bug: renaming the workspace is not recorded in Change history](https://app.clickup.com/t/1k5ntztyukp) (F-009).
Repo: `leorna-control-plane` only. Planned 2026-12-09 on `main` = `4a3a8fdb41ea89d21a16944c8766b3694141d70a` (local `main`, `origin/main` and GitHub `main` all equal; main's CI green on it). Client `main` = `004242ce943999f570dd10becd4ae28938a874e8` (not touched). No open PRs in the control plane.
Plan only: nothing built, no test run, no server contacted.

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. Pipeline: this is over the Mini bar.** It touches 5 source files, adds a step to the three sign-in handlers, needs an admins-only check there, writes audit rows, and one fix (the setup count) is a design choice (Q3).
- A ⭐ Full pipeline for the whole job
- B Mini as agreed
- C Mini for link + history; the setup fix as its own Full job

**Q2. How do unmerged fixes get onto the live server?** It runs `main`. No agent-only way to swap its image exists today: the installer's "resume" redeploy is Windows-only (`internal/installer/savedstate/dpapi_other.go:7`), the `scw` tool is not installed, and agents hold no Scaleway key. This answer is the same for all four Sprint 12 jobs.
- A ⭐ One combined candidate, one fresh install, after reviews
- B Per job: redeploy its image with a Scaleway key you make
- C Local copy now; live server only after merge to main
- D Each job gets its own fresh install (4 installs)

With A: when the four jobs' reviews say MOVE ON, one agent merges the four reviewed heads into a local-only branch (never pushed), runs the installer from that worktree with local image mode (`LEORNA_IMAGE_SOURCE=local`, Docker on the desktop), and you sign in to Scaleway and press Install in a fresh project (or after you delete today's server). Today's `main` server stays useful as the "before" picture. A fresh install is also what this job's setup fix, the installer sign-in job and the teardown job need anyway.

**Q3. Where does the starter pack get loaded, if not when setup is opened?**
- A ⭐ When an admin signs in (no extra click)
- B Only by the "Load starter pack" button (+1 click)
- C Also on the admin home (a page view still changes state)

**Q4. One branch for the three bugs?** They are independent, but two share `internal/web/handler.go`.
- A ⭐ One branch, one PR, one commit per bug
- B Three branches and three PRs

**Q5. Name of the new Change history row** (rows can never be edited, so the name is permanent).
- A ⭐ `workspace.update`, target `workspace` (like `team.update`)
- B `workspace.rename`, target `workspace`
- C `tenant.update`, target the tenant ID (shows the ID on the page)

## Playback

Three small bugs on the admin pages, found in the Sprint 11 hunt, fixed in one job:
1. **Company sign-in has no link.** Its settings page works, but no page links to it; an admin must type the address. Add a link named "Company sign-in" on the admin home and on Workspace.
2. **Setup count is wrong on the first visit.** A fresh install's admin home says "Setup: 2 of 3 done" until someone opens the setup page, and merely opening that page loads the starter pack. The home must show the real state from the first visit, and opening a page must change nothing.
3. **Workspace rename leaves no trace.** Renaming the workspace writes nothing to Change history. It must write a row: who, from what, to what, when.

## Acceptance criteria (all proposed: the cards have none)

- AC1 (proposed): On a server where company sign-in is available, the admin home's link row has a link with the text "Company sign-in" that leads to the company sign-in settings page (`/admin/sso`) — test `TestAdminHomeLinksToCompanySignIn`
  Verify: unit test (renders `/admin` with company sign-in wired, asserts `<a href="/admin/sso">Company sign-in</a>` in the link row). Browser, local copy and live server: open the admin home, click "Company sign-in", expect the page headed company sign-in settings; screenshot `ac1-home-link.png` (the link row only).
- AC2 (proposed): On such a server the Workspace page has a link whose text starts with "Company sign-in" that leads to `/admin/sso` — test `TestWorkspacePageLinksToCompanySignIn`
  Verify: unit test on the rendered Workspace page. Browser, local copy and live server: admin home → Workspace → click "Company sign-in", expect the settings page; screenshot `ac2-workspace-link.png` (the tile only: the page also shows the handle and the ID, which must not be in the picture).
- AC3 (proposed): On a server where company sign-in is not available (no HTTPS public address, so the service is not wired), neither the admin home nor Workspace shows the link — test `TestCompanySignInLinkHiddenWhenUnavailable`
  Verify: unit test (both pages rendered with company sign-in not wired; `/admin/sso` absent from both). Terminal capture of the test run, `ac3-link-hidden.png`. No live check: the live server has an HTTPS address.
- AC4 (proposed): With auto-setup on and an empty database, the first admin home an administrator sees after signing in says "Setup complete", without anyone having opened the setup page — test `TestAutoSetupFinishesAtSignInSoFirstAdminHomeIsComplete`
  Verify: Postgres test (auto-setup on, sign in through the real `/dev/login` route, first `GET /admin` contains "Setup complete" and not "of 3 done", no request to `/admin/setup` made). Browser on a fresh local copy of the head, and on the fresh candidate install: new browser, open the admin home, read the setup box; screenshot `ac4-first-visit-complete.png`. On the base the same steps show "Setup: 2 of 3 done".
- AC5 (proposed): Opening the setup page changes nothing: with the starter pack not loaded, `GET /admin/setup` any number of times loads no pack, adds no Change history row and sends no auto-refresh, and the page offers the starter-pack step's own button — test `TestOpeningSetupPageChangesNothing`
  Verify: Postgres test (auto-setup on, a session made without the sign-in route so the pack is still missing; three GETs; then pack still missing, audit row count unchanged, body has `action="/admin/setup/pack"` and no `http-equiv="refresh"`). Live server: note the number of Change history rows, open setup twice, reload Change history, same number; screenshot `ac5-setup-open-no-change.png` (terminal capture of the test, plus the before/after counts).
- AC6 (proposed): Renaming the workspace adds exactly one Change history row with action `workspace.update`, target `workspace`, the renaming admin as actor, the old name in "before" and the new name in "after" — test `TestWorkspaceRenameIsRecordedInChangeHistory`
  Verify: Postgres store test (rename, then `ListAudit`: one new row with those values). Browser, local copy and live server: Workspace → type a new name → Save name → admin home → Change history, top row is `workspace.update` with both names; then rename back (a second row); screenshot `ac6-history-row.png` (Action, Target, Before, After and time columns of that row; no ID column).
- AC7 (proposed): A rename that is refused or changes nothing writes no Change history row: a non-admin (refused, name unchanged), a blank name and a name over 200 characters (refused, name unchanged), and the same name again (accepted, no row) — test `TestWorkspaceRenameRefusedOrUnchangedWritesNoHistory`
  Verify: Postgres store test, one sub-test per case, each asserting the audit row count and the stored name. Terminal capture `ac7-refused-no-row.png`. No live check (needs a non-admin user; the test covers it).
- AC8 (proposed): The task "Turn on company sign-in" (T3 of the Sprint 11 click baseline) needs 0 typed addresses (baseline 1) and 2 clicks (baseline 1), every step reachable from links on screen, and the new count is recorded against the baseline in `clicks/T3-after.json` — test `t3-after-count`
  Verify: the hunt's T3 walk, rerun by an agent with the same counting rule on a local copy of the head (admin home → click "Company sign-in" → 4 fields → click "Save company sign-in") and on the base (the link click is impossible; 1 typed address). Terminal capture of the count, `ac8-t3-count.png`. Live server: the link click only (AC1's live check); the Save is not repeated live (see Live checks).

No `(live)` AC: an agent can run every check. Justin's part is his Scaleway sign-in and the Install press for the candidate install (Q2), and every delete.

## Root cause (file:line on `main` 4a3a8fd; all three still present, read from the code)

1. **F-007.** The admin home's link row, `internal/web/handler.go:842`, lists 19 links and none is `/admin/sso`. The Workspace template (`internal/web/workspace_view.go:119`, one long line) has links only to `/admin`, `/admin/teams`, `/admin/projects`, `/admin/packs`. The page itself is served (`internal/web/sso.go:51`, route `GET /admin/sso`) and `internal/sso/README.md:9` tells admins to open it. `git grep '/admin/sso'` finds no `href` outside the page's own forms.
2. **F-003.** Two facts together:
   - The admin home only reads setup state (`internal/web/handler.go:622-624` calls `setupState`). With auto-setup on, `setupState` presents the control plane's own database as ready (`internal/web/setup.go:109-112`), so a fresh install counts "provider" and "database" as done and "pack" as not done: 2 of 3 (template at `handler.go:834`).
   - The only thing that loads the pack without a click is the setup page's own render: `internal/web/setup.go:129-131` passes `advance = handler.autoSetup`, and `setup.go:148-153` then calls `autoAdvanceSetup`, which runs `runPackLoad` (`setup.go:361-368`). So a `GET /admin/setup` writes the pack (and its `pack.seed` audit row, `internal/store/postgres/packs.go:66`), and nothing else does.
3. **F-009.** `internal/store/postgres/tenants.go:18-38`: `UpdateTenantName` is one bare `UPDATE tenants SET name=…` on the pool, with no transaction and no `appendAudit` call. Team renames do it in a transaction and write `team.update` (`internal/store/postgres/teams.go:138-153`). Its only caller is the Workspace form (`internal/web/workspace_view.go:101`).

Not a schema or API change: `audit_records.action` is free text (`migrations/000004_audit.up.sql:5`), and the contract's `AuditRecord.action` is a plain string (`contracts/control-plane.openapi.yaml:1886`). No migration, no OpenAPI edit. It is a new data write (immutable rows) inside a tenant-scoped, admin-gated store call.

## The fix

1. **F-007.** A boolean "company sign-in is wired" (`handler.sso != nil`) goes into the admin home's and the Workspace page's template data; each shows the link only when true.
2. **F-003 (Q3 A).** A small helper runs auto-setup's pending step when an administrator signs in; the three browser sign-in handlers call it after the session is issued. The setup page stops advancing anything on GET, so its auto-refresh goes too. When the sign-in load fails it is logged, sign-in goes on, the home honestly says "2 of 3", and the setup page's existing "load the starter pack" button (a POST) finishes it.
3. **F-009.** `UpdateTenantName` runs in one transaction: lock and read the old name, run the existing admin-gated `UPDATE` unchanged, append the audit row when the name changed, commit.

## Tasks (in order; one commit per bug; test first, see each RED fail for the right reason)

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna-control-plane-workflow.md` (Postgres test container) and `references/gates.md`.

**Task 0. Worktree.** Fetch `main` over HTTPS through gh; worktree `~/Leorna/1k5ntztyukj-admin-small-fixes`, branch `feat/1k5ntztyukj-admin-small-fixes`, from `origin/main` (expected `4a3a8fd`; if it moved, say so and diff the touched files). Start the Postgres test container; the Postgres tests below skip without `LEORNA_TEST_DATABASE_URL`, so every run of them is `-v` and must show PASS, not SKIP.

**Task 1. F-007, the links.** Commit `feat(1k5ntztyukj): link company sign-in from the admin home and Workspace`.
- Tests (new file `internal/web/company_signin_link_test.go`): `TestAdminHomeLinksToCompanySignIn`, `TestWorkspacePageLinksToCompanySignIn`, `TestCompanySignInLinkHiddenWhenUnavailable`. Build the handlers as `TestAdminHomeLinksThirdPartyContent` (`internal/web/third_party_content_test.go:248`) and `workspace_view_test.go` (`newWorkspaceTestHandler`) do; wire company sign-in by setting `handler.sso` to a non-nil `*sso.Service`. RED: the first two fail on the missing `href`; the third is green on base (a regression guard, say so in the log).
- `internal/web/handler.go`: add `SSO bool` to `adminPageData`; set `SSO: handler.sso != nil` in `admin()` (near L638); in the link row (L842) insert, right after the Workspace link, `{{if .SSO}} · <a href="/admin/sso">Company sign-in</a>{{end}}`.
- `internal/web/workspace_view.go`: add `SSO bool` to the page data struct (L62-67), set from `handler.sso != nil`; in the tile grid add, after the Catalog tile, `{{if .SSO}}<div class="stat"><b>Sign-in</b><span class="muted">Your identity provider</span><br><a href="/admin/sso">Company sign-in →</a></div>{{end}}`.

**Task 2. F-009, the history row.** Commit `feat(1k5ntztyukp): record workspace renames in Change history`.
- Tests (new file `internal/store/postgres/tenants_audit_test.go`, set up like `audit_test.go:14-40`): `TestWorkspaceRenameIsRecordedInChangeHistory` and `TestWorkspaceRenameRefusedOrUnchangedWritesNoHistory` (sub-tests: member, blank, 201 characters, same name). Also a supporting test that a second tenant's admin sees no row of the first tenant's rename (`ListAudit` as the other tenant). RED: the first fails with 0 rows. The second is green on base (no row is ever written there): it guards the new code, and Task 4's mutants prove it can fail.
- `internal/store/postgres/tenants.go`, `UpdateTenantName`: keep `orgScope` and the name validation first, as now. Then `tx, err := database.pool.Begin(ctx)` with `defer tx.Rollback`; `SELECT name FROM tenants WHERE id=$1 FOR UPDATE` into `previous`; the existing `UPDATE … WHERE id=$1 AND EXISTS(… a.role='admin') RETURNING …` statement byte for byte, on `tx` (`pgx.ErrNoRows` still means `org.ErrForbidden`); when `previous != tenant.Name`, `database.appendAudit(ctx, tx, actor, "workspace.update", "workspace", map[string]string{"name": previous}, map[string]string{"name": tenant.Name})`; `tx.Commit`. Errors go through `orgError` as now. Two constants beside the function for the action and the target.
- The admin check stays the SQL `EXISTS` guard: do not swap it for `beginOrg`, which answers differently for a user row that is gone.

**Task 3. F-003, the setup count.** Commit `feat(1k5ntztyukh): finish auto-setup at sign-in, not when setup is opened`.
- Tests (in `internal/web/setup_auto_test.go`, on `newSetupFixture`): `TestAutoSetupFinishesAtSignInSoFirstAdminHomeIsComplete` (enable auto-setup and dev sign-in, `GET /dev/login` with a cookie jar, then `GET /admin`), `TestOpeningSetupPageChangesNothing` (session through `fixture.login`, which does not pass a sign-in route). Supporting tests, one per remaining call site and one for the guard: a Google sign-in and a company sign-in each finish auto-setup (use the existing fakes of `handler_test.go` and `sso_integration_test.go`); a non-admin's sign-in under auto-setup loads nothing (no pack, no library or seed-base rows) and still signs in; with auto-setup off, sign-in loads nothing; a failing pack load does not fail the sign-in. RED: the first fails with "2 of 3 done"; the second fails because the three GETs load the pack.
- `internal/web/setup.go`: new method `autoSetupAtSignIn(ctx context.Context, session store.Session)`: return unless `handler.autoSetup && handler.setupWired()`; `ctx = auth.WithSession(ctx, session)` (the stores refuse a context without the tenant; this is what `requireSession` gives a signed-in request, `handler.go:585`); return unless `handler.service.AuthorizeAdmin(ctx, session.Principal)` is nil (the same check as `requireAdmin`, `internal/web/roles.go:23`; any error means do nothing); read `setupState`; if not ready, `handler.autoAdvanceSetup(ctx, session.Principal, progress)`. Log a warning on a state error (guard `handler.logger != nil`, as `devLoginHandler` does). It never writes to the response and never returns an error.
- Call it once in each browser sign-in handler, after the credentials are issued and before the cookies are set: the Google callback (`internal/web/handler.go`, just above L457), `devLoginHandler` (after the `bootstrapLoader` block, above L482) and the company sign-in callback (`internal/web/sso.go`, above L201).
- `internal/web/setup.go`: `renderSetup` no longer advances. Remove the `advance` parameter of `renderSetupPage` and its block (L146-153), the `AutoRefresh` field and the `<meta http-equiv="refresh">` line (L409), and `setupIsAdvancing` (L181-195) with `TestSetupIsAdvancing`: nothing can set them any more. Update the two other `renderSetupPage` callers (L271, L276).
- `TestAutoSetupUsesControlPlaneDatabase` (named in `README.md:409`) polls the setup page today; rewrite it to sign in through `/dev/login` and then read the page once, keeping its two assertions (database and pack done; no second database).

**Task 4. Mutants (cap every run: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 …`).** Each must be killed by a named test, then restored: drop the `appendAudit` call; drop the `previous != tenant.Name` check; swap before and after; append the row outside the transaction; drop the `AuthorizeAdmin` check in `autoSetupAtSignIn`; drop each of the three call sites in turn; put the GET advance back; drop each `{{if .SSO}}`.

**Task 5. Local copy, pictures, click count.** Run the head as a local copy with dev sign-in and auto-setup on against an empty Postgres (the hunt's recipe: `~/Leorna/1k5ntztwv8w-hunt/driver/local`, copied to scratch; the hunt repo is read only). One picture per AC into `~/.hermes/plans/leorna/evidence/1k5ntztyukj/` under the names above. Rerun the hunt's T3 walk (`driver/walks`) with the link click in place of the typed address, on head and on base; write `clicks/T3-after.json` (same fields as the baseline's T3 entry, plus `baseline` copied from it) and `clicks/T3-after.jsonl`. Look at every picture: no address bar, tenant ID, workspace handle, token or email; no banner or label added.

**Task 6. Gates.** `make check` in the control plane with the Postgres container (it includes `contracts-check`, which must show the contract untouched), plus the AC tests by name with `-v -count=1`. `git diff --name-only origin/main...HEAD` lists no `.github/` path, no migration and no `contracts/` file. Stop at `ready-for-review`. Never push.

**Task 7. Docs & records (last).**
- `README.md:404-409`: auto-setup now finishes when an admin signs in, the setup page is a review page that changes nothing, and the test names cited there match the new ones.
- `internal/web/README.md` (setup section near L236) and `internal/onboarding/README.md:65` where they describe the wizard advancing itself.
- `internal/sso/README.md:9` and `:13`: "open **Company sign-in** from the admin home (or Workspace)" in place of the typed address.
- `delivery/stories.json`: one entry per card (`1k5ntztyukj`, `1k5ntztyukh`, `1k5ntztyukp`), appended as text at the end, the PR number added by the finisher once the PR exists.
- Hand-over drafts (finisher; never pushed or posted unasked): PR text, review prompt, one closing comment per card (`clickup-evidence.md` format: what was done, what was verified, AC table, gates, the live run), and one line for the [Polish: Install, first-run & Org](https://app.clickup.com/t/1k5ntztwv91) card: "T3 Turn on company sign-in: 2 clicks, 0 typed addresses (Sprint 11 baseline: 1 click, 1 typed address)".
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/web/handler.go`, `internal/web/workspace_view.go`, `internal/web/setup.go`, `internal/web/sso.go`, `internal/store/postgres/tenants.go`.
Tests: `internal/web/company_signin_link_test.go` (new), `internal/web/setup_auto_test.go`, `internal/store/postgres/tenants_audit_test.go` (new).
Docs and records: `README.md`, `internal/web/README.md`, `internal/onboarding/README.md`, `internal/sso/README.md`, `delivery/stories.json`.
Not touched: migrations, `contracts/`, `.github/`, the client repo, `deploy/local/`.

## Live checks (run by agents; the planner contacted no server)

**When:** after the review loop says MOVE ON on the story's head, by the verifier and then, separately, by the blind auditor. Each reads the address from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) and never prints it. Pictures are cropped to the result; nothing with the address, tenant ID, workspace handle, token or email leaves the machine.

**Which server (Q2 A):** the fresh install of the combined candidate. Its record (`~/.hermes/plans/leorna/live/candidate.json`, written by the agent that builds it: combined commit, each job's head, image digest) must list this story's reviewed head, and the checker proves `git merge-base --is-ancestor <story head> <combined commit>` before the first check. Until that install exists the live checks are NOT VERIFIED and block acceptance; the verifier and auditor can prove every AC on a local copy meanwhile, but the hand-over waits for the live run. Today's `main` server is used only for the "old code" side (read only, no writes).

| # | AC | Steps on the candidate install | Expected | Picture |
|---|---|---|---|---|
| L1 | for AC1 | New browser → admin home → click "Company sign-in" | Company sign-in settings page, 1 click, nothing typed | `live/l1-home-link.png` |
| L2 | for AC2 | Admin home → Workspace → click "Company sign-in" | Same page | `live/l2-workspace-link.png` |
| L3 | for AC4 | New browser (a fresh sign-in), open the admin home, without opening setup | Setup box says "Setup complete" | `live/l3-first-visit.png` |
| L4 | for AC5 | Change history: count the rows. Open setup twice. Change history again | Same count; no new `pack.seed` row | `live/l4-no-change.png` |
| L5 | for AC6 | Workspace → note the name → rename to "Sprint 12 check" → Save → Change history; then rename back | Top row `workspace.update`, target `workspace`, before = old name, after = "Sprint 12 check"; a second row for the way back | `live/l5-history-row.png` |

Criteria 3, 7 and 8 have no live step (see their Verify lines). L5 writes two permanent history rows and changes the shown workspace name for about a minute: the orchestrator runs it when no sibling job is mid-check on the same server. Nothing here saves company sign-in settings on the server, so the sign-in job's live checks are not disturbed. Agents delete nothing in the cloud.

If Justin picks Q2 C instead: L1 to L5 run on a local copy before the merge and again on the live server once it runs a `main` that holds the merge. With B: the same table, on the redeployed image, then back to `main`'s image.

## Overlap and merge order

- **`1k5ntztyukc` (raw JSON errors):** will edit `internal/web/workspace_view.go` (`workspaceForm`/`workspaceError`, L79-117) and very likely the Workspace template to show an inline error. That template is one line (L119), and Task 1 edits the same line: a certain text conflict for whichever merges second, resolved by keeping both insertions. Its tests share `workspace_view_test.go` helpers (this plan adds a new test file to stay out of it).
- **`1k5ntztyukn` (Dev Admin sign-in):** will edit the sign-in handlers in `internal/web/handler.go` (L440-560), maybe `internal/web/sso.go` and `internal/installer/orchestrator/steps.go:161-164` (which sets dev mode and auto-setup for every install). Text conflicts are possible around the three `autoSetupAtSignIn` calls, and there is a hidden dependency with no text conflict: any new sign-in route that job adds must also call `autoSetupAtSignIn`, or a fresh install shows "2 of 3" again. Whichever of the two merges second adds that call and a test for it.
- **`1k5ntztyx6q` (teardown IAM cleanup):** installer and Scaleway code only; no shared file.
- **All four:** each appends to `delivery/stories.json`, so every merge after the first conflicts there (take main's file, append the entry as text).
- **Other work:** no open PR; the local `feat/` branches from November are all merged or parked and none touches these lines.
- **Order:** it can run in parallel with all three. Suggested merge order: this job first (smallest), then `1k5ntztyukc`, then `1k5ntztyukn`; each later one brings `main` in (a merge, never a rebase) and reruns its gates and AC tests.

## Choices and assumptions

- The link shows only when company sign-in is wired, so no page links to a page that answers "unavailable".
- Link text is the card's: "Company sign-in". No link is added on the setup page (the card's "expected" names only the home and Workspace).
- The history row's actor is shown as the page shows every actor today (the user's ID); showing names is a separate matter.
- The target is the constant `workspace`, not the tenant ID, so the ID is not put on the Change history page; the row is tied to its tenant by the `tenant_id` column as every row is.
- A rename to the same name writes no row, as `team.update` does (`teams.go:148-150`).
- An admin already signed in when a server is upgraded to this build, on a tenant whose pack was never loaded, sees "2 of 3" until the next sign-in or until pressing the pack button on the setup page. This goes in the PR notes.
- Commits carry each bug's own card ID; the branch carries the first card's.

## Risks

- **Sign-in path.** The new call sits in all three sign-in handlers. It must never fail or slow a sign-in beyond the one-time pack load (which the setup page did before, in the same request style). Covered by the "failing load does not fail sign-in" and "auto-setup off" tests.
- **Admins only.** `runPackLoad` seeds shared base and library rows before the admin-gated pack write, and until now it sat behind `requireAdmin`. Since PR #159 a new sign-in on DEV joins as a member, so the helper's `AuthorizeAdmin` check is a real guard; it has its own test and mutant.
- **Tests that silently skip.** Five of the eight AC tests need Postgres; a run without the container passes by skipping. Every role runs them `-v` and reads PASS.
- **Live check needs the candidate on a server** (Q2). Without an answer the live part stays NOT VERIFIED.
- **Evidence leaks.** The admin home and Workspace show the tenant ID and handle; Change history shows IDs. Every picture is cropped and looked at before use.
- **Not proven by the planner:** the code above was read, not compiled, and no RED was run (Mini-mode planning). The builder proves each RED on the base before the fix.

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the admin check and the audit write), `multi-tenant-auth-management` and `security-best-practices` (tenant-scoped write, sign-in handlers), `playwright` for the pictures. Reviewers: `requesting-code-review`, `code-review-practice`, plus the two specialists. Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
Not needed: `backend-data-migrations` (no migration), `api-contract-drift-guard` (the contract is untouched; it is the only one of these with a "Mandatory Validation and Agent Defect Loop", and it is not loaded).

## Done bar

Every AC accepted on one reviewed head with its test and picture; `make check` green; main's CI green on the PR; after the merge `python3 scripts/check-story-shippable.py <id>` passes for each of the three cards; the three closing comments and the click-count line drafted; the live table run on the candidate install. Nothing pushed or posted until Justin says so.

## Other things found (not folded in)

- Change history shows the actor as a raw user ID, so "who" is not readable without a lookup (`internal/web/audit.go:63`). Low; an improvement idea.
- The desktop helpers `~/Leorna/run-leorna-installer.cmd`, `reopen-leorna-installer.cmd` and `start-leorna-demo.cmd` still pin November's image (noted 2026-12-07 in `live-server-testing.md`); anyone using them for the candidate install gets old code. Medium for Q2 A.
- The installer's redeploy ("resume") works only on Windows (`internal/installer/savedstate/dpapi_other.go`), so a server installed from Ubuntu cannot be given a new image by the installer at all. Medium; it is why Q2 exists.
- `internal/web/sso.go:38` says the company sign-in routes answer 404 when the service is not wired, while `ssoAdminSave` answers 503 (`sso.go:252-254`); the comment or the code is off. Low; not checked further.
