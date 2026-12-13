# Admins are told when someone else changed the workspace name meanwhile

Card: [Admins are told when someone else changed the workspace name meanwhile](https://app.clickup.com/t/1k5ntztyuny) (user story, Improvement Ideas, page `/admin/workspace`; Sprint 11 hunt finding F-025).
Repo: `leorna-control-plane` only. Planned 2026-12-13 on **`8d014ca4c010f9cacb804ffa130bc95afc647cb5`** (branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown`: main `9851218` + the small admin fixes and teardown leftovers, not merged yet). GitHub `main` = local `origin/main` = `9851218b00191ac3b246f94f4ced90d3b4ec95a9`.
One of five admin-console stories planned at the same time (`1k5ntztyuna`, `1k5ntztyuny`, `1k5ntztyunw`, `1k5ntztyun2`, `1k5ntztyukv`): built on five branches, then combined into one branch and one PR.
Plan only: nothing built in the repo, no ClickUp write, no server contacted. The change was tried out in scratch copies of `8d014ca` (see "Proof from the planner's prototype").

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. How does the admin confirm after the warning?**
- A ⭐ Same page: button "Save name anyway" + a "Keep" link
- B Same page, the button still says "Save name"
- C A separate "Are you sure?" page

**Q2. A save from a Workspace page that was opened before this update** (its form has no "what I saw" mark, so the server can't tell whether the name changed)?
- A ⭐ Ask to confirm once ("This page was out of date")
- B Save it as today, with no warning

**Q3. Should the warning say who renamed it?**
- A ⭐ No: only the new name; Change history has who and when
- B Yes: "<admin> renamed it at <time>" (one more read)

**Q4. The live check renames the Sprint 12 workspace and back** (each run leaves 3 Change history rows that can never be removed; the rename-history story's live check left such rows too).
- A ⭐ Yes: rename, check, rename back
- B No live rename: local copy only, live check NOT VERIFIED

## Playback

Two admins have the Workspace page open. The first renames the workspace. The second, whose page still shows the old name, types another name and saves. Today the second save simply wins: nobody is told, and the first admin's name is gone. Wanted: the second save is **not** applied. The page comes back showing the name the workspace has now, says the typed name was not saved, and asks the admin to confirm ("Save name anyway") or keep the current name.

The card's note "neither rename appears in Change history" is already fixed on `8d014ca` (rename history, card 1k5ntztyukp): both renames are recorded there. Only the warning is missing.

## Acceptance criteria (AC1 is the card's; the others are proposed)

- AC1 (card): Saving a name that changed since the page loaded shows the current name and asks to confirm. — test `TestRenameConflictAC1SavingOverAnotherAdminsRenameShowsTheCurrentNameAndAsksToConfirm`
  Verify: Postgres test through the real routes, two admins in two browser sessions. Both open Workspace ("Acme"); the first saves "First name"; the second, from the page opened before, saves "Second name". Expected: the Workspace page again (status 409, HTML), heading "First name", one sentence beside the name field: `This workspace was renamed to "First name" meanwhile, so "Second name" was not saved. Press Save name anyway to rename it to "Second name", or keep "First name".`, the field still holds "Second name", a button "Save name anyway" and a link `Keep "First name"`; the stored name is still "First name" and Change history has only the first rename; following Keep shows the page with no warning. Same result when the second admin saves the old name "Acme" back unchanged. Browser, local copy: the same steps in two browser contexts, screenshot `ac1-warning.png` (the warning, field, button and link only). **Live server:** check L1.
- AC2 (proposed): On that warning, pressing "Save name anyway" saves the admin's name, and Change history then shows both renames, each with its own admin, old name and new name — test `TestRenameConflictAC2SaveNameAnywaySavesTheNameAndHistoryShowsBothRenames`
  Verify: Postgres test, continuing AC1's steps: the second admin presses the button on the warning page. Expected: 303 back to Workspace, stored name "Second name", Change history has exactly two workspace rows: Acme → First name by the first admin, First name → Second name by the second; the page shows "Second name" and no warning. Browser, local copy: screenshot `ac2-history-both.png` (Change history filtered to target `workspace`: Action, Target, Before, After and time of the two rows; no Actor ID column). **Live server:** check L2.
- AC3 (proposed): When the name changes once more while the warning is on screen, "Save name anyway" does not save: the warning comes again with the newest name, and only a confirmation made on a page that shows the newest name saves — test `TestRenameConflictAC3WarningComesAgainWhenTheNameChangesOnceMoreBeforeConfirming`
  Verify: Postgres test: after AC1's warning (current "First name") the first admin renames to "Third name"; the second presses "Save name anyway" on the old warning. Expected: 409 again, the sentence now names "Third name", stored name "Third name"; pressing the button on that second warning saves "Second name" (303), and Change history has three rows in that order. Browser, local copy: screenshot `ac3-warning-again.png`. No live check (same code path as L1; it would add two more permanent rows).
- AC4 (proposed): A refused name in between does not switch the warning off: after a name of only spaces was refused on the out-of-date page, a good name saved from that same page still gets the warning and is not saved — test `TestRenameConflictAC4WarningStillComesAfterARefusedNameOnTheOutOfDatePage`
  Verify: Postgres test: the first admin renames to "First name"; the second, on the page opened before, saves three spaces (400, the usual sentence "Enter a workspace name: 1 to 200 characters, not only spaces.", no rename warning), then types "Second name" on that page and saves. Expected: 409 with AC1's sentence, stored name "First name", one Change history row. Browser, local copy: screenshot `ac4-warning-after-refused.png`. No live check.
- AC5 (proposed): A save from a Workspace page opened before this update (a form with no mark of the name it showed) is not applied: the page comes back saying it was out of date, shows the current name and asks to confirm — test `TestRenameConflictAC5SaveFromAPageOpenedBeforeThisCheckAsksToConfirm`
  Verify: Postgres test: a form post with only the CSRF token and the name "Second name", nobody else having renamed. Expected: 409, heading "Acme", sentence `This page was out of date, so "Second name" was not saved. The workspace is named "Acme". Press Save name anyway to rename it to "Second name", or keep "Acme".`, stored name "Acme", no Change history row; pressing "Save name anyway" then saves (303, one row). Browser, local copy: remove the hidden field from the form in the page, save; screenshot `ac5-out-of-date.png`. No live check.
- AC6 (proposed): When two admins save different names at the same moment from pages that both show the old name, exactly one name is saved, the other admin gets the warning, and Change history has exactly one row — test `TestRenameConflictAC6TwoSavesAtTheSameMomentOneIsSavedAndTheOtherIsWarned`
  Verify: Postgres test: the test holds the workspace's row, sends both saves, waits until the database shows both waiting, then lets go. Expected: one answer 303 and one 409 whose sentence names the saved name; one Change history row, Acme → the saved name. Nothing visual: terminal capture of the run, `ac6-same-moment.png`. No live check (needs a hold on the database row).

No `(live)` AC: an agent can run every check, the two live ones included. Justin's part is one round of installer clicks for the redeploy.

The other half of every criterion, "a save from an up-to-date page goes through exactly as before", is true on the old code too, so it is not a criterion of its own: it is the supporting test `TestRenameConflictNeverWarnsFromAnUpToDatePage` (green on old and new code) and the existing Workspace tests.

## Current behaviour (file:line on `8d014ca`; the gap is still there)

- The rename form posts two fields, `csrfToken` and `name`: `internal/web/workspace_view.go:138` (the template, one long line; the form is in its last `<section>`).
- The handler passes only the typed name to the store: `internal/web/workspace_view.go:113`.
- The store (`internal/store/postgres/tenants.go:26-66`) opens a transaction, reads and locks the current name (`:40`, `SELECT name … FOR UPDATE`), runs the admin-guarded `UPDATE` (`:48-51`) and writes a Change history row when the name changed (`:58-62`). Nothing compares the current name with the name the admin's page showed, so whoever saves last wins.
- Proven on `8d014ca`: all six AC tests fail there, five with "the save answered 303, want the Workspace page again under 409" and AC6 with "the two saves answered 303 and 303" (`planner/red-base-8d014ca.log`).
- No API is involved: `UpdateTenantName` has one caller, the Workspace form (`git grep UpdateTenantName 8d014ca`: the handler, the store, tests). No OpenAPI change, no migration, no new table or column.

## The change

1. **The page says what it saw.** The rename form gets one hidden field, `seenName`: a mark of the workspace name the page shows (a SHA-256 of the name, as 64 hex characters). A digest, not the name, because a browser rewrites line breaks inside a field's value, so a name could come back different from how it was stored and the admin could never confirm. It is not a secret and gives no permission: any admin may rename; it only tells the server which name the admin was looking at.
2. **The store compares before it saves.** `UpdateTenantName` takes the mark as a fourth argument. Inside its transaction, after the row lock and after the admin-guarded `UPDATE` ran, a rename that would change the name is kept only if the name read under the lock still has that mark; otherwise it returns the new error `store.ErrTenantNameChanged` and the transaction rolls back. A save of the name the workspace already has changes nothing and is accepted without a mark, as today. The check sits after the guarded `UPDATE` so a non-admin is still answered Forbidden, whatever mark they send.
3. **The page comes back with the current name (Q1 A).** On that error the handler shows the Workspace page again under 409: the heading and the sentence carry the current name (one read, so they always agree), the field keeps what was typed, the button reads "Save name anyway", a link `Keep "<current name>"` goes back to the plain page. The form on this page carries the mark of the current name, so pressing the button is the confirmation, and if the name changed yet again the same check warns again (AC3).
4. **A refused name keeps the old mark.** When a name is refused (only spaces, too long) the page that comes back keeps the mark the admin's form already had, never a fresh one: it is still the page they opened earlier (AC4). A posted value that is not 64 hex characters is not echoed (the field is left empty).
5. **No mark at all (Q2 A).** A form without the field, as every Workspace page opened before this update has, is treated the same way but with the sentence "This page was out of date…", because the server cannot know that anything was renamed.

Not changed: who may rename (admin only, same SQL guard), CSRF, the 400 page for a refused name, the 303 after a save, the Change history row and its names, every other page.

Wording follows the console's existing sentences ("That team was deleted meanwhile, so nobody was added.") and reuses the existing `.page-notice` style: no new CSS.

## Proof from the planner's prototype (scratch copies of `8d014ca`, own Postgres container; files in `~/.hermes/plans/leorna/evidence/1k5ntztyuny/planner/`)

- `workspace_rename_conflict_postgres_test.go`: the six AC tests and the supporting test, final text. It names no new symbol and no form field, so it compiles on the old code.
- `red-base-8d014ca.log`: that file alone on `8d014ca`: AC1 to AC6 FAIL for the reasons above, the supporting test passes.
- `prototype.patch`: the source and test changes below as one diff against `8d014ca` (`git apply` it in a scratch copy to see them; the builder still works test first).
- `green-head.log` (the seven tests, three runs in a row, all pass), `green-store.log` (the store's rename tests, old and new, pass), `green-web-all.log` (the whole `internal/web` package passes, 370 s on a busy desktop; run just before the AC6 test's wait query moved to a second pool, after which the seven were run again), `vet-head.log` (`go vet ./...` clean: nothing else calls or implements the changed signature).
- `mutants.log` and `mutants/`: each deliberate break in "Task 4" and the tests that failed on it (8 of 8 killed).
- The patch was applied to a fresh export of `8d014ca` and gave the same eight files byte for byte.

## Tasks (in order; test first; see each RED fail for the reason given)

Size: about 45 to 75 minutes of building (the code exists as a tried patch), plus `make check` and the pictures.

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna-control-plane-workflow.md` (Postgres test container, Playwright notes) and `leorna/references/gates.md`.

**Task 0. Worktree.** `git -C ~/Leorna/leorna-control-plane worktree add ~/Leorna/1k5ntztyuny-workspace-rename-conflict -b feat/1k5ntztyuny-workspace-rename-conflict 8d014ca4c010f9cacb804ffa130bc95afc647cb5` (from `8d014ca`, not `main`; no upstream). Go: `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH with `GOTOOLCHAIN=local`. Start your own Postgres test container (image `postgres:18.6-alpine3.23`, database name ending in `_test`, a free 127.0.0.1 port, removed at the end); never use another agent's container. The tests below skip without `LEORNA_TEST_DATABASE_URL`: every run is `-v` and must show PASS, not SKIP. Runs of the whole `internal/web` package take over 3 minutes on a busy desktop: run them in the background and poll.

**Task 1. RED.** Copy `planner/workspace_rename_conflict_postgres_test.go` to `internal/web/` byte for byte. Run `go test ./internal/web -run '^TestRenameConflict' -count=1 -v`. Expected: the six `TestRenameConflictAC…` tests FAIL (five with "the save answered 303, want the Workspace page again under 409", AC6 with "the two saves answered 303 and 303"), `TestRenameConflictNeverWarnsFromAnUpToDatePage` passes. Use the anchored pattern: a bare `-run TestAC1` also runs other stories' `TestAC1…` tests in this package.

**Task 2. The store.**
- New file `internal/store/tenant_name.go`: `var ErrTenantNameChanged = errors.New("store: workspace name changed since it was shown")` and `func TenantNameMark(name string) string` (hex of `sha256.Sum256([]byte(name))`), each with the comment in the patch. A new file, not `store.go`, so sibling stories' edits there can't collide.
- `internal/store/postgres/tenants.go`: `UpdateTenantName(ctx, actor, name, seen string)`. Inside `if previous != tenant.Name {`, before `appendAudit`: `if store.TenantNameMark(previous) != seen { return store.Tenant{}, store.ErrTenantNameChanged }` (the deferred rollback undoes the `UPDATE`). Keep the row lock, the guarded `UPDATE` and the order exactly as they are; extend the doc comment as in the patch.
- `internal/store/postgres/tenants_audit_test.go`: the five existing calls get the mark of the name stored at that point (`store.TenantNameMark("Acme")`, and `store.TenantNameMark("Sprint 12 check")` for the rename back). No assertion changes.
- New file `internal/store/postgres/tenants_seen_test.go` (from `planner/`): `TestWorkspaceRenameIsHeldBackUnlessTheCallerSawTheCurrentName`, `TestWorkspaceRenameByANonAdminIsForbiddenWhateverTheMark`, `TestTenantNameMarkIsStableAndTellsNamesApart`.

**Task 3. The page.** `internal/web/workspace_view.go`:
- `workspaceStore.UpdateTenantName` gets the fourth argument; add `const seenNameField = "seenName"`, `type workspaceHeld struct { Typed string; Unmarked bool }` and `var nameMarkPattern = regexp.MustCompile(`^[0-9a-f]{64}$`)`.
- `renderWorkspace(w, r, status, notice, held *workspaceHeld)`: after the tenant is read, `seen := store.TenantNameMark(tenant.Name)`; when `held == nil && notice.On("rename", "")` use the posted mark instead if it matches `nameMarkPattern`, else `""`. Add `Seen string` and `Held *workspaceHeld` to the page data. `workspaceView` passes `nil`.
- `workspaceForm`: read `seen := r.PostForm.Get(seenNameField)`, pass it to the store; on `store.ErrTenantNameChanged` call `renderWorkspace(w, r, http.StatusConflict, formNotice{}, &workspaceHeld{Typed: strings.TrimSpace(r.PostForm.Get("name")), Unmarked: seen == ""})`. This branch sits beside the existing `org.ErrInvalid` one, so it runs only after the CSRF check, like every page-again answer.
- The template's rename section becomes (the rest of the line is untouched):
  `<section><h2>Rename workspace</h2>{{with .Held}}<p class="page-notice" id="name-changed" role="alert">{{if .Unmarked}}This page was out of date, so "{{.Typed}}" was not saved. The workspace is named "{{$.Tenant.Name}}".{{else}}This workspace was renamed to "{{$.Tenant.Name}}" meanwhile, so "{{.Typed}}" was not saved.{{end}} Press Save name anyway to rename it to "{{.Typed}}", or keep "{{$.Tenant.Name}}".</p>{{end}}<form method="post" action="/admin/workspace"><input type="hidden" name="csrfToken" value="{{.CSRF}}"><input type="hidden" name="seenName" value="{{.Seen}}"><label for="name">Workspace name</label><input id="name" name="name" value="{{if .Held}}{{.Held.Typed}}{{else if .Notice.On "rename" ""}}{{.Notice.Value "name"}}{{else}}{{.Tenant.Name}}{{end}}" maxlength="200" required{{with .Notice.At "rename" "" "name"}} aria-invalid="true" aria-describedby="name-error"{{end}}{{if .Held}} aria-describedby="name-changed"{{end}}><br>{{with .Notice.At "rename" "" "name"}}<p class="field-error" id="name-error" role="alert">{{.}}</p>{{end}}<button type="submit">{{if .Held}}Save name anyway{{else}}Save name{{end}}</button>{{if .Held}} <a href="/admin/workspace">Keep "{{.Tenant.Name}}"</a>{{end}}</form>`
- `internal/web/workspace_view_test.go`: the fake's `UpdateTenantName` takes the mark and answers `store.ErrTenantNameChanged` like the store (trimmed name differs from the stored one and the mark is not the stored name's); `TestWorkspaceFormRenames` posts `&seenName=` + the mark of "Acme Corp". Nothing else in the existing tests changes.
- New file `internal/web/workspace_seen_test.go` (from `planner/`): `TestWorkspacePageCarriesTheMarkOfTheNameItShows`, `TestWorkspaceHeldBackSaveShowsTheCurrentNameAndCarriesItsMark`, `TestWorkspaceHeldBackSaveWithoutAMarkSaysThePageWasOutOfDate`, `TestWorkspaceRefusedNameKeepsTheMarkThePageHad`, `TestWorkspaceHeldBackPageEscapesBothNames`.
- GREEN: Task 1's command passes all seven; `go test ./internal/store/... -run 'TestWorkspaceRename|TestTenantNameMark' -count=1 -v` and `go test ./internal/web -count=1` pass. Tasks 1 to 3 are one commit (the signature change does not build half-way): `feat(1k5ntztyuny): warn before saving over another admin's workspace rename`.

**Task 4. Deliberate breaks** (each run capped: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 …`; use `go test -overlay`, restore nothing in the worktree). Each must be killed by the test named, as in `planner/mutants.log`:
1. Drop the mark check in the store: AC1 to AC6 fail.
2. Drop `FOR UPDATE`: the AC6 test fails (two 303).
3. Run the check before the guarded `UPDATE`: `TestWorkspaceRenameByANonAdminIsForbiddenWhateverTheMark` fails.
4. Give the refused-name page a fresh mark: the AC4 test fails.
5. Keep the posted mark on the warning page: the AC2 and AC3 tests fail (the confirmation never saves).
6. Check the mark even when the name would not change: `TestRenameConflictNeverWarnsFromAnUpToDatePage` fails.
7. Never use the out-of-date sentence: the AC5 test fails.
8. Echo any posted text as the mark: `TestWorkspaceRefusedNameKeepsTheMarkThePageHad` fails.

**Task 5. Local copy and pictures.** Run the head as a local copy with dev sign-in against an empty Postgres (the hunt's recipe `~/Leorna/1k5ntztwv8w-hunt/driver/local`, copied to scratch; the hunt repo is read only). Two browser contexts (two sign-ins) play AC1 to AC5 with the tests' names ("First name", "Second name", "Third name"); AC5 by removing the hidden field from the page before saving. One picture per AC into `~/.hermes/plans/leorna/evidence/1k5ntztyuny/` under the names in the Verify lines; AC6 is a terminal capture of its test run. Every picture shows the result only: the Rename box down to the button row, never the line under it (it prints the workspace handle), never the box with Handle and ID, no address bar, no tenant ID, token or email, no banner or label. Look at each picture before citing it.

**Task 6. Gates.** `make check` in the worktree with Postgres running (and `tofu` on PATH), the AC tests by exact name with `-v -count=1`. `git diff --name-only 8d014ca...HEAD` lists no `.github/` path, no migration, no `contracts/` file and not `delivery/stories.json`. Stop at `ready-for-review`. Never push.

**Task 7. Docs & records (last; a second commit `docs(1k5ntztyuny): …`).**
- `README.md`, section "## Workspace" (`:329-335`): add that the form remembers the name it showed, and that a save from a page that is out of date is not applied: the page comes back with the current name and asks to confirm.
- `internal/web/README.md`: a new short section right after "## Wrong input on the Workspace, Teams, Projects and Change history forms" (`:34-41`), titled "## Renamed-meanwhile warning on Workspace (1k5ntztyuny)": the `seenName` field, 409 with the page again, the two sentences, "Save name anyway" / "Keep", the mark kept across a refused name, a form without the mark.
- `delivery/stories.json`: **not on the story branch.** The entry is added once on the combined branch, with the combined PR's number (an empty PR list passes the gate for nothing): `"1k5ntztyuny": { "name": "Admins are told when someone else changed the workspace name meanwhile", "prs": { "LeornaAI/leorna-control-plane": [<PR>] } }`, appended as text after the last entry.
- Hand-over drafts (finisher, on the combined branch; never pushed or posted unasked): this story's lines of the PR text, the review prompt, and the closing comment below.
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/store/tenant_name.go` (new), `internal/store/postgres/tenants.go`, `internal/web/workspace_view.go`.
Tests: `internal/web/workspace_rename_conflict_postgres_test.go` (new, the AC tests), `internal/web/workspace_seen_test.go` (new), `internal/store/postgres/tenants_seen_test.go` (new), `internal/web/workspace_view_test.go` (the fake and one post), `internal/store/postgres/tenants_audit_test.go` (five call sites).
Docs: `README.md`, `internal/web/README.md`. On the combined branch only: `delivery/stories.json`.
Not touched: `internal/web/handler.go`, `internal/web/admin_ui.go` and the shared CSS, migrations, `contracts/`, `.github/`, the client repo, `deploy/local/`.

## Pipeline and timing (Justin, 2026-12-13)

Full pipeline. The builder builds test first on its own branch from `8d014ca` and stops at `ready-for-review`; its tests, deliberate breaks and pictures are part of the build. **No review, verifier, auditor or live check runs until the current combined PR (small admin fixes + teardown leftovers) has merged and the five stories are combined into one branch.** Then, on the combined head: review → fix until clean, the redeploy, verifier, blind auditor, `ac-check.sh`, one PR.

For the checks on the combined head:
- Old-code run of an AC: copy **only** `internal/web/workspace_rename_conflict_postgres_test.go` onto the base. The other changed test files use the new store signature and do not build there.
- Screenshots and logs the verifier and auditor make go into their own folders under `~/.hermes/plans/leorna/evidence/1k5ntztyuny/`.

## Live checks on Justin's Sprint 12 server (run by agents; the planner contacted no server)

**When:** after the five are combined, the combined head is reviewed clean and redeployed with route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` (one round of Justin's installer clicks). First the verifier, then, separately, the blind auditor. Until then L1 and L2 are NOT VERIFIED and block acceptance.

**Rules:** the address is read from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable and never printed; every live run is wrapped in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock`; sign in only through the server's own demo sign-in; no domain, URL, tenant ID, `tenant-…` handle, token or email in any report, log, picture or ClickUp text; nothing is deleted in the cloud; never the shared DEV server, Christian's or Yan's. The orchestrator runs these when no sibling story is mid-check on the same server: for about a minute the workspace has another name.

**Deployer's probe for this story** (old build → new build): signed in, `GET /admin/workspace` has no `name="seenName"` before the redeploy and has it after.

| # | For | Steps | Expected | Picture |
|---|---|---|---|---|
| L0 | setup | Two browser contexts, A and B; each signs in with the demo sign-in and opens Workspace. Keep a hash of the workspace name shown (never the name in a report). | Both pages show the same name. | none |
| L1 | AC1 | In A: type "S12 check one", Save name. In B (page not reloaded): type "S12 check two", Save name. | B gets the Workspace page again: `This workspace was renamed to "S12 check one" meanwhile, so "S12 check two" was not saved. …`, heading "S12 check one", field "S12 check two", button "Save name anyway", link `Keep "S12 check one"`. Reloading A still shows "S12 check one". | `live/l1-warning.png` (warning, field, button, link only) |
| L2 | AC2 | In B: press "Save name anyway". Then open Change history with target `workspace`. | B lands on Workspace with heading "S12 check two". Change history's top row: `workspace.update`, before "S12 check one", after "S12 check two"; the row under it: after "S12 check one". | `live/l2-history.png` (top row only: Action, Target, Before, After, time; no Actor ID column) |
| L3 | undo | In A: reload Workspace, type the original name back (from the page's own field value kept in memory at L0), Save name. Sign both contexts out; `/v1/session` answers 401 for each. | Heading shows the original name (same hash as L0). Run L3 even if L1 or L2 failed. | none |

What stays on the server: three Change history rows (rows can never be edited or removed). Nothing else. AC3 to AC6 have no live step (their Verify lines say why).

With Q4 B: no live rename; L1 and L2 are run on a local copy only and the hand-over says the live check was not run.

## Overlap and merge order for the combine

- **This story's source files are its own.** `internal/web/workspace_view.go`, `internal/store/postgres/tenants.go` and the new files are the Workspace page's; none of the four siblings' pages (`/admin`, `/admin/teams`, `/admin/setup`, `/admin/sso`, `/admin/cloud`) lives in them. It does not touch `internal/web/handler.go`, `internal/web/admin_ui.go`, the shared CSS constants (`formNoticeCSS`, `adminBaseCSS`) or any template other than `workspaceTemplate`.
- **With `8d014ca`'s own changes:** it edits the same two places that work changed, the one-line `workspaceTemplate` (`workspace_view.go:138`, where the Company sign-in tile was added) and `UpdateTenantName` (`tenants.go:26-66`, where the rename history row was added). Building from `8d014ca` means no conflict; if that PR is changed before it merges, these two spots must be re-read.
- **Hidden dependency, no text conflict:** `UpdateTenantName` and the `workspaceStore` interface gain an argument. A sibling test that calls the old three-argument form, or its own fake of `workspaceStore`, merges cleanly and then fails to build: after the combine run `go vet ./...` and `go test -count=1 ./internal/web/` before anything else. (None exists on `8d014ca`; `1k5ntztyuna`, which may link to Workspace from the admin home, is the one to look at.)
- **Shared text files:** `README.md` (this story edits only the "## Workspace" paragraph), `internal/web/README.md` (one new section after the "Wrong input…" section; siblings adding a section at that same spot conflict: keep both), `delivery/stories.json` (left to the combine step, see Task 7, so five stories don't each conflict on its last lines).
- **Test names:** this package already has many `TestAC<n>…` tests; this story's are `TestRenameConflict…` so an anchored `-run` picks only them.
- **Merge order:** any. Suggested first of the five: it shares no source file with the others, so it is the cheapest to land and gives the others the new store signature early.

## Risks

- An admin whose Workspace tab was open across the update gets one confirmation step even though nobody renamed anything (Q2 A, AC5).
- A script that posts the rename form without loading the page now gets the 409 page. No such caller exists in either repo (`git grep 'admin/workspace'` on client `main` and on `8d014ca`: only the page, its tests and the README).
- Not warned by design: the name went A → B → A while the page was open (the workspace has the name the admin saw), and two admins typing the very same name.
- The mark is sent by the browser and can be forged by the admin who sends it; that only skips their own warning. It is not an access check and must never be used as one.
- The AC6 test reads `pg_blocking_pids` and holds three connections of the store's pool (it has at least four); it is steady on the desktop under load (prototype runs), but it is the one test here that depends on database internals.
- The warning page is shown under 409 with `role="alert"`; without scripts (the console's CSP allows none) the focus does not move to it, the same as the console's other form sentences.

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the compare-before-save is a data-integrity guard), `security-best-practices` (a posted value echoed into the page, template escaping of both names), `multi-tenant-auth-management` (a tenant-scoped, admin-gated store call: the guard order must stay), `ux-frontend-workbench` (the warning's states and wording), `playwright` (pictures). Reviewers: `requesting-code-review`, `code-review-practice`. Not needed: `api-contract-drift-guard`, `backend-data-migrations` (no contract or schema change). None of the skills named carries a "Mandatory Validation and Agent Defect Loop".

## Done bar and closing comment draft

Done when: CI green on the combined PR; the PR merged; `delivery/stories.json` lists `1k5ntztyuny` with that PR; `python3 scripts/check-story-shippable.py 1k5ntztyuny` passes after main's CI (see `delivery/README.md`); the closing comment posted when Justin says "post" (only after the merge). The builder never pushes; nothing is posted unasked.

Draft (finisher fills the brackets and writes each test's full name from the AC list above; `clickup-evidence.md` format; images only, no log files):

```
✅ Merged and done — Admins are told when someone else changed the workspace name meanwhile (1k5ntztyuny)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): the Workspace rename form now remembers the name it showed. A save from a page that is out of date is not applied: the page comes back with the current name and asks to confirm ("Save name anyway") or keep it.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| Saving a name that changed since the page loaded shows the current name and asks to confirm | the AC1 test + ac1-warning.png | ✅ |
| "Save name anyway" saves; Change history shows both renames | the AC2 test + ac2-history-both.png | ✅ |
| The warning comes again when the name changes once more | the AC3 test + ac3-warning-again.png | ✅ |
| A refused name in between does not switch the warning off | the AC4 test + ac4-warning-after-refused.png | ✅ |
| A page opened before the update asks to confirm | the AC5 test + ac5-out-of-date.png | ✅ |
| Two saves at the same moment: one saved, one warned | the AC6 test + ac6-same-moment.png | ✅ |
- Gates on <sha7>: make check ✅ (gates-<sha7>.png)
- CI on merge: <checks> — <Actions run URL>
- Live run (<date>, Justin's Sprint 12 server): two sessions renamed the workspace; the second got the warning, confirmed, and Change history showed both renames; the name was put back — l1-warning.png, l2-history.png.

NOT VERIFIED
- <honest list, or "nothing left">
```

## Assumptions

- The mark is a digest of the name, not a version number or a timestamp: no migration, and the check is about exactly what the card asks ("a name that changed since the page loaded").
- The held-back save answers 409, like the console's other stale-page answers.
- "Another admin" includes the same admin in a second tab: the warning is about the page being out of date, not about who renamed.

## Other things found (not part of this story)

- The card's note that neither rename reaches Change history is out of date on `8d014ca`: card 1k5ntztyukp fixed it (`internal/store/postgres/tenants.go:58-62`).
- A workspace name may hold line breaks and other control characters when it is posted by hand: the store only trims the ends and counts characters (`internal/store/postgres/tenants.go:30-33`). A browser's text field strips them, so only a hand-made request can do it. Low. (This is why the mark is a digest.)
- The Workspace page still prints the raw workspace ID and handle (`internal/web/workspace_view.go:138`, the first `<section>`), while sibling story `1k5ntztyuna` takes raw IDs off the admin home and Teams. An idea for a later card, low.
- In `internal/web`, a bare `go test -run TestAC1` runs many stories' tests at once (dozens are named `TestAC<n>…`). Not a bug; verifiers should anchor names.
