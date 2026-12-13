# Admin home and Teams in plain words, without raw ids

Card: [Admins read the admin home and Teams in plain words, without raw ids](https://app.clickup.com/t/1k5ntztyuna) (user story, Improvement Ideas; hunt finding F-021; pages `/admin`, `/admin/teams`).
Repo: `leorna-control-plane` only. Planned 2026-12-13 on **`8d014ca4c010f9cacb804ffa130bc95afc647cb5`** (branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown` = main `9851218` + the small admin fixes + teardown leftovers, not merged yet). GitHub `main`, `origin/main` and local `main` are all `9851218`.
One of five admin-console stories planned at the same time, built on five branches, then combined into one branch and one PR.
Plan only: no branch, no worktree, no commit, no ClickUp write, no server contacted. The planner did try the change in a scratch copy of `8d014ca` (see "What the planner proved").

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. Where does an id go when somebody does need one?** The card says "a copy button where an id is needed". On these two pages nothing needs one: every button already carries its id. The workspace ID is already shown on the Workspace page, and the API (`/v1/teams`, `/v1/session`) still returns ids for people who script.
- A ⭐ Gone from home and Teams; Workspace page keeps its ID
- B A, plus a Copy button beside the ID on Workspace
- C B, plus a "Copy ID" button on every Teams row

B and C put a script on pages that allow none today, and B edits the Workspace page's one-line template, which the sibling story `1k5ntztyuny` also edits (a certain merge conflict).

**Q2. A member's id shows when you hover over the member on Teams** (put there on purpose in PR #78, and a test pins it). The card names only the id under team names.
- A ⭐ Remove it too: no id anywhere a person reads
- B Keep the hover id on members

**Q3. How much "what to do next" on the admin home?** The card's note asks for "a greeting and what to do next". The home already has a setup box ("Setup: 2 of 3 done. Continue setup", then "Start the quick start").
- A ⭐ One plain sentence; the setup box stays the next step
- B Add a "Start here" list (Teams, Packs, Connect clients)

## Playback

The admin home and the Teams page talk to developers, not admins. The home says "Tenant-isolated session" and "Your sign-in is connected to one server-resolved tenant" and prints the workspace's raw id. Teams prints a raw id under every team name, a member's id as a hover tooltip, and a member's id as text when the name can't be looked up.

After this story:
- The home greets the admin, says in one sentence what the console is for, and names the workspace by its name. It never says "tenant" and never shows an id.
- Teams shows names and emails only. Ids stay where the page's own buttons need them (form addresses and hidden fields), never where a person reads.
- Nothing else changes: same links, same buttons, same API, no database change.

The words, before → after:

| Where | Today | After |
|---|---|---|
| Home, top right | Tenant-isolated session | Admin console |
| Home, under "Welcome, <name>" | Your sign-in is connected to one server-resolved tenant. | Add your teams, choose what your engineers receive, and see how Leorna is used. |
| Home, box heading | Current session | Your account |
| Home, box rows | Email · Tenant `<raw id>` | Email · Workspace `<workspace name>` |
| Teams, under a team name | `<raw id>` | nothing |
| Teams, hover on a member | `<raw id>` | nothing |
| Teams, member whose name can't be looked up | Unknown user `<raw id>` | Name unavailable · Reload the page to see the name. |

## Acceptance criteria

The card has two rough criteria; they are kept word for word and marked **card**. The other three are written by the planner and marked **proposed**. "Shown" below means what a person can read: the page's text, the tab title, tooltips, placeholders and the values of visible fields. Addresses, hidden fields and element ids are not "shown". No AC is `(live)`: an agent can run every check.

- AC1 (card): No "tenant" wording on the admin home — test `TestAdminHomeHasNoTenantWording`
  Verify: unit test, no database: signs in through the real sign-in route and opens `/admin`, and also renders the home with every optional box in each of its states (setup unfinished/done, quick start not started/skipped/done, clients ready/not ready, update available/running/failed, demo-install note, company sign-in link); in all 14 pages the shown text has no "tenant" in any letter case. Browser screenshot of the whole home on a local copy, `ac1-home-no-tenant.png`. **Live server (L1):** sign in, open the admin home, read everything shown: no "tenant".
- AC2 (card): No raw ids on the admin home or under team names (a copy button where an id is needed) — test `TestAdminHomeAndTeamsShowNoRawIDs`
  Verify: unit test, no database. Home: the same 14 pages plus one where the workspace can't be read; nothing shown is the workspace's id, the admin's id, the workspace handle or anything shaped like an id. Teams: two teams (one with three members: named, email only, name unknown; one empty); the team names, member names and emails are shown, no team id or member id is shown as text or tooltip, and the Add member, Remove and Delete forms still carry their ids. With Q1 A no copy button is added: no id is needed on either page. Browser screenshot of Teams on a local copy, `ac2-teams-no-ids.png`. **Live server (L2):** the home and Teams (after creating one team) show nothing shaped like an id.
- AC3 (proposed): The admin home's top bar says "Admin console", the line under "Welcome, <name>" reads "Add your teams, choose what your engineers receive, and see how Leorna is used.", and the box that held "Current session" is headed "Your account" — test `TestAdminHomeGreetingInPlainWords`
  Verify: unit test, no database, on the page a signed-in admin gets; it also checks "isolated", "server-resolved" and "Current session" are gone. Browser screenshot of the top of the home, `ac3-home-greeting.png`. **Live server (L3):** the three texts are on the admin home.
- AC4 (proposed): The "Your account" box shows the admin's email and a "Workspace" row with the workspace's name (the signed-in admin's own workspace, never its id or handle); when the name can't be read or is blank the row is left out and the home still opens — test `TestAdminHomeShowsWorkspaceByName`
  Verify: unit test, no database: named workspace (and the home asked only for the signed-in admin's own workspace); no workspace store; unreadable store; blank name; a name with markup is shown as text; the workspace ID is still on the Workspace page. Browser screenshot of the box, `ac4-account-workspace.png`. **Live server (L4):** the box's Workspace row equals the name in the Workspace page's heading.
- AC5 (proposed): On Teams, a member whose name can't be looked up is shown as "Name unavailable" with "Reload the page to see the name.", never by id, and that row's Remove button still removes exactly that member — test `TestTeamsMemberWithoutNameShowsNoID`
  Verify: unit test, no database, three ways a name can be missing (names not wired, lookup failed, member not in the list). Picture `ac5-name-unavailable.png`: the test's own page opened in Chrome, cropped to the team's row (a healthy server can't be put in this state, so no live check).

All five fail on `8d014ca` today with real per-test FAIL lines (the test file compiles on the base) and pass with the change: `evidence/1k5ntztyuna/planner/red-base-8d014ca.log`, `green-prototype.log`.

## Current behaviour (file:line on `8d014ca`; the gap is still there)

The card cites `internal/web/handler.go:827, :831, :841` at `cde98ce`. The same lines are now:
- `internal/web/handler.go:863`: `<header><strong>Leorna Control Plane</strong><span>Tenant-isolated session</span></header>`
- `internal/web/handler.go:867`: `<p>Your sign-in is connected to one server-resolved tenant.</p>`
- `internal/web/handler.go:877-878`: `<h2 id="session-title">Current session</h2>` and `<dl><dt>Email</dt><dd>{{.Email}}</dd><dt>Tenant</dt><dd>{{.TenantID}}</dd></dl>`; the id comes from `adminPageData.TenantID` (`handler.go:622`), filled at `handler.go:673`.
- `internal/web/teams_view.go:290` (the Teams template, one long line) holds three ids a person can read: `<td>{{.Name}}<br><small class="muted">{{.ID}}</small></td>` (under every team name), `<span class="who" title="{{.ID}}">` (hover on a member), and `<strong>Unknown user</strong><small>{{.ID}}</small>` (a member with no name or email; `memberIdentities`, `teams_view.go:204-221`, says "members are shown by id" when the lookup fails).

Two existing tests pin the old behaviour and change with it:
- `internal/web/handler_test.go:68` (`TestLoginTenantIsolationAdminAndLogout`) requires the home to contain the tenant id. The session's tenant is already proven a few lines earlier through `/v1/session` (`handler_test.go:82`).
- `internal/web/admin_ui_test.go:89` (`TestTeamsViewShowsMemberNameAndEmail`) requires `title="u-1"` (the hover id of Q2).

Facts the change relies on:
- The Workspace page already shows the workspace's Handle and ID (`internal/web/workspace_view.go:138`), and the home's link row starts with a "Workspace" link (`handler.go:879`). That is where an id is found when one is needed.
- The home can read the workspace name with the store the Workspace page uses: `handler.workspace.GetTenant` (`workspace_view.go:18-19`, wired at `cmd/control-plane/main.go:207`); the Postgres store refuses any tenant other than the request's own (`internal/store/postgres/store.go:83-90`).
- Team names are unique in a workspace (`internal/store/postgres/migrations/000003_teams.up.sql:13`), so a name alone identifies a team.
- A member always has a user row (`000003_teams.up.sql:21`, `ON DELETE CASCADE`), so "name unavailable" only happens when the lookup itself fails.
- Tests that must keep passing unchanged: `Welcome, Dev Admin` (`dev_sign_in_page_test.go:127-283`), the session card's opening tag `<section class="card" aria-labelledby="session-title">` and its `<a href="/admin/workspace">Workspace</a>` link (`company_signin_link_test.go:39,111`, `third_party_content_test.go:252`), and `user-123` / `u-unknown` in the Remove forms (`teams_view_test.go:219`).

Not a schema, API or security-rule change: no migration, no `contracts/` edit, no new route, no script, both pages' Content-Security-Policy unchanged.

## The change

1. **Admin home** (`internal/web/handler.go`): the page data loses `TenantID` and gains `Workspace` (the name). `admin()` reads the name once with the session's own tenant id; any failure leaves it empty and logs a warning, like the setup and update boxes do. The template gets the new header text, the new sentence (with `id="home-lead"`), the "Your account" heading and the Workspace row.
2. **Teams** (`internal/web/teams_view.go`): three small cuts in the template; the comment and log line that say "showing ids" are corrected.
3. **Tests**: one new file with the five AC tests and their helpers; two existing assertions updated.

## Tasks (in order; test first; each RED seen failing for the right reason)

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna-control-plane-workflow.md` (Postgres test container) and `leorna/references/gates.md`. Go is `~/.local/leorna-toolchain/go1.27.5/bin`. Every `go test` and `make` run is capped: `systemd-run --user --scope -q -p MemoryMax=4G -p MemorySwapMax=0 …`.

**Task 0. Worktree.** `git -C ~/Leorna/leorna-control-plane worktree add ~/Leorna/1k5ntztyuna-admin-plain-words -b feat/1k5ntztyuna-admin-plain-words 8d014ca4c010f9cacb804ffa130bc95afc647cb5`. Do not branch from `main` and do not fetch or fast-forward anything: the base is that commit on purpose. Check `git log -1 --format=%H` is `8d014ca…` and `git config user.email` is the Leorna identity. Start your own Postgres test container (your own name, e.g. `b2-una-b-pg`, image and settings as `~/Leorna/1k5ntztwv8w-hunt/driver/local/up.sh` uses; database `leorna_test`) and export `LEORNA_TEST_DATABASE_URL`.

**Task 1. The tests, RED.** Copy `~/.hermes/plans/leorna/evidence/1k5ntztyuna/planner/admin_plain_words_test.go` to `internal/web/admin_plain_words_test.go` byte for byte (sha256 starts `cc86c3b4e3750555`). It holds `shownToAdmin` (reads a page as a person does) with its own test `TestShownToAdminReadsTextAndTooltipsOnly`, the five AC tests named above, and helpers that depend on nothing a sibling story edits (`homeWorkspace` embeds the `workspaceStore` interface and defines only `GetTenant`). Run:
`go test ./internal/web -run 'TestShownToAdminReadsTextAndTooltipsOnly|TestAdminHomeHasNoTenantWording|TestAdminHomeAndTeamsShowNoRawIDs|TestAdminHomeGreetingInPlainWords|TestAdminHomeShowsWorkspaceByName|TestTeamsMemberWithoutNameShowsNoID' -count=1 -v`
Expected: the helper test passes; the five AC tests each print `--- FAIL` (not a build failure), for the reasons in `planner/red-base-8d014ca.log`. Save the run as `builder/red-8d014ca.log` with an `EXIT=` line.

**Task 2. Admin home.** In `internal/web/handler.go`:
- `adminPageData` (L618-630): replace the line `TenantID    store.TenantID` with
  `Workspace   string // the workspace's name; "" when it cannot be read (the id is never shown instead)`
- `admin()`: just above `var page bytes.Buffer` (L668) add
  ```go
  // The workspace is shown by name. It is a convenience like the banners above: when the
  // name cannot be read the row is left out, and the page never falls back to the id.
  workspaceName := ""
  if handler.workspace != nil {
  	if tenant, err := handler.workspace.GetTenant(r.Context(), session.Principal.TenantID); err == nil {
  		workspaceName = strings.TrimSpace(tenant.Name)
  	} else {
  		handler.logger.Warn("workspace name unavailable", "error", err)
  	}
  }
  ```
  and replace `TenantID:    session.Principal.TenantID,` (L673) with `Workspace:   workspaceName,`.
- `adminTemplate`: L863 `<span>Tenant-isolated session</span>` → `<span>Admin console</span>`; L867 → `<p id="home-lead">Add your teams, choose what your engineers receive, and see how Leorna is used.</p>`; L877 `Current session` → `Your account` (keep `<h2 id="session-title">` and the section's opening tag); L878 → `<dl><dt>Email</dt><dd>{{.Email}}</dd>{{if .Workspace}}<dt>Workspace</dt><dd>{{.Workspace}}</dd>{{end}}</dl>`. Leave L879 (the link row), the `Welcome, {{.DisplayName}}` heading, the eyebrow and the sign-out button exactly as they are.
- `internal/web/handler_test.go:68-70`: the home must contain "Admin A" and "admin-a@example.com" and must **not** contain `string(tenantA)`; add a comment that the session's tenant is proven by `/v1/session` above.

**Task 3. Teams.** In `internal/web/teams_view.go`:
- Template (L290): `<td>{{.Name}}<br><small class="muted">{{.ID}}</small></td>` → `<td>{{.Name}}</td>`; `<span class="who" title="{{.ID}}">` → `<span class="who">`; `<strong>Unknown user</strong><small>{{.ID}}</small>` → `<strong>Name unavailable</strong><small>Reload the page to see the name.</small>` (no apostrophe in the text: the tests compare the raw HTML).
- `memberIdentities` comment (L204-205): "members are shown as "Name unavailable" (never by id) instead of failing the page"; log message (L214): `"team member names unavailable"`.
- `internal/web/admin_ui_test.go:89`: drop `title="u-1"` and the bare `"u-unknown"`; require `name="userId" value="u-1"`, `name="userId" value="u-unknown"` and `Name unavailable`; add that the body has no `title="` and that `shownToAdmin(body)` contains neither `u-1` nor `u-unknown`.

The exact result of Tasks 2 and 3 is `planner/prototype-fix.patch` (4 files, applies to `8d014ca` with `patch -p1`); type the edits, then compare with it. Run the Task 1 command plus `TestTeamsViewShowsMemberNameAndEmail|TestLoginTenantIsolationAdminAndLogout`: all PASS (`builder/green-<sha7>.log`). Then `go test ./internal/web -count=1` with and without the database URL.

One commit for Tasks 1-3: `feat(1k5ntztyuna): admin home and Teams in plain words, without raw ids`. (The card's second criterion spans both pages, so splitting the pages would leave a red test in the first commit.)

**Task 4. Prove the tests can fail.** Run `planner/mutants.py` (copy it; point `src` at the worktree; it applies ten deliberate breaks one at a time, restores each, and prints who caught it): old header, old sentence, "Tenant" label back, team id back, hover id back, unnamed member by id, falling back to the id or adding the handle when showing the workspace, untrimmed blank name, asking for another workspace. Expected: ten `KILLED by …` lines, as in `planner/mutants-prototype.log`; `git status --porcelain` empty afterwards. Save as `builder/mutants.log`.

**Task 5. Local copy, pictures, live-check script.**
- Build `./cmd/control-plane` from the head and run it with the hunt's recipe (`~/Leorna/1k5ntztwv8w-hunt/driver/local/up.sh`, copied to scratch; the hunt repo is read only), instance "i" (dev mode + auto setup). Sign in through the demo sign-in, create teams "Platform" and "Design", add yourself (the demo admin) to "Platform".
- Write `~/.hermes/plans/leorna/evidence/1k5ntztyuna/live/check-plain-words.mjs`, modelled on `~/.hermes/plans/leorna/evidence/1k5ntztyukc/live/check-inline-errors.mjs` (same arguments `--address-file <file> --out <folder> [--only L<n>]`, same sign-in, same masking, same refusal to save an image while an address, email, id, handle or token is readable; it never prints the address). It runs steps L1-L4 of "Live checks", prints one `L<n> PASS` or `L<n> FAIL` line each, writes `<out>/l<n>-….png` and `results.json`, creates only a team named `s12-una-<stamp>`, deletes it at the end, and adds no person. "Everything shown" is read in the browser: `document.title`, `document.body.innerText`, every `title`, `aria-label`, `alt` and `placeholder` attribute, and the values of visible fields. The ids it must not find are read in memory from `/v1/session` and from the Teams forms' `action` attributes and are never printed.
- Prove the script on the local copy (address file = a scratch file with the local origin): four PASS lines on the head; on a local copy of `8d014ca` L1-L3 FAIL (L4 fails there too: no Workspace row).
- Pictures into `~/.hermes/plans/leorna/evidence/1k5ntztyuna/builder/`, taken from the local copy: `ac1-home-no-tenant.png` (whole home), `ac2-teams-no-ids.png` (the Current teams table), `ac3-home-greeting.png` (top bar, greeting and sentence), `ac4-account-workspace.png` (the "Your account" box). For `ac5-name-unavailable.png`: a scratch-only test file (never committed; delete it and check `git status --porcelain` is empty) that renders `teamsPageHTML(t, handler)` with `handler.SetMemberNames(awayUserDir{})` on `teamsRepoWithPeople()` and writes it to a file; open that file in Chrome and crop to the "Platform" row.
- Look at every picture before keeping it: email and the "Connect Leorna clients" domain masked, no address bar, no id, no handle, no token; no banner, caption or note added to any image.

**Task 6. Gates.** `make check` in the worktree with the Postgres container (read the Postgres tests as PASS, not SKIP, from a `-v` or `-json` run), plus the five AC tests by name with `-v -count=1`. `git diff --name-only 8d014ca...HEAD` lists no `.github/` path, no migration and no `contracts/` file. Save `builder/gates-<sha7>.txt` with `EXIT=` lines and a terminal picture `gates-<sha7>.png`. **Stop at `ready-for-review`.** Never push.

**Task 7. Docs & records (last).** Commit `docs(1k5ntztyuna): admin home and Teams wording`.
- `internal/web/README.md`: a new section right after "## Members who open the admin console (86bd5fx1b)":
  "## Admin home and Teams in plain words (1k5ntztyuna)" — the home never says "tenant" and neither page shows an id; the home's "Your account" box names the workspace (read with the session's own tenant id; the row is left out when the name can't be read, never replaced by the id); the workspace ID and handle stay on the Workspace page; Teams keeps ids only in form addresses and hidden fields; a member whose name can't be looked up shows as "Name unavailable"; `shownToAdmin` in `admin_plain_words_test.go` reads a page as a person does and is the helper to reuse for such checks.
- `README.md:316-326` (Teams and membership): no change needed; re-read it and say so.
- `delivery/stories.json`: the entry `"1k5ntztyuna": {"name": "Admins read the admin home and Teams in plain words, without raw ids", "prs": {"LeornaAI/leorna-control-plane": [<PR number>]}}` is appended as text at the end by the finisher of the combined branch, once the PR exists (not by this builder).
- Hand-over drafts by the finisher (never pushed or posted unasked): this story's part of the combined PR text, and a closing comment for the card in `clickup-evidence.md` format (WHAT WAS DONE; WHAT WAS VERIFIED with the AC → test → picture table, gates, CI run, the live run; NOT VERIFIED), posted only on "post" after the merge.
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/web/handler.go` (`adminPageData`, `admin()`, `adminTemplate` L863-878), `internal/web/teams_view.go` (`teamsTemplate`, `memberIdentities`).
Tests: `internal/web/admin_plain_words_test.go` (new), `internal/web/handler_test.go` (one assertion), `internal/web/admin_ui_test.go` (one assertion).
Docs and records: `internal/web/README.md`; `delivery/stories.json` (finisher, combined branch).
Not touched: `internal/web/workspace_view.go`, `internal/web/admin_ui.go`, migrations, `contracts/`, `.github/`, the client repo, `deploy/local/`.

## Pipeline and timing (Justin's rule, 2026-12-13)

Full pipeline. The builder builds test-first now (tests are part of the build) and stops at `ready-for-review`. **No review, verifier, auditor or live check runs for this story until the current combined PR (`8d014ca`'s branch) has merged and the five stories are combined into one branch.** Then, on the combined branch: review → fix until `MOVE ON`, redeploy to the Sprint 12 server, verifier, blind auditor, `ac-check.sh`, one PR.

Forecast for the builder: 45-75 minutes (edits and tests about 15, `make check` about 20, local copy, pictures and the live script about 30).

## Live checks on Justin's Sprint 12 server (run by agents; the planner contacted no server)

**When:** after the five are combined, the combined head is reviewed clean, and it is redeployed with route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` (one round of Justin's installer clicks). First the verifier (`--out <evidence>/verifier/live/`), then, separately, the blind auditor (`--out <evidence>/auditor/live/`). Each reads the address from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) and never prints it, and first proves the deployed commit contains this story's head (`git merge-base --is-ancestor <story head> <deployed commit>`, from the deploy record in `sprint12-deploys.md`).

**Deployer's before/after probe for this story:** signed in, does `/admin` contain "Tenant-isolated session"? Before (current image): yes. After (combined candidate): no.

| # | Proves | Steps (`check-plain-words.mjs`) | Expected | Picture |
|---|---|---|---|---|
| L1 | the first criterion | Sign in with the demo sign-in; open the admin home; read everything shown | No "tenant" in any letter case | `live/l1-home.png` (whole home) |
| L2 | the second criterion | Same page, then Teams: create team `s12-una-<stamp>`, read everything shown; at the end delete that team | Nothing shaped like an id; not the workspace's id or handle, not the admin's id, no team id; the new team's name has nothing under it | `live/l2-teams.png` (Current teams table) |
| L3 | the third criterion | Admin home | Top bar "Admin console"; the new sentence; heading "Your account" | `live/l3-greeting.png` |
| L4 | the fourth criterion | Admin home, then Workspace | The box's Workspace row equals the Workspace page's heading | `live/l4-account.png` (the box) |

The fifth criterion has no live step (the state needs a broken name lookup).
"Old code" record for the live pages: the hunt's own pictures of a main install, `~/Leorna/1k5ntztwv8w-hunt/walks/happy/shots/015-admin-home.png` and `046-teams.png`; the verifier also runs every AC test on `8d014ca`.

**What is written and undone:** one team `s12-una-<stamp>`, created and deleted by the script (two permanent Change history rows stay: created, deleted). No person is added, nothing is renamed, nothing in the cloud is touched. If the delete fails, the script says so and the agent deletes that one team by hand from Teams. Run it when no sibling story's live check is mid-run on Teams.

**Privacy:** the home shows the admin's email and, in "Connect Leorna clients", the server's address; Teams shows member emails. The script masks them before every picture and refuses to save one where an address, email, id, handle or token is still readable. Never the shared DEV server, Christian's or Yan's.

**Justin's part:** only the installer clicks of the one redeploy round. Nothing is tagged `(live)`.

## Overlap and merge order (for the combine step)

With `8d014ca` itself (already in this story's base, so no conflict; these must stay as they are):
- The small-admin-fixes work put `{{if .SSO}} · Company sign-in{{end}}` into the home's link row (`handler.go:879`) and `SSO` into `adminPageData`. This story edits the lines just above it (L863, L867, L877, L878) and the `TenantID` field and its assignment, and leaves the link row, the section's opening tag and `id="session-title"` alone (its tests look for them).
- The demo sign-in work's tests look for "Welcome, Dev Admin"; the greeting line is not changed.

With the four siblings:

| Sibling | Its page | Shared with this story | What to expect |
|---|---|---|---|
| `1k5ntztyuny` workspace name changed meanwhile | `/admin/workspace` | The home now calls `handler.workspace.GetTenant(ctx, tenantID)` (interface `workspaceStore`, `workspace_view.go:18`). No file in common. | No text conflict. If it changes `GetTenant`'s signature, one call in `admin()` and one fake method (`homeWorkspace.GetTenant` in `admin_plain_words_test.go`) follow. A changed `UpdateTenantName` does not touch this story (the fake embeds the interface). |
| `1k5ntztyunw` base pack vs starter packs | `/admin/setup` | The home's setup box (`handler.go:870-872`) and `clientURLCardHTML` are not edited here. `adminHomeStates` in the new test builds `onboarding.Progress{Done, Ready}` and `onboarding.QuickStartState{Status}`. | No text conflict. If it renames those fields or rewords the home's setup box, the state table follows. |
| `1k5ntztyun2` company sign-in errors | `/admin/sso` | `internal/web/handler.go` only if it adds a route or a `Handler` field (other hunks: the struct from L62, `Routes()` from L243). | Clean merge expected. |
| `1k5ntztyukv` Cloud providers | `/admin/cloud` | Nothing. (Its page says "…databases for your tenant", `cloud.go:104`: see "Other things found".) | Clean merge expected. |
| All five | | `internal/web/README.md` (each adds a section; this one goes right after "Members who open the admin console"); `delivery/stories.json` (one append of five entries on the combined branch); new test files in package `web`. | README: keep every section. Two stories' test helpers with the same name merge clean but don't compile: run `go vet ./internal/web` on the trial merge. This story's helper names: `shownToAdmin`, `unreadBlocks`, `hiddenFields`, `readAttributes`, `markupTags`, `uuidShape`, `tenantWord`, `homeWorkspace`, `acmeHome`, `acmeWorkspace`, `unreadableWorkspace`, `adminHomeAs`, `adminHomeStates`, `teamsRepoWithPeople`, `teamsPageHTML`, `homeHeader`, `homeAccount`, `awayUserDir`, and the constants `platformTeamID`, `emptyTeamID`, `adaID`, `linusID`, `strangerID`. |

After the combine, rerun this story's five AC tests by name and `TestTeamsViewShowsMemberNameAndEmail`, `TestLoginTenantIsolationAdminAndLogout`: a sibling that adds text to the home (a new box, a new sentence) is read by the first two tests, which is the point.

**Suggested merge order:** this story first (two templates and one read, the smallest), then `1k5ntztyunw`, `1k5ntztyun2`, `1k5ntztyuny`, `1k5ntztyukv`. Any order works for this story; merges, never rebases.

With Q1 B or C instead: this story would also edit the Workspace template (`workspace_view.go:138`, one line) and its Content-Security-Policy line (`workspace_view.go:86`), a certain conflict with `1k5ntztyuny`; merge that story first.

## Choices and assumptions

- "Leorna Control Plane" (top left), the "Admin workspace" eyebrow and "Welcome, <name>" stay: other pages and tests use them.
- "Sign out securely" and the whole link row stay.
- The workspace name is plain text, not a link: the "Workspace" link is the first link in the row right under it.
- A blank or unreadable workspace name hides the row; the home never fails because of it.
- A row whose member has no name keeps its Remove button, as today.
- The sentence under the greeting is the planner's wording; the setup box below it stays the "what to do next" (Q3 A).
- The word "tenant" may still reach the home through data (a workspace or a person named so); the criterion is about Leorna's own words.
- No copy button anywhere (Q1 A), so no script and no Content-Security-Policy change.
- One feature commit and one docs commit on `feat/1k5ntztyuna-admin-plain-words`; the combine step merges the branch.

## Risks

- **Evidence leaks.** The home shows an email and the server's address; a picture needs both masked. Every picture is looked at before use.
- **Members with no name look alike.** If the name lookup fails, several rows read "Name unavailable" and can't be told apart; before, their ids told them apart (though not who they were). The text asks for a reload; the state is rare (a failed database read).
- **Tests that silently skip.** The five AC tests need no database, but `make check` does; read PASS, not SKIP.
- **Combine.** Same-named test helpers or a changed `workspaceStore` break the build with no text conflict (see Overlap).
- **One more database read per home view** (one row by primary key). Not measurable.
- **Pinned by tests on purpose.** The exact sentences are in tests; a later wording change edits `TestAdminHomeGreetingInPlainWords`.

## What the planner proved (scratch copy of `8d014ca`, nothing in the repo touched)

Files in `~/.hermes/plans/leorna/evidence/1k5ntztyuna/planner/`:
- `admin_plain_words_test.go`: the test file for Task 1.
- `prototype-fix.patch`: the source and test edits of Tasks 2-3.
- `red-base-8d014ca.log`: the test file alone on a clean export of `8d014ca`: the helper test passes, the five AC tests each FAIL (`EXIT=1`).
- `green-prototype.log`: with the patch: the five AC tests and the two edited tests PASS (`EXIT=0`).
- `mutants-prototype.log` and `mutants.py`: ten deliberate breaks, ten caught.
- `go vet ./internal/web` and `go build ./...` clean; `go test ./internal/web -count=1` without a database: ok.
- `web-db-prototype-summary.txt`: the whole `./internal/web` package with the planner's own throwaway Postgres (removed afterwards): 398 tests passed, 0 failed, 17 skipped by their own guards (Chrome, another service or a live server), `EXIT=0`. So no database-backed test pins the old words or ids.

Not run by the planner: `make check` (lint, audit, the other packages), any browser, any picture, the live script.

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `ux-frontend-workbench` (wording and the "what a person reads" checks), `mutation-testing-discipline` (Task 4; memory cap), `playwright` (pictures and the live script).
Reviewers: `requesting-code-review`, `code-review-practice`, plus `multi-tenant-auth-management` and `security-best-practices` for the one new read (the workspace name, by the session's own tenant id) and for output escaping.
Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
None of these ends with a "Mandatory Validation and Agent Defect Loop". Not needed: `backend-data-migrations` and `api-contract-drift-guard` (no migration, contract untouched; both have that loop and are not loaded).

## Done bar

Every AC accepted on one reviewed head of the combined branch, each with its test and picture; `make check` green; the combined PR's CI green; `delivery/stories.json` holds the `1k5ntztyuna` entry with the PR number; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyuna` passes (`delivery/README.md`); the live table run on the redeployed server by the verifier and the auditor; the closing comment drafted. The builder never pushes; nothing is posted until Justin says so.

## Other things found (not folded in)

1. **Projects shows a raw id under every project name** (`internal/web/projects_view.go:190`, `<td>{{.Name}}<br><small>{{.ID}}</small></td>`): the same thing as Teams, one cut. Idea, low. Not on this card (its pages are the home and Teams).
2. **Cloud providers says "tenant"**: "Connect a cloud account to provision managed databases for your tenant." (`internal/web/cloud.go:104`). Wording, low. It is `1k5ntztyukv`'s page.
3. **The team budget page says "tenant"**: "Tenant spike defaults", "Spike monitoring uses the tenant defaults." (`internal/web/cost_alerts.go:412`, `:414`). Wording, low.
4. **Usage shows a person's id on hover** (`title="u-1"`, pinned by `internal/web/ui_polish_test.go:43`): the same pattern as the Teams tooltip. Idea, low.
5. **Change history shows people as ids** (`internal/web/audit.go:130`, Actor column). Known from the small-admin-fixes plan. Idea, medium for readability.
6. **The workspace handle starts with "tenant-"** and sits beside the raw ID on Workspace (`internal/web/workspace_view.go:138`), with no copy button. The handle is permanent data. Idea, low; `1k5ntztyuny`'s page.
7. **Every admin page's back link is called "Admin workspace"**, next to a page called "Workspace" (`teams_view.go:290`, `workspace_view.go:138`, `library.go:353`, and others). Naming, low.

## Skill lessons

See the planner's report (`skill_lessons`).
