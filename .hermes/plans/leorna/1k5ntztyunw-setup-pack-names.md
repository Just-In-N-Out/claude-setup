# Setup page: tell the base pack from the role starter packs

Card: [Admins can tell the base pack from the role starter packs on setup](https://app.clickup.com/t/1k5ntztyunw) (user story, Improvement Ideas, hunt finding F-023, page `/admin/setup`). The card has two rough criteria, no comments, one picture (`walks/happy/shots/023-setup.png` in the hunt repo).
Repo: `leorna-control-plane` only. Pipeline: Full. One of five admin-console stories planned together, built on five branches, then combined into one branch and one PR.
Base: **`8d014ca4c010f9cacb804ffa130bc95afc647cb5`** (branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown` = GitHub `main` `9851218` + the small admin fixes and teardown stories; re-read at 12:27 on 2026-12-13: both unmoved, no open PR). Builder's branch `feat/1k5ntztyunw-setup-pack-names`, worktree `~/Leorna/1k5ntztyunw-setup-pack-names`, both started from `8d014ca`.
Planned 2026-12-13. The planner built nothing in the repo, wrote nothing to ClickUp and contacted no server. It did prove the plan's tests on a scratch copy of the base (see "What the planner proved").

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. Where does the base pack get its new name?** Today it is stored as "Leorna starter pack", and the Packs, Pack overview, Assignments, Versions and usage pages print that stored name too.
- A ⭐ Setup page only: wording, no data change
- B Every admin page that lists it (about 6 pages, wording)
- C Rename the stored pack (new seed version + migration)

With A the other pack pages keep saying "Leorna starter pack" until a follow-up (see "Other things found"); the setup page's new text never sends an admin to look for the new name on those pages. B is the same trick on six more pages and leaves the card's one page. C is the real rename, but it changes shipped data, needs a migration for servers that already loaded the pack, and can reach the desktop app: its own story.

**Q2. How are the two versions "shown the same way"?** Today: "Leorna starter pack · version `1.3.0`" (number in a small box) against "Backend starter pack (version 1)".
- A ⭐ Both as "Name (version N)", plain text
- B Both as "Name · version [N]", number in the box

A changes only the base pack's two lines. The role pack's sentence is shared with the Quick start page and pinned by four tests, so it stays byte for byte. Each pack keeps its own number (1.3.0 is Leorna's release of the base pack; 1 is the company's first version of its role pack).

**Q3. If quick start is not finished on the Sprint 12 server, may the checking agent finish it?** Only then does the live page show a role starter pack with a version.
- A ⭐ Yes: agent picks Backend for a new team, leaves it
- B No: check that part on a local copy only
- C Justin does the pick himself before the check

With A the server keeps one new team ("S12 pack names check"), one pack and three Change history rows; nothing is deleted (see "Live checks").

## Playback

After setup and the quick start, the setup page talks about two different things and calls both a "starter pack": the pack that setup's step 3 loads ("Leorna starter pack · version 1.3.0") and the pack the quick start gave a team ("Backend starter pack (version 1)"). The two versions are written in two styles and nothing says how the packs relate. A new admin can't tell what the engineers will get.

After this story the setup page:
1. calls step 3's pack the **Leorna base pack**, everywhere on the page, in every state of step 3;
2. writes both versions the same way: "**Name** (version N)";
3. says in one line each what the packs are for: the base pack is Leorna's general-purpose content shown in the catalog, and engineers get a pack only when one is assigned to their team or project; a role starter pack is a ready-made pack for one role, and a team gets only the pack assigned to it, not the base pack on top.

Wording only. No stored data, route, contract, migration or sign-in code changes.

## Acceptance criteria

The card's two rough criteria are kept in its own words (marked card); the planner added what each one means on the page in its Verify line, and two more (marked proposed). No criterion is `(live)`: an agent can run every check.

- AC1 (card): The base pack has its own name (not "starter pack"). — test `TestSetupPackNamesAC1BasePackHasItsOwnName`
  Verify: unit test, no database (renders the setup page's own template with the shipped seed's real name and version, in the three quick start states done, skipped and offered). Expected: the ready panel and step 3 both show `<strong>Leorna base pack</strong>`, step 3's heading is "3. Base pack", and outside the quick start panel (where the words mean a role starter pack) the page says "starter pack" nowhere. On the base it fails: "ready panel does not name the base pack". The same checks run on the real signed-in page in `TestSetupPackNamesOnTheRealPageWithPostgres`. Browser picture, local copy of the head: `ac1-base-pack-name.png` (ready panel and step 3). Live server: L1.
- AC2 (card): Versions are shown the same way for both. — test `TestSetupPackNamesAC2VersionsShownTheSameWay`
  Verify: unit test, no database. With quick start done, every pack on the page reads `<strong>Name</strong> (version N)`, in page order: "Leorna base pack | 1.3.0" (ready panel), "Backend starter pack | 1" (quick start sentence), "Leorna base pack | 1.3.0" (step 3); and the page uses the word "version" only in those three places, so no version is left in the old "· version [box]" style. A second case (quick start not answered yet) expects the two base pack mentions alone. On the base it fails: only the role pack matches. Browser picture, local copy: `ac2-versions-same-way.png` (ready panel, quick start sentence and step 3 in one picture). Live server: L1 and L2.
- AC3 (proposed): Once setup is finished, the setup page says what each pack is for, whatever the quick start's state (done, skipped, not answered): the base pack line reads "Leorna base pack (version N): Leorna's general-purpose skills, agents, prompts, configs and MCP templates, shown in your catalog. Engineers get a pack only when one is assigned to their team or project."; the quick start panel is headed "Quick start: give a team a role starter pack" and says "A role starter pack is a ready-made pack for one role. A team gets only the pack assigned to it, so the base pack is not added on top." — test `TestSetupPackNamesAC3PageSaysWhatEachPackIsFor`
  Verify: unit test, no database, three sub-tests (one per quick start state); it reads the two lines by their ids (`setup-base-pack`, `quick-start-about`) as plain text and compares them whole. On the base it fails: neither line exists. Both sentences are true of the product today (see "Is the new text true?"). Browser picture, local copy: `ac3-what-each-is-for.png` (ready panel and quick start panel). Live server: L1 and L2.
- AC4 (proposed): Before the base pack is loaded, and when loading it fails, step 3 calls it the base pack too: heading "3. Base pack"; not loaded yet: "Loads Leorna's general-purpose skills, agents, prompts, configs and MCP templates as your base pack." with the button "Load the base pack"; after a failed load: "The base pack could not be loaded. It is safe to try again." with the button "Retry loading the base pack"; while the database is not ready: "Available once the database is ready."; and none of these pages says "starter pack". — test `TestSetupPackNamesAC4UnloadedAndFailedStepsSayBasePack`
  Verify: unit test, no database, three sub-tests (not loaded yet, load failed, waiting for the database); each logs step 3's text. On the base it fails: `step pack should contain "<h2>3. Base pack</h2>"`. Picture: `ac4-unloaded-and-failed.png`, a terminal capture of the test run with `-v` (the three logged step texts and the pass lines); a browser can't reach these states on a server whose pack is loaded. No live check, for the same reason: the Sprint 12 server's base pack is loaded, and unloading it would mean wiping its data.

## Current behaviour (file:line on `8d014ca`; still there, re-checked)

`8d014ca` changed `internal/web/setup.go` only in `renderSetup` and `autoSetupAtSignIn`; the wording lines are the same as on `main`, and `internal/web/quick_start.go` is untouched.

- `internal/pack/seed.json:2-3`: the pack setup loads is named `"Leorna starter pack"`, version `"1.3.0"` (the name has never changed since `536ea18`). Step 3 stores it as the tenant's catalog (`setup.go:316`, `SeedPack`), and the page gets it back as `Pack` (`setup.go:115-120`, `:162`).
- `setup.go:448` (ready panel): `{{.Pack.Name}} · version <span class="badge">{{.Pack.Version}}</span>` → "Leorna starter pack · version 1.3.0". The line above it (`:447`) already says "the base pack is available", so one panel uses both names for one thing.
- `setup.go:499`: heading "3. Starter pack". `:502`: the same name and boxed version, "is loaded." `:506`: "Loads the starter skills, configs and MCP templates as your base pack." `:509`: buttons "Load the starter pack" / "Retry loading the starter pack". `:80`: "The starter pack could not be loaded. It is safe to try again."
- `setup.go:454`: "Quick start: give a team a starter pack". `quick_start.go:251` (shared by the setup page and `/admin/quick-start`): "Done: **Backend starter pack** (version 1) was made the default pack for **team**." The name comes from `internal/onboarding/starters.go:36-62` ("Backend starter pack", …), the number is the company pack's own version counter.
- Nowhere on the page: what either pack is for, or that they are separate.

### Is the new text true? (code read on `8d014ca`)

- "Engineers get a pack only when one is assigned to their team or project": `internal/store/postgres/pack_assignments.go:169-196` (`ResolveForProject`) looks for a project override, then the team default, then returns `pack.ErrNoAssignment`; `internal/web/client_bundle.go:74` answers that with an empty bundle. Loading the base pack assigns nothing.
- "A team gets only the pack assigned to it, so the base pack is not added on top": the same function returns exactly one pack version. Existing test `TestQuickStartAC2ChosenPackAssignedAndDeliveredOnNextSyncWithPostgres` checks an engineer's sync holds exactly the role pack's items.
- "general-purpose skills, agents, prompts, configs and MCP templates": seed 1.3.0 holds 9 items: 3 skills, 2 agents, 2 configs, 1 MCP template, 1 prompt (counted from `seed.json`; the old line named only three of the five kinds).
- "shown in your catalog": `/admin/packs` lists that pack's items (`internal/web/packs.go:30`, `:197`).
- "a ready-made pack for one role": the four offers are Backend, Frontend, Platform/DevOps and Secure coding (regulated) (`starters.go`).

## The change

One source file, `internal/web/setup.go`, eight small edits (byte-exact in `~/.hermes/plans/leorna/evidence/1k5ntztyunw/planner/apply-fix.py`, which applies them by anchor and fails if an anchor is missing or doubled):

| # | Where (`8d014ca`) | Old | New |
|---|---|---|---|
| 1 | `:80` | `"The starter pack could not be loaded. It is safe to try again."` | `"The base pack could not be loaded. It is safe to try again."`, followed by the new constants `shippedBasePackName = "Leorna starter pack"`, `basePackDisplayName = "Leorna base pack"` and `func basePackName(stored string) string` (the shipped name becomes the display name; any other stored name is returned as it is), each with its comment |
| 2 | `:416` | `template.New("setup").Parse(` | `template.New("setup").Funcs(template.FuncMap{"basePackName": basePackName}).Parse(` |
| 3 | `:448` | `<p class="meta">{{.Pack.Name}} · version <span class="badge">{{.Pack.Version}}</span></p>` | `<p class="meta" id="setup-base-pack"><strong>{{basePackName .Pack.Name}}</strong> (version {{.Pack.Version}}): Leorna's general-purpose skills, agents, prompts, configs and MCP templates, shown in your catalog. Engineers get a pack only when one is assigned to their team or project.</p>` |
| 4 | `:454` | `<h2>Quick start: give a team a starter pack</h2>` | `<h2>Quick start: give a team a role starter pack</h2>` and, on the next line, `<p class="meta" id="quick-start-about">A role starter pack is a ready-made pack for one role. A team gets only the pack assigned to it, so the base pack is not added on top.</p>` |
| 5 | `:499` | `<h2>3. Starter pack</h2>` | `<h2>3. Base pack</h2>` |
| 6 | `:502` | `<p>{{.Pack.Name}} · version <span class="badge">{{.Pack.Version}}</span> is loaded.</p>` | `<p><strong>{{basePackName .Pack.Name}}</strong> (version {{.Pack.Version}}) is loaded.</p>` |
| 7 | `:506` | `Loads the starter skills, configs and MCP templates as your base pack.` | `Loads Leorna's general-purpose skills, agents, prompts, configs and MCP templates as your base pack.` |
| 8 | `:509` | `Retry loading the starter pack` / `Load the starter pack` | `Retry loading the base pack` / `Load the base pack` |

What the finished page reads after the change (quick start done):

```
Your workspace is ready
Database [control-plane] is ready and the base pack is available.
Leorna base pack (version 1.3.0): Leorna's general-purpose skills, agents, prompts, configs and MCP templates, shown in your catalog. Engineers get a pack only when one is assigned to their team or project.

Quick start: give a team a role starter pack
A role starter pack is a ready-made pack for one role. A team gets only the pack assigned to it, so the base pack is not added on top.
Done: Backend starter pack (version 1) was made the default pack for hunt-backend. Engineers in that team get it on their next sync.

3. Base pack
Leorna base pack (version 1.3.0) is loaded.
```

Not changed, on purpose: `quick_start.go` (the done sentence, the offer form, the Quick start page), the stored pack name, `seed.json`, every other page, the log line "auto-setup: starter pack step failed" (a server log, not page text), routes, contract, migrations, `.github/`.

## What the planner proved (scratch copies of `8d014ca`, Go 1.27.5, no database; files in `~/.hermes/plans/leorna/evidence/1k5ntztyunw/planner/`, sealed by `SHA256SUMS`)

- `red-base-8d014ca.log`: base + the AC test file only → the package compiles and the four AC tests fail with their own assertion lines (all 11 sub-tests); the Postgres test skips.
- `green-prototype.log`: base + `apply-fix.py` + both test files → the four AC tests and `TestBasePackNameRenamesOnlyTheShippedSeed` pass.
- `leave-one-out.log`: leaving out any one of the eight edits makes a named test fail (or the build, for the helper), so no edit is untested.
- `nodb-suite-proto.log`: on the prototype, `go test ./internal/web ./internal/onboarding ./internal/pack` without a database: 360 pass, 0 fail, 117 skip.
- **Not run by the planner:** anything that needs Postgres (verifiers were using Docker): `TestSetupPackNamesOnTheRealPageWithPostgres` and the four existing lines Task 3 edits. The builder runs them first thing after the fix.

## Tasks (in order; test first)

Host check done for the builder: Go 1.27.4 and 1.27.5 are in `~/.local/leorna-toolchain/`, `go.work` pins 1.27.5, Docker is up. The builder starts its own throwaway Postgres (never `ver3-ukj`, `ver4-x6q` or another agent's container) and sets `LEORNA_TEST_DATABASE_URL` for every Postgres run.

1. **Worktree and RED.** `git -C ~/Leorna/leorna-control-plane worktree add -b feat/1k5ntztyunw-setup-pack-names ~/Leorna/1k5ntztyunw-setup-pack-names 8d014ca4c010f9cacb804ffa130bc95afc647cb5` (the main checkout stays on `main`, untouched). Copy `planner/setup_pack_names_test.go` to `internal/web/` (it uses only names that exist on the base). Run `go test ./internal/web -run 'TestSetupPackNames' -count=1 -v` with the database URL set: expect the four AC tests and `TestSetupPackNamesOnTheRealPageWithPostgres` to fail on their own assertions. Save the output as `builder/ac1-4-red.log`.
2. **The fix.** Apply the eight edits to `internal/web/setup.go` (`python3 planner/apply-fix.py <worktree>` does exactly that), copy `planner/setup_base_pack_name_test.go` to `internal/web/` (it is a separate file because it calls the new `basePackName`), `gofmt -l` clean. Run `go test ./internal/web -run 'TestSetupPackNames|TestBasePackName' -count=1 -v`: all pass, none skipped; save as `builder/ac1-4-green.log`.
3. **Four existing lines that pin the old words** (Postgres tests; they fail after Task 2 until edited):
   - `internal/web/setup_test.go:226` and `:270`: `html.EscapeString(fixture.seed.Name)` → `html.EscapeString(basePackName(fixture.seed.Name))`
   - `internal/web/setup_test.go:428`: `"Retry loading the starter pack"` → `"Retry loading the base pack"`
   - `internal/web/setup_auto_test.go:214`: `"Load the starter pack"` → `"Load the base pack"`
   Then run, with `-v`, and read PASS (not SKIP) for each: `TestSetupWizardWithPostgres`, `TestConnectExistingDatabaseWithPostgres`, `TestOpeningSetupPageChangesNothing`, every `TestAutoSetup…`, every `TestQuickStart…`, `TestSetupPackNamesOnTheRealPageWithPostgres`. If any other test pins a changed string, fix that pin the same way and list it in the handback.
4. **Prove the tests can fail.** Revert each of the eight edits in turn (`planner/leave-one-out.py <base setup.go> <worktree setup.go> <0-7>` rebuilds the file with one edit left out; take the base file from `git show 8d014ca:internal/web/setup.go`): each must turn a named test red; also make `basePackName` return its argument unchanged and see AC1 fail. Restore, rerun green. Save as `builder/mutants.log`.
5. **Commit A:** `feat(1k5ntztyunw): setup page names the base pack and says what each pack is for` with exactly `internal/web/setup.go`, the two new test files, `setup_test.go`, `setup_auto_test.go`.
6. **Pictures** (local copy of the head; recipe in `leorna-control-plane-workflow.md`: build `./cmd/control-plane`, dev mode, own Postgres, `LEORNA_AUTO_SETUP=1`; sign in, then pick Backend and a new team in the quick start; `playwright`, short `TMPDIR` such as `~/.cache/unwb/t`). One per criterion, named as in the Verify lines, plus `ac1-base-before.png` from a local copy of the base for the hand-over. Crop to the panels named: **never include the "Connect Leorna clients" card** (it shows the server's domain) or a URL bar. No banner, label or note on any image. The picture for criterion 4 is the terminal capture.
7. **Gates** on the committed head: `make check` (with the database URL; confirm from the `-json` stream that the Postgres tests ran), `bash ./scripts/test-module-add.sh`, and the four AC tests by name once more into `builder/ac<n>-<head7>.log`. Keep `gates-<head7>.txt`.
8. **Docs and records (Commit B, `docs(1k5ntztyunw): …`), last:**
   - `internal/web/README.md`: the `/admin/setup` row (`:157`, "the starter pack's name and version" → the base pack, shown as "Leorna base pack (version N)"), the `/admin/setup/pack` row (`:160`), lines `:191`, `:247`, `:279` where "starter pack" means the base pack, and a short paragraph under "Setup wizard": the page's names for the two packs, that only the display changes (`basePackName`), and the test names.
   - `README.md:398`, `:407`, `:409` ("load the starter pack as the base pack", the "Load the starter pack" button).
   - `internal/onboarding/README.md:11-19` (the third step is the base pack step).
   - `GLOSSARY.md`: two entries, **Base pack** (the pack setup loads from the shipped seed; stored as "Leorna starter pack"; reaches nobody until assigned; _Avoid_: starter pack) and **Role starter pack** (a ready-made pack for one role, offered by the quick start and the Content library).
   - **Not** `delivery/stories.json`: the five branches would all append there and collide. The combine step adds the five entries in one commit once the PR number exists; this story's entry is `"1k5ntztyunw": {"name": "Admins can tell the base pack from the role starter packs on setup", "prs": {"LeornaAI/leorna-control-plane": [<PR>]}}`.
   - Shared notes (`leorna-workflow.md`): the builder lists its status line in the handback; it edits no skill or memory file.
9. **Stop at `ready-for-review`.** Handback: head SHA, diff stat against `8d014ca`, the RED/GREEN/mutant logs, gates, the four pictures, anything deferred. No push, no PR, nothing posted.

## Touched files

Source: `internal/web/setup.go`.
Tests: `internal/web/setup_pack_names_test.go` (new), `internal/web/setup_base_pack_name_test.go` (new), `internal/web/setup_test.go` (3 lines), `internal/web/setup_auto_test.go` (1 line).
Docs: `internal/web/README.md`, `README.md`, `internal/onboarding/README.md`, `GLOSSARY.md`. Record (combine step): `delivery/stories.json`.
Not touched: `internal/web/handler.go`, `quick_start.go`, `admin_ui.go`, `seed.json`, migrations, `contracts/`, `.github/`, the installer, the client repo, `deploy/local/`.

## Pipeline and timing (Justin's rule, 2026-12-13)

- Now, after "go": the builder only. It builds test-first and stops at `ready-for-review`.
- **No review, verifier, auditor or live check runs for this story until the current combined PR (small admin fixes + teardown, head `8d014ca`) has merged and the five stories are combined into one branch.** Then, on the combined head: review → fix until clean, verifier, blind auditor, `ac-check.sh`, one redeploy of the combined candidate with route (a), the live checks, one PR.
- On the combined head the verifier and the auditor each run this story's four AC tests by name on the head and on the base (they need no database, so they can never pass by skipping), take their own pictures, and run L1 and L2.
- Evidence folder: `~/.hermes/plans/leorna/evidence/1k5ntztyunw/` (`planner/` exists; `builder/`, `verifier/`, `auditor/`, `live/` as each role writes).

## Live checks (run by agents: verifier, then blind auditor; the planner contacted no server)

**When:** after the five are combined, the combined head is reviewed clean, and it is redeployed on Justin's Sprint 12 server with route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` (one round of Justin's installer clicks for all five). The checker first proves this story's reviewed head is an ancestor of the deployed commit (`git merge-base --is-ancestor`), reads the address only from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) and never prints it.

**Deployer's before/after probe for this story** (signed in): the setup page contains "3. Starter pack" before the redeploy and "3. Base pack" after it.

| # | For | Steps on the Sprint 12 server | Expected | Picture |
|---|---|---|---|---|
| L1 | criteria 1, 2, 3 | Sign in with the demo sign-in → admin home → "Review setup" (the setup page) → read the "Your workspace is ready" panel and step 3 | Panel: "Leorna base pack (version 1.3.0): Leorna's general-purpose … assigned to their team or project." Step 3: heading "3. Base pack", "Leorna base pack (version 1.3.0) is loaded." The words "Leorna starter pack" are nowhere on the page (search the page text) | `live/l1-setup-base-pack.png` |
| L2 | criteria 2, 3 | Same page, the quick start panel. Note its state first. If it is done: read it. If it is not done (Q3 A): choose **Backend**, type the new team name "S12 pack names check", press "Assign the starter pack", then go back to the setup page | Heading "Quick start: give a team a role starter pack"; the line "A role starter pack is a ready-made pack for one role. A team gets only the pack assigned to it, so the base pack is not added on top."; the done sentence names the pack as "**<name>** (version N)", the same style as L1's base pack | `live/l2-quick-start-role-pack.png` |

- If the server's base pack version is not 1.3.0, the expected number is whatever its catalog page (`/admin/packs`) shows; the style is what is checked.
- Criterion 4 has no live step (see its Verify line).
- **Pictures:** crop to the panels. The "Connect Leorna clients" card at the top of the setup page shows the server's domain and must not be in any picture; no URL bar, tenant ID, `tenant-…` handle, token or email either. Each picture is looked at before it is used.
- **What stays, what to undo:** L1 reads only. L2 reads only when the quick start is already done. If the agent makes the pick, the server keeps the team "S12 pack names check", a "Backend starter pack" (new, or the existing one reused), that team's default pack and their Change history rows; nothing is undone or deleted (packs and history rows can't be removed, and the server is Justin's to delete at sprint end). The pick also turns the admin home's "Start the quick start" link off, so it runs **after** the sibling stories' live checks of the admin home and Teams (see Overlap).
- Never the shared DEV server, Christian's or Yan's. Agents delete nothing in the cloud.

## Overlap with the four sibling stories and with `8d014ca`

This story changes no shared Go symbol and does not touch `internal/web/handler.go`, `admin_ui.go` or shared CSS.

- **`1k5ntztyukv` (Cloud providers, `/admin/cloud`):** the only sibling likely to edit `internal/web/setup.go`: step 2's "Connect Scaleway first …" text and the "How to connect Scaleway" link (`setup.go:479-483`), or `setupState`'s "connected" logic (`:93-121`). This story's hunks are `:80`, `:416`, `:448`, `:454`, `:499-509`; the nearest pair (`:483` and `:499`) is 16 lines apart, so git should merge both cleanly. It may also edit `setup_test.go`; this story edits lines `:226`, `:270`, `:428` there.
- **`1k5ntztyuna` (admin home and Teams):** edits the admin home in `handler.go` (setup banner `:870-872`, link row `:879`) and maybe `clientURLCardHTML` in `admin_ui.go:89`, which the setup page also shows. No text conflict with this story, but a hidden link: this story's page-wide checks (no "starter pack" outside the quick start panel; the word "version" only in the pack mentions) read that shared card and step 2 too. If a sibling adds either wording there, `TestSetupPackNamesAC1…` or `…AC2…` goes red on the combined branch, by design: reword, don't loosen the test.
- **`1k5ntztyuny` (Workspace) and `1k5ntztyun2` (Company sign-in):** `workspace_view.go` and `sso.go`; nothing in common with this story's source or tests.
- **All five:** `README.md` and `internal/web/README.md` (this story: `README.md:398-409`, `internal/web/README.md:157-160`, `:191`, `:247`, `:279` and one new paragraph under "Setup wizard"); `delivery/stories.json` (left to the combine step, see Task 8). `GLOSSARY.md` and `internal/onboarding/README.md` are probably this story's alone.
- **`8d014ca`'s own work:** this story builds on its setup page (read-only `renderSetup`, auto-setup at sign-in) and edits two lines that work wrote or kept: `setup_auto_test.go:214` and `README.md:409` ("Load the starter pack"). No conflict while the branch starts from `8d014ca`. If that PR gets another fix commit touching those lines before it merges, the combine step re-applies this story's one-word edit there.
- **Live:** L2's pick changes the admin home's quick start link and adds a team; order it after `1k5ntztyuna`'s live checks.
- **Suggested merge order for the combine:** `1k5ntztyun2`, `1k5ntztyuny`, then this story, then `1k5ntztyukv` (so the one possible `setup.go` meeting is resolved once, with this story's lines already in), then `1k5ntztyuna` last (most shared `handler.go`). After the combine, run `go test ./internal/web -run 'TestSetupPackNames|TestBasePackName' -count=1 -v` before anything else: it needs no database and takes seconds.

## Choices and assumptions

- The name is "Leorna base pack": the card and the page already say "base pack", and the page's own sentence above the name says "the base pack is available".
- The page shows a display name; the stored name stays "Leorna starter pack" (`TestSetupPackNamesOnTheRealPageWithPostgres` checks that). Only the exact shipped name is replaced; any other stored name is shown as it is.
- The quick start's done sentence is not edited: it already has the "(version N)" style, and it is shared with the Quick start page.
- Inside the quick start panel "starter pack" stays (button, links, legend): there it means a role starter pack, and the panel's heading and first line now say so.
- The two version numbers stay different kinds of number (1.3.0, 1); the page shows them in one style, as the card asks, and does not explain numbering.
- No new link to Assignments from the base pack line: that page lists the pack under its stored name, which would send the admin looking for a name that isn't there (Q1 A).
- Mutation testing skill is not loaded: no permission, identity or data guard changes. Task 4's leave-one-out run is the "tests can fail" proof.

## Risks

- **Two names for one pack across pages** (Q1 A): the catalog page one click away still says "Leorna starter pack · version 1.3.0". Accepted for this card and listed as a follow-up; a reviewer should not count it against this story.
- **Brittle on purpose:** the two page-wide checks fail when anyone later adds "starter pack" or a differently styled version to the setup page. That is the point, but it can surprise a sibling at the combine.
- **Postgres tests that skip silently:** the four AC tests need no database; the real-page test and Task 3's pins do. Every role reads PASS with `-v`, never "ok" alone.
- **Planner did not run the Postgres tests** (see above). The real-page test reuses existing fixtures only and compiles on the base, but its first run is the builder's.
- **Evidence leaks:** the setup page shows the server's domain in its top card; pictures are cropped below it.
- **Live state unknown:** whether the Sprint 12 server's quick start is done was not checked (no server contact). L2 handles both cases.

## Skills

- Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `ux-frontend-workbench` (wording and states only), `playwright` (pictures). Reads `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.
- Reviewers: `requesting-code-review`, `code-review-practice`. Fixers: `receiving-code-review`. Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
- Not needed: `security-best-practices`, `multi-tenant-auth-management` (no auth, tenant or data path changes), `backend-data-migrations` (no migration), `api-contract-drift-guard` (contract untouched; it is the one of these with a "Mandatory Validation and Agent Defect Loop", and it is not loaded), `mutation-testing-discipline`.

## Done bar

Every criterion accepted on one reviewed combined head, each with its test and picture; `make check` green; CI green on the combined PR; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyunw` passes (the entry lists the PR); L1 and L2 run on the redeployed server by the verifier and by the auditor. The builder never pushes; nothing is posted to ClickUp until Justin says "post" and the PR is merged.

Closing comment draft (format of `clickup-evidence.md`; the finisher fills the brackets after the merge):

```
✅ Merged and done — Admins can tell the base pack from the role starter packs on setup (1k5ntztyunw)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): the setup page now calls the pack it loads the "Leorna base pack", writes both packs' versions as "Name (version N)", and says what each pack is for. Wording only; stored packs keep their names.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| The base pack has its own name (not "starter pack") | TestSetupPackNamesAC1BasePackHasItsOwnName + ac1-base-pack-name.png | ✅ |
| Versions are shown the same way for both | TestSetupPackNamesAC2VersionsShownTheSameWay + ac2-versions-same-way.png | ✅ |
| The page says what each pack is for | TestSetupPackNamesAC3PageSaysWhatEachPackIsFor + ac3-what-each-is-for.png | ✅ |
| Before loading and after a failed load, step 3 says "base pack" too | TestSetupPackNamesAC4UnloadedAndFailedStepsSayBasePack + ac4-unloaded-and-failed.png | ✅ |
- Gates on <sha7>: make check ✅ (gates-<sha7>.png)
- CI on the PR: Go quality gates ✅ — <Actions run URL>
- Live run (<date>, Justin's Sprint 12 server, combined build): setup page read by two separate agents; base pack named and both versions in one style — l1-setup-base-pack.png, l2-quick-start-role-pack.png.

NOT VERIFIED
- The not-loaded and failed-load states were not checked on the live server (its base pack is loaded); the test and its capture cover them.
- Other pack pages still show the stored name "Leorna starter pack" (follow-up).
```

## Other things found (not folded in)

- **The base pack's stored name is "Leorna starter pack" on every other page** (`/admin/packs` header `packs.go:197`, Pack overview, Assignments' picker `pack_assignments.go:124-130`, Versions, content usage). After this story the setup page says "Leorna base pack" and the catalog one click away says "Leorna starter pack". Medium; the real fix is renaming the shipped pack (new seed version, a decision for servers that already loaded it), its own story. `content_usage_test.go:623` already uses "Leorna base pack" as a renamed seed in a fixture.
- **The Packs page calls the same thing a third name.** With no pack loaded, `/admin/packs` says "Optional: the older one-pack catalog" and "Legacy catalog" (`packs.go:186-187`), and Pack overview labels the row "Legacy catalog" (`pack_overview.go:86`), while setup calls it the base pack. Low to medium; same follow-up.
- **Three version styles for one pack across pages:** "· version [1.3.0]" (Packs), "Leorna starter pack 1" with "1.3.0" under it (Pack overview, `pack_overview.go:36-43`), "Leorna starter pack · 1.3.0" (Assignments). Low; an improvement idea beyond this card's page.
- **The old step 3 text named three of the base pack's five kinds** ("skills, configs and MCP templates"; it also holds 2 agents and 1 prompt). Fixed on the setup page by this story; the same three-kind list is still on the Packs page (`packs.go:187`). Low.
- **Agents in the base pack reach no tool** ("the desktop client does not install agents yet"): already filed by Zayd as 1k5ntztyugv (hunt F-026). Not repeated; noted because the new base pack line lists agents among its contents.
