# Change history in plain words, filtered by picking a person or an object

Card: [Admins can read and filter change history by people and objects](https://app.clickup.com/t/1k5ntztyn1a) (user story by Yan, Improvement Ideas, assigned to Justin; hunt finding F-006 saw the same thing on Justin's own install; page `/admin/audit`).
Repo: `leorna-control-plane` only. Planned 2026-12-13 on **`819993edb0fd99a955eea3676a1d5216d145d0ce`** (the batch 2 branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish` as the brief named it).
**The base moved while this was planned:** PR #190 merged; GitHub `main` is now `ce71984` (read at hand-off, 22:20). `git diff --name-only 819993e ce71984` lists one file, `delivery/stories.json` (batch 2's PR record), which this builder does not touch, so every proof below holds on `ce71984` as it stands. The builder branches from `819993e` as briefed, or from `ce71984` if the main session moves all six there: for this story the two are the same code.
One of six admin-console stories planned at the same time, built on six branches, then combined into one branch and one PR.
Plan only: no branch, no worktree, no commit, no ClickUp write, no server contacted. The planner did build and test the change in a scratch copy of `819993e` (see "What the planner proved"); two pictures of that scratch page are in `evidence/1k5ntztyn1a/planner/preview-rows.png` and `preview-filter.png` (made-up people, not for ClickUp).

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. How does an admin pick who or what to filter by?** Today there are two boxes, "Actor ID" and "Target ID", that only take an ID.
- A ⭐ Two lists: "Person" and "What changed", by name
- B Boxes to type a name into, with suggestions
- C A, plus clicking a name in a row filters by it

A needs no typing and no spelling, and the address a pick produces is the same as today (`?actor=<id>&target=<id>`), so old links keep working. B needs rules for names that match nobody or two things. C is A with about 20 more lines; it can be a follow-up.

**Q2. Where do the exact facts go (IDs, the action code, the before and after values)?** The card wants them kept for exact audit work, but out of the way.
- A ⭐ Under a "Details" fold on each row, closed at first
- B The action code stays in the row; the rest folds
- C Before and After stay as columns; only names are added

A gives rows a person can read in one line each. With A, two recorded browser journeys of older stories (integrations, updates) get one line each to open the folds before they read the page; with B they stay untouched.

**Q3. Show the person's email under their name?**
- A ⭐ Yes: name and email, the way Teams shows people
- B Name only

Two people can share a name; the email tells them apart. Every evidence picture masks emails either way.

## Playback

Change history today is written for a developer. The filter asks for an "Actor ID" and a "Target ID". Every row shows the person as a long ID, the action as a code (`team.create`), the object as another long ID, and two columns of raw JSON. Typing a person's name into the filter is refused; typing a team's name finds nothing.

After this story:
- Each row reads as a sentence in four columns: **Time · Person · What happened · What**. For example: `Ada Lovelace · Added a member to a team · Team Platform Engineering`, with "Member: Grace Hopper" in small print under the team.
- The exact record is one click away: a "Details" fold under each row holds the record ID, the person's ID, the action code, the object's ID and the stored before and after values, unchanged.
- The filter is two lists. "Person" lists everyone who has made a change, by name. "What changed" lists the objects changed most recently, by name, grouped as Teams, Projects, Packs, Company variants, Integrations and Settings. A deleted team or project is still in the list, marked "(deleted)".
- Names come from the history itself, so a deleted team still has its name. A change Leorna made by itself reads "Leorna (automatic)". A person whose name can't be looked up reads "Name unavailable", never an ID.
- Nothing stored changes: same records, same API (`/v1/audit`), same addresses, no database change. Only admins can open the page, as today.

Words, before → after:

| Where | Today | After |
|---|---|---|
| Filter, first field | Actor ID (a text box) | Person (a list: "Anyone", then names) |
| Filter, second field | Target ID (a text box) | What changed (a list: "Anything", then names in groups) |
| Table columns | Time · Actor · Action · Target · Before · After | Time · Person · What happened · What, with "Details" under each row |
| A person | a long ID | name and email; "Leorna (automatic)"; "Name unavailable" |
| An action | `team.delete` | Deleted a team (full table under "The words") |
| An object | a long ID, or `sso`, `client-versions` | Team Gone team; Company sign-in; Client versions |
| A filter value that is not a person's ID (old link, typed address) | "Actor ID must be an ID, not a name. Copy one from the Actor column, or clear the filters." | "That person is not in the list. Pick a person from the list, or clear the filters." |

## Acceptance criteria

The card has three rough criteria ("optional; refine in review"); they are kept word for word and marked **card**. Two more are written by the planner and marked **proposed**. "Readable without opening Details" means the page's text and the labels of the filter lists, with every fold closed. No AC is `(live)`: an agent can run every check.

- AC1 (card): A change row identifies the actor, action, and target in human-readable terms when names are available — test `TestChangeHistoryRowsNamePersonActionAndObject`
  Verify: integration test (real Postgres, real routes, signed in as an admin). An admin creates a team, renames it, adds a member, creates a project, creates and deletes a second team, and a member signs out; `/admin/audit` then shows seven rows whose Person, What happened and What cells read exactly as in the plan's example (the renamed team by its newest name, the deleted team by its name, the member by name), the columns are Person / What happened / What, and nothing readable without opening Details is an ID, an action code, raw JSON, "Actor ID" or "Target ID". Browser screenshot on a local copy, `ac1-rows-plain-words.png`. **Live server (L1).**
- AC2 (card): Admins can still access stable IDs and before/after details for exact audit work — test `TestChangeHistoryKeepsExactFactsUnderDetails`
  Verify: integration test (real Postgres). For every record the store holds, its row has a closed "Details" fold with Record ID, Person ID, Action code, Object ID, Before and After equal to the stored record, value for value; and `/v1/audit` still returns the same seven fields with the same values (the API has not moved). Browser screenshot of one row with its fold open, IDs masked, `ac2-details-open.png`. **Live server (L2).**
- AC3 (card): Filtering does not require copying a UUID for common people or objects — test `TestChangeHistoryFilterPicksPeopleAndObjectsByName`
  Verify: integration test (real Postgres). The page has no box to type an ID into; the Person list offers "Anyone" and each person who made a change by name and email; the What changed list offers "Anything", the teams (the deleted one as "Gone team (deleted)") and the project by name, and nothing else (a sign-out is about a person, who is picked in the Person list); no choice shows an ID; picking Grace by her label lists only her change and keeps her selected; picking the deleted team lists its delete and its create; picking a person and a team together lists only what matches both; a pick sends the stable ID, so old links work; another workspace's people and teams are nowhere on the page; a member still gets 403. Browser screenshot with a team picked, `ac3-filter-by-name.png`. **Live server (L3).**
- AC4 (proposed): Each of the 47 actions the server records today is shown in plain words with the kind of thing it is about (the table under "The words"), and an action that has no words yet shows its code and its target as stored instead of nothing — test `TestChangeHistoryWordsEveryRecordedAction`
  Verify: integration test (real Postgres). One record per action (two for a pack assignment: to a team, to a project) plus one made-up action is put in the history; the page (`?limit=200`) shows 49 rows, and each row's What happened and What cells equal the table's words, with no action code where a person reads except for the made-up action. Terminal capture of the run with its 49 pass lines, `ac4-every-action.png`. **Live server (L4)** for the kinds of change the live history holds.
- AC5 (proposed): A change Leorna made by itself reads "Leorna (automatic)" and a person whose name cannot be looked up reads "Name unavailable", in the row and in the Person list, never as an ID — test `TestChangeHistoryNamesAutomaticAndUnknownPeopleWithoutIDs`
  Verify: integration test (real Postgres). A monthly report sent by the system and a sign-out by a user the workspace no longer knows are put in the history; their rows and the Person list read those two labels, no ID is readable without opening Details, and picking "Leorna (automatic)" lists the automatic change. Browser screenshot of the two rows on a local copy, `ac5-automatic-and-unknown.png`. No live step (a healthy server can't be put in this state by an agent).

All five fail on `819993e` today with real per-test FAIL lines (the test file compiles on the base: it uses nothing the change adds) and pass with the change: `evidence/1k5ntztyn1a/planner/red-base-819993e.log` (5 FAIL, `EXIT=1`), `green-prototype.log`.

## Current behaviour (file:line on `819993e`; the gap is still there)

The card was seen on `cde98ce`; batch 2 did not touch this page. On `819993e`:
- `internal/web/audit.go:130` (the page template, one long line): the filter is `<label>Actor ID <input name="actor" …>` and `<label>Target ID <input name="target" …>`; the table is `Time · Actor · Action · Target · Before · After`, with `{{.Actor}}` and `{{.Target}}` printed as stored, the action as `<code>{{.Action}}</code>` and the two snapshots in `<pre>`.
- `internal/web/audit.go:107-112` (`renderAudit`) copies each record's fields straight into the row: no name is looked up.
- `internal/web/audit.go:96-105` (`auditFilterNotice`): a person filter that is not an ID gets "Actor ID must be an ID, not a name. Copy one from the Actor column, or clear the filters." (added by `1k5ntztyukc`, so the raw JSON page is gone, but the admin is still told to copy an ID).
- `internal/store/postgres/audit.go:31-41` (`ListAudit`): the store filters by exact actor ID (`validUUID`) and exact target; `internal/audit/audit.go:29-31`: the reader has one method.
- The hunt's records of the same page: `~/Leorna/1k5ntztwv8w-hunt/walks/edge/shots/128-audit.png` (IDs, codes, JSON), `walks/edge/steps.jsonl` steps 95-96 (filter by "Dev Admin" refused; filter by team name `hunt-team-a` finds nothing), `findings/F-006.json`.

Facts the change relies on (all read on `819993e`):
- A record holds `actor` (a user ID), `action`, `target` (text) and two JSON snapshots (`migrations/000004_audit.up.sql`). Records can't be edited or deleted (trigger), and they are written only by the store (`appendAudit`, 47 action codes across `internal/store/postgres/*.go`; the list is the table below).
- Many snapshots carry the object's `name` (team, project, pack, company variant, custom integration); an integration's carries `tileId`. A membership record has only `teamId` and `userId`, so the team's name must come from the team's other records.
- People's names are already available to admin pages: `handler.memberNames.ListUsers` (`internal/web/teams_view.go:21`, `:206-221`, wired to the Postgres store at `cmd/control-plane/main.go:186`), admin-only in SQL (`internal/store/postgres/users.go:13-18`). Teams shows a failed lookup as "Name unavailable".
- Automatic changes use the actor `00000000-0000-0000-0000-000000000000` (`internal/store/postgres/monthly_report_mail.go:17`).
- The page is admin-only twice: the route (`handler.go:366`, `requireAdmin`) and the store (`beginOrg(ctx, actor, true)`, `teams.go:31-49`, which re-reads the role).

Existing tests that pin today's page and change with it (the behaviour they protect is kept):
- `internal/web/inline_errors_test.go:730-743` (`TestAC7AuditActorNameShowsInlineError`), `:745-784` (`TestAuditInvalidLimitShowsInlineError`) and `internal/web/inline_errors_postgres_test.go:273-292`: they look for `<input name="actor"`, `<input name="target"` and the old sentence. Kept: same statuses, the sentence beside the field, the typed values kept, "Clear filters". Changed: the fields are lists (the kept value is the selected choice) and the sentence's words. The fake `inlineAudit` (`:709`) gets the new reader method.
- `internal/web/admin_ui_test.go:105` builds a row by the old field name `Actor`.
- Two recorded browser journeys, run only when their evidence variables are set (not in CI): `internal/web/integrations_browser_test.go:248` and `internal/web/control_plane_update_browser_test.go:171-180` read the page's visible text and expect the action codes in it. With the codes in a closed fold, the visible text no longer has them (checked in Chrome: `innerText` leaves out a closed fold). Each gets one step that opens the folds first.
- Not changed, still green on the prototype: every test that looks for `<code>action</code>` in the page's HTML or counts `<td class="action">` (`pack_builder_test.go:646`, `control_plane_update_test.go:831-838`, `integration_governance_test.go:545`, `teams_test.go:726-731`).

## The change

1. **A history index in the store** (`internal/audit/audit.go`, `internal/store/postgres/audit.go`). The reader gets a second method, `ListAuditIndex(ctx, admin, targets)`. It returns, for the admin's own workspace only: the ID of everyone who has made a change, and the 200 most recently changed objects (plus any targets the page asks for), each with its newest action and the newest name its records carry. Two read-only queries in one transaction, behind the same admin check as `ListAudit`. No migration, no new table, no write.
2. **The words** (`internal/web/audit_words.go`, new): a table from action code to plain words and kind of thing; the rules that name what a record is about; the two filter lists.
3. **The page** (`internal/web/audit.go`): the handler reads the records as today, then the index and the people, and renders the new table and lists. `ListAudit`, its filter rules, the `/v1/audit` API and the OpenAPI contract are untouched.
4. **One shared constant**: `audit.SystemActor`; the store's own `systemActor` now takes its value from it (same value).

### The words (AC4's table; 47 actions)

| Action code | What happened | What |
|---|---|---|
| `team.create` · `team.update` · `team.delete` | Created a team · Renamed a team · Deleted a team | Team *name* |
| `membership.add` · `membership.remove` | Added a member to a team · Removed a member from a team | Team *name*, then "Member: *person*" |
| `project.create` · `project.renew` · `project.delete` | Created a project · Renewed a project · Deleted a project | Project *name* |
| `pack.seed` · `pack.create` · `pack.version.create` | Loaded the base pack · Created a pack · Saved a new pack version | Pack *name* |
| `pack.assign` | Assigned a pack version | Team *name*, or Project *name* when assigned to a project |
| `library.variant.create` · `.update` · `.merge` · `.ignore` · `.delete` | Created a company variant · Edited a company variant · Merged an update into a company variant · Ignored an update for a company variant · Deleted a company variant | Company variant *name* |
| `integration.configure` · `integration.update` | Set up an integration · Changed the settings of an integration | Integration *tile id* |
| `integration.custom.create` · `integration.custom.update` | Created a custom integration · Edited a custom integration | Integration *name* |
| `session.logout` | Signed out | Person *name* |
| `quickstart.skip` · `quickstart.complete` | Skipped the quick start · Finished the quick start | Quick start |
| `sso.configure` · `sso.remove` | Saved the company sign-in settings · Removed company sign-in | Company sign-in |
| `workspace.update` | Renamed the workspace | Workspace |
| `client_release.approve` · `client_release.remove` | Approved a client version · Removed a client version | Client versions, then "Version *v*" |
| `client_version_policy.update` | Changed the client version rules | Client versions |
| `monthly_report.settings_update` | Changed the monthly report settings | Monthly report |
| `monthly_report.email_sent` · `monthly_report.email_failed` | Sent the monthly report · Could not send the monthly report | Monthly report *month* |
| `cost_alert.rule_update` | Changed the cost alert for a team | Team *name*, then "Currency: *code*" |
| `cost_alert.defaults_update` | Changed the default cost alerts | Default cost alerts |
| `cloud.credential.store` | Connected a cloud account | Cloud account *provider* |
| `cloud.iac.create` · `cloud.plan.create` · `cloud.state.create` | Saved a cloud setup revision · Prepared a cloud plan · Recorded the applied cloud state | Cloud setup revision *provider version* · Cloud plan · Cloud state *provider version* |
| `cloud.connection.create` · `.ready` · `.failed` · `.attach` | Started creating a database connection · Finished creating a database connection · Could not create a database connection · Connected an existing database | Database connection |
| `cloud.connection.secret` | Stored a database connection secret | Database connection secret |
| `controlplane.update.request` | Started a server update | Server update |
| `controlplane.update` · `controlplane.rollback` | Finished a server update · Rolled back a server update | Server update, then "Result: *succeeded/failed/blocked*" |

The terms follow `GLOSSARY.md` (base pack, company variant) and the page names on the admin home (Company sign-in, Client versions, Monthly report, Cloud providers' "cloud account").

The "What changed" list shows, of the 200 most recently changed objects: Teams, Projects, Packs, Company variants and Integrations that have a name, and under Settings: Company sign-in, Workspace, Client versions, Monthly report, Cloud account (*provider*), and "Quick start and default cost alerts" (those two share one target). One-off things with no name (a pack assignment, a cloud plan, a server update, a monthly send) are not listed; a link that filters by one (for example from another page or an old bookmark) still works and shows it as the selected choice under "Other".

## Tasks (in order; test first; each RED seen failing for the right reason)

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna-control-plane-workflow.md` (Postgres test container) and `leorna/references/gates.md`. Go is `~/.local/leorna-toolchain/go1.27.5/bin`. Every `go test` run is capped: `systemd-run --user --scope -q -p MemoryMax=4G -p MemorySwapMax=0 …`. The planner's files are in `~/.hermes/plans/leorna/evidence/1k5ntztyn1a/planner/` (called `planner/` below); the builder's evidence goes in `…/1k5ntztyn1a/builder/`.

**Task 0. Worktree.** `git -C ~/Leorna/leorna-control-plane worktree add ~/Leorna/1k5ntztyn1a-change-history-filter -b feat/1k5ntztyn1a-change-history-filter 819993edb0fd99a955eea3676a1d5216d145d0ce`. Use the base commit the brief names (that one, unless the main session moved all six stories to the merged `main`, `ce71984`); don't fast-forward or move anything yourself, and never write in `~/Leorna/sprint12-batch2`. Check `git log -1 --format=%H` is the briefed base and `git config user.email` is the Leorna identity. Start your own Postgres test container (your own name, e.g. `b3-n1a-b-pg`; image `mirror.gcr.io/library/postgres:18.6-alpine3.23`, user `leorna`, database `leorna_test`, `--memory 1g`, a free port on 127.0.0.1) and export `LEORNA_TEST_DATABASE_URL`. The store package's tests reset that database's public schema, so never point two runs at one database at the same time (make a second database such as `leorna_two_test` in the same container for a parallel run; the name must end in `_test`).

**Task 1. The acceptance tests, RED.** Copy `planner/audit_readable_postgres_test.go` to `internal/web/audit_readable_postgres_test.go` byte for byte (sha256 starts `583fe87611806cff`). It holds the fixture (`newHistoryFixture`: an admin Ada, a member Grace, another workspace's Mallory), helpers that read the page as a person does (`historyRows`, `historyOutsideFolds`, `historyOptions`, `historyPick`) and the five AC tests. It uses nothing the change adds. Run:
`go test ./internal/web -run 'TestChangeHistory' -count=1 -v`
Expected: five `--- FAIL` lines (not a build failure, not SKIP), for the reasons in `planner/red-base-819993e.log`. Save the run as `builder/red-819993e.log` with an `EXIT=` line.

**Task 2. The store index.** Test first: copy `internal/store/postgres/audit_index_test.go` out of `planner/prototype.patch` (`TestAuditIndexNamesActorsAndObjectsWithPostgres`); `go vet ./internal/store/postgres` fails with `undefined: audit.SystemActor` / `ListAuditIndex` (a build failure is this test's RED: it calls what the task adds). Then:
- `internal/audit/audit.go`: add the constant `SystemActor = "00000000-0000-0000-0000-000000000000"`, the constants `IndexLimit = 200` and `IndexTargets = 1000`, the types `Object{Target, Action, Name string; Recent bool}` and `Index{Actors []string; Objects []Object}`, and to `Repository` the method `ListAuditIndex(context.Context, store.Principal, []string) (Index, error)`, with the comments in the patch.
- `internal/store/postgres/audit.go`: add `auditNameSQL` and `ListAuditIndex` exactly as in the patch: refuse more than `IndexTargets` targets, a target over 200 characters or with a NUL (`org.ErrInvalid`, the same rules `ListAudit` has for a target); `beginOrg(ctx, actor, true)` (admin only, tenant context required); query 1 `SELECT DISTINCT actor::text FROM audit_records WHERE tenant_id=$1 ORDER BY 1`; query 2 groups the tenant's records by target, takes the newest action and the newest non-empty name (`name`, else `tileId`, from after then before), ranks by newest change, and returns the first `IndexLimit` (Recent) plus any asked-for target.
- `internal/store/postgres/monthly_report_mail.go:17`: `const systemActor store.UserID = audit.SystemActor` (add the `internal/audit` import).
- `internal/web/inline_errors_test.go`: give the fake `inlineAudit` its `ListAuditIndex` method (from the patch), or the web tests stop compiling.
Run `go test ./internal/store/postgres -run 'TestAuditIndexNamesActorsAndObjectsWithPostgres|TestAuditMutationAtomicityFiltersAndImmutability|TestMonthlyReport' -count=1 -v`: PASS, none skipped.

**Task 3. The words and the page.** Test first: copy `internal/web/audit_words_test.go` out of the patch (`TestAuditWordsCoverTheRecordedActions`, `TestAuditFieldReadsOnlyStringsOfObjects`, `TestAuditPageShowsNamesAsTextAndWorksWithoutPeople`, `TestAuditFilterKeepsAChoiceThatIsNotListed`; no database; a build failure until the code exists). Then:
- `internal/web/audit_words.go` (new), as in the patch: `auditWords` (the 47 rows above), `auditNouns`, `auditGroupOrder`, `auditNames` with `person`, `subject`, `personOptions`, `objectLabel`, `objectGroups`, and the helpers `auditField`, `auditRest`, `auditRelated`.
- `internal/web/audit.go`, as in the patch: `auditRow` and `auditPageData` get the new fields; `auditView` keeps its error rules (a refused filter is the page again under 400 with the notice; anything else keeps its problem document) and then calls the new `handler.auditNames(r, records)` (asks the index to name the filter's target, every row's target and, for pack assignments and cost alerts, the team or project inside the record; people through the existing `handler.memberIdentities`, best-effort); `auditFilterNotice` gets the new sentence; `renderAudit` fills the rows and the two lists; the template gets the two `<select>` lists (`name="actor"`, `name="target"`, so addresses stay the same), the four columns, and under each row a second table row `<tr class="exact">` holding `<details><summary>Details</summary>` with the six exact facts. Everything goes through `html/template` escaping; no script is added, so the page's Content-Security-Policy does not change.
- Existing tests, as in the patch: `inline_errors_test.go` (helper `inlinePicked`; the three audit tests read the selected choice instead of an input's value, and the new sentence), `inline_errors_postgres_test.go:273-292` (same), `admin_ui_test.go:105` (`Actor:` → `ActorID:`), `integrations_browser_test.go:248` and `control_plane_update_browser_test.go:172` (one `chromedp.Evaluate(openAuditFolds, nil)` step each; the constant `openAuditFolds` sits at the end of `integrations_browser_test.go`).
The exact result of Tasks 1-3 is `planner/prototype.patch` (13 files under `internal/`, applies to `819993e` with `patch -p1`). Type the edits or apply hunks, then compare with it (`diff` of each file against a scratch copy with the patch applied). Run the Task 1 command: five PASS (`builder/green-<sha7>.log`). Then `go vet ./internal/audit ./internal/store/postgres ./internal/web`, `gofmt -l internal/`, and the three packages' tests with the database (`-timeout 45m`; read PASS, not SKIP, from a `-json` or `-v` run) and `./internal/web` once without it.

One commit for Tasks 1-3: `feat(1k5ntztyn1a): change history in plain words, filtered by name`. (The reader's new method breaks the web tests' fake until it is added, and the page has no names without the index, so splitting would leave a red commit.)

**Task 4. Prove the tests can fail.** Run `python3 planner/mutants.py <worktree>` (21 deliberate breaks, one at a time, each restored: words back to codes, a person by ID, the fold losing a fact or starting open, a deleted object unmarked, a name unescaped, the index reading every workspace, a member allowed to read it, the oldest name instead of the newest, no limit). Expected: 21 `KILLED by …` lines as in `planner/mutants-prototype.log` (the planner's first run had one survivor, M14, a filter list that offered things of every kind; the AC3 test was tightened and the file above is the tightened one), exit 0, `git status --porcelain` empty afterwards. Save as `builder/mutants.log`. It uses the capped `go test`; give it its own database (see Task 0).

**Task 5. The two recorded browser journeys.** Because their reading of this page changed, run each once with Chrome (they skip without their variables): `LEORNA_INTEGRATIONS_EVIDENCE_DIR`, `LEORNA_INTEGRATIONS_CHROME_BIN` (and `LEORNA_INTEGRATIONS_CHROME_TMP`) for `TestIntegrationsBrowserJourneyWithPostgres`; `LEORNA_UPDATE_EVIDENCE_DIR`, `LEORNA_UPDATE_CHROME_BIN` for `TestControlPlaneUpdateBrowserJourneyWithPostgres`. Chrome: `~/.cache/ms-playwright/chromium-1254/chrome-linux64/chrome` with `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` and a short `TMPDIR` (`~/.cache/<4 chars>/t`). Write their output to a scratch folder, not to those stories' evidence. Expected: both PASS. If one can't run for a reason outside this change (the same failure on a clean `819993e` copy), say so with both outputs; don't edit it further. The planner did not run these two.

**Task 6. Local copy, pictures, live-check script.**
- Build `./cmd/control-plane` from the head and run it with the hunt's recipe (`~/Leorna/1k5ntztwv8w-hunt/driver/local/up.sh`, copied to scratch; the hunt repo is read only), instance "i" (dev mode + auto setup). Sign in through the demo sign-in; create team "Platform", rename it "Platform Engineering", create project "Apollo" in it, create and delete team "Gone team".
- Write `~/.hermes/plans/leorna/evidence/1k5ntztyn1a/live/check-change-history.mjs`, modelled on `~/.hermes/plans/leorna/evidence/1k5ntztyuna/live/check-plain-words.mjs` (same arguments `--address-file <file> --out <folder> [--only L<n>]`, same sign-in, same masking, same refusal to save an image while an address, email, ID, handle or token is readable; it never prints the address). It runs steps L1-L4 of "Live checks", prints one `L<n> PASS` or `L<n> FAIL` line each, writes `<out>/l<n>-….png` and `results.json`, creates only a team named `s12-n1a-<stamp>` and deletes it at the end. It picks from the lists by label, never by typing an ID.
- Prove the script on the local copy (address file = a scratch file with the local origin): four PASS lines on the head; on a local copy of `819993e`, four FAIL lines.
- Pictures into `builder/`, from the local copy, emails masked and every ID replaced by `[id]` in the page before the shot (as `control_plane_update_browser_test.go`'s `replaceUUIDs` does): `ac1-rows-plain-words.png` (the table), `ac2-details-open.png` (the "Created a team" row with its fold open), `ac3-filter-by-name.png` ("What changed" showing "Gone team (deleted)" and its two rows), `ac5-automatic-and-unknown.png` (two rows added to the local copy's own throwaway database with `psql`: a `monthly_report.email_sent` by the system actor and a `session.logout` by a user ID that has no user; never on any shared or live database). `ac4-every-action.png` is a terminal capture of `go test ./internal/web -run 'TestChangeHistoryWordsEveryRecordedAction' -count=1 -v` showing the command, the pass lines and `EXIT=0` (two captures if it doesn't fit).
- Look at every picture before keeping it: no address bar, email, ID, handle or token; no banner, caption or note added to any image.

**Task 7. Checks for this branch, then stop.** Per the batch rule the builder runs: the five AC tests by name (`-v -count=1`), the three touched packages with Postgres, `go vet`, `gofmt -l`, and `git diff --name-only 819993e...HEAD` listing no `.github/` path, no migration and no `contracts/` file. No full `make check`, no live check, no `delivery/stories.json`, no push: the combine step runs the full gates once on the combined head. Save `builder/checks-<sha7>.txt` with `EXIT=` lines and a terminal picture `checks-<sha7>.png`. **Stop at `ready-for-review`.**

**Task 8. Docs & records (last).** Commit `docs(1k5ntztyn1a): change history wording and filter`.
- `internal/audit/README.md:67-71`: rewrite the paragraph about the view: `/admin/audit` shows each record in plain words (person, what happened, what) with the exact record under "Details"; the filter is two lists whose values are the same `actor` and `target` IDs; `/v1/audit` is unchanged. Add a paragraph for `ListAuditIndex` (what it returns, tenant-only, admin-only, the 200 and 1000 bounds, names come from the records' own snapshots, never from request data) and name its test. Add one rule next to "Future domain mutation methods must call appendAudit" (`:13`): a story that adds an action also adds its words to `auditWords` in `internal/web/audit_words.go` and a row to `TestChangeHistoryWordsEveryRecordedAction`; until then the page shows the action's code.
- `README.md:378-380` (Change history): "…and filter by person or by what changed, picked by name. Each row has its exact record (IDs, action code, before and after) under Details."
- `internal/web/README.md`: a new section at the end, "## Change history in plain words (1k5ntztyn1a)": the words table lives in `audit_words.go`; names come from the history index and the workspace's people; "Name unavailable" and "Leorna (automatic)"; a browser journey that needs the codes opens the folds first (`openAuditFolds`).
- `delivery/stories.json`: the entry `"1k5ntztyn1a": {"name": "Admins can read and filter change history by people and objects", "prs": {"LeornaAI/leorna-control-plane": [<PR number>]}}` is appended as text at the end by the finisher of the combined branch, once the PR exists (not by this builder).
- Hand-over drafts by the finisher (never pushed or posted unasked): this story's part of the combined PR text, and a closing comment for the card in `clickup-evidence.md` format (WHAT WAS DONE; WHAT WAS VERIFIED with the AC → test → picture table, gates, CI run, the live run; NOT VERIFIED), posted only on "post" after the merge.
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/audit/audit.go` (constants, `Object`, `Index`, one interface method), `internal/store/postgres/audit.go` (`auditNameSQL`, `ListAuditIndex`), `internal/store/postgres/monthly_report_mail.go` (one constant, one import), `internal/web/audit.go` (`auditRow`, `auditPageData`, `auditView`, `auditNames`, `auditFilterNotice`, `renderAudit`, `auditTemplate`), `internal/web/audit_words.go` (new).
Tests: `internal/web/audit_readable_postgres_test.go` (new, the five AC tests), `internal/web/audit_words_test.go` (new), `internal/store/postgres/audit_index_test.go` (new), `internal/web/inline_errors_test.go`, `internal/web/inline_errors_postgres_test.go`, `internal/web/admin_ui_test.go` (one word), `internal/web/integrations_browser_test.go`, `internal/web/control_plane_update_browser_test.go` (one step each).
Docs and records: `internal/audit/README.md`, `README.md`, `internal/web/README.md`; `delivery/stories.json` (finisher, combined branch).
Not touched: `internal/web/handler.go`, `internal/web/admin_ui.go` (shared CSS), `internal/web/teams_view.go`, `contracts/` and the generated API code, migrations, `.github/`, the client repo, `deploy/local/`.

## Pipeline and timing (Justin's rule, 2026-12-13)

Full pipeline. The builder builds test-first now (tests are part of the build) and stops at `ready-for-review`. **No review, verifier, auditor or live check runs for this story until the previous batch's PR (#190, batch 2) has merged and the six stories are combined into one branch.** (#190 was merged when this plan was handed off; the six are not combined yet.) Then, on the combined head: the full gates once (combine step), this story's review → fix until `MOVE ON`, one redeploy to the Sprint 12 server, verifier, blind auditor, `ac-check.sh`, the live click-through, one PR.

Forecast for the builder: 70-110 minutes (edits and tests about 30, the touched packages with Postgres about 20, mutants about 10, the two browser journeys about 10, local copy, pictures and the live script about 30).

## Live checks on Justin's Sprint 12 server (run by agents; the planner contacted no server)

**When:** after the six are combined, the combined head is reviewed clean, and it is redeployed with route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` (one round of Justin's installer clicks). First the verifier (`--out <evidence>/verifier/live/`), then, separately, the blind auditor (`--out <evidence>/auditor/live/`). Each reads the address from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) and never prints it, takes the live lock (`sprint12-live.lock`), and first proves the deployed commit contains this story's head (`git merge-base --is-ancestor <story head> <deployed commit>`, from the deploy record in `sprint12-deploys.md`).

**Deployer's before/after probe for this story:** signed in, does `/admin/audit` contain `Actor ID`? Before (current image): yes. After (combined candidate): no.

| # | Proves | Steps (`check-change-history.mjs`) | Expected | Picture |
|---|---|---|---|---|
| L1 | the first criterion | Sign in with the demo sign-in; on Teams create team `s12-n1a-<stamp>`; open Change history | The top row reads the admin's name · "Created a team" · "Team s12-n1a-<stamp>"; with every fold closed, nothing readable on the page (text and list labels) is shaped like an ID, and "Actor ID" / "Target ID" are gone | `live/l1-rows.png` (the table's first rows) |
| L2 | the second criterion | Open that row's Details; read `/v1/audit?target=<the team's id>` in the same session (the ID is taken from the row's own fold, held in memory, never printed) | The fold shows Record ID, Person ID, Action code `team.create`, Object ID, Before `null` and an After that holds the team's name; each equals the API's record | `live/l2-details.png` (the row with its fold open, IDs replaced by `[id]`) |
| L3 | the third criterion | In "What changed" pick `s12-n1a-<stamp>` by its label and press Filter; then in "Person" pick the admin by label; then delete the team on Teams, reload Change history and pick `s12-n1a-<stamp> (deleted)` | After the first pick only that team's rows are listed and the list shows its name; with the person picked too, still only rows by that person for that team; after the delete the choice reads "(deleted)" and lists the delete and the create; no box to type an ID into anywhere | `live/l3-filter.png` (the filter and the two rows) |
| L4 | the fourth criterion, for the live history | Open `/admin/audit?limit=200` | Every row's "What happened" is plain words: no row shows an action code in that cell, and no "What" cell is a bare ID. `results.json` lists which action codes (read from the folds) the live history held | `live/l4-history.png` (the table, IDs and emails masked) |

The fifth criterion has no live step (the state needs a record by the system or by an unknown user). If the live history happens to hold an automatic monthly-report record, L4 also reads its person as "Leorna (automatic)" and says so in `results.json`.
"Old code" record for the live page: the hunt's own picture of a main install, `~/Leorna/1k5ntztwv8w-hunt/walks/edge/shots/128-audit.png`; the verifier also runs every AC test on `819993e`.

**What is written and undone:** one team `s12-n1a-<stamp>`, created and deleted by the script (two permanent Change history rows stay: created, deleted; that is the page under test, and they are what L3's last step reads). No person is added, nothing is renamed, nothing in the cloud is touched. If the delete fails, the script says so and the agent deletes that one team by hand from Teams. Run it when no sibling story's live check is mid-run on Teams.

**Privacy:** the page shows the admin's email and, inside folds, IDs (the quick start's records carry the workspace's own ID as their target). The script masks emails and replaces IDs before every picture and refuses to save one where an address, email, ID, handle or token is still readable. Never the shared DEV server, Christian's or Yan's.

**Justin's part:** only the installer clicks of the one redeploy round. Nothing is tagged `(live)`.

## Overlap and merge order (for the combine step)

With `819993e` itself (already in this story's base, so no conflict; these must stay as they are):
- Batch 2's Teams wording: a member whose name can't be looked up reads "Name unavailable" (`teams_view.go:290`). This story uses the same two words on Change history and reuses `memberIdentities` (`teams_view.go:206-221`) without editing it.
- `1k5ntztyukc`'s inline errors (in main since #187): the audit page still answers a refused filter with the page, the sentence and the kept values; its three tests are adapted (see "Current behaviour").
- Batch 2 did not edit `internal/web/audit.go`, `internal/audit/` or `internal/store/postgres/audit.go`.

With the five siblings:

| Sibling | Its page | Shared with this story | What to expect |
|---|---|---|---|
| `1k5ntztyunh` admin home grouped | `/admin` | Nothing in `handler.go` is edited here. The home's link to this page ("Change history", `handler.go:890`) keeps its address. | Clean merge. If it renames the link, nothing here follows (no test of this story reads the home). |
| `1k5ntztyun5` approve the current client version | `/admin/client-versions` | Its one-click approve writes a change record. Its plan (read 2026-12-13) says it is the same record as today (`client_release.approve`, target `client-versions`), with no new action or target. | Clean merge; the record reads "Approved a client version · Client versions · Version *v*". **If its build does add or rename an action code**, that code shows as a code on Change history until it gets words: add a row to `auditWords`, to the words table in this plan (a planner amendment) and to `TestChangeHistoryWordsEveryRecordedAction`, and change the 47 in that test and in `TestAuditWordsCoverTheRecordedActions`. Check after the combine with `git diff 819993e...<combined head> -- internal/store/postgres internal/update \| grep -nE '^\+.*appendAudit\('`: expected output, none. |
| `1k5ntztyukt` Updates and the release feed | `/admin/updates` | This story adds one step to `internal/web/control_plane_update_browser_test.go:172` (`chromedp.Evaluate(openAuditFolds, nil),`). Its plan (read 2026-12-13) lists `internal/update/feed.go`, `service.go` and `internal/web/control_plane_update.go` as its files, not that test. | Clean merge expected. If its build does edit that statement, keep both. If it adds a `controlplane.*` action, same rule as above. |
| `1k5ntztyn19` database paths side by side | setup step 2 | Nothing (`setup.go` template only). | Clean merge. |
| `1k5ntztyn18` find Continue setup | `/admin`, `/admin/setup` | Nothing. | Clean merge. |
| All six | | `README.md` (this story: lines 378-380 only), `internal/web/README.md` (each adds a section; this one at the end), `internal/web/admin_ui_test.go` (this story: one word on line 105), `delivery/stories.json` (one append of six entries on the combined branch), new test files in package `web`. | READMEs: keep every section. A sibling test that makes its own fake of `audit.Repository` must add `ListAuditIndex`, or the package stops compiling with no text conflict: run `go vet ./internal/web` on the trial merge. Same for same-named helpers. This story's new names in package `web`: code `auditWord`, `auditWords`, `auditNoun`, `auditNouns`, `auditGroupOrder`, `auditTenantLabel`, `auditNames`, `auditPerson`, `auditField`, `auditRest`, `auditRelated`, `auditOption`, `auditGroup`; tests `historyFixture`, `newHistoryFixture`, `historyRow`, `historyRowTag`, `historyTags`, `historySpace`, `historyUUID`, `historyFolds`, `historyUnread`, `historyOptionTag`, `historySelectTag`, `historyGroupTag`, `historyActionCode`, `historyText`, `historyCell`, `historyRows`, `historyRowFor`, `historyOutsideFolds`, `historyOption`, `historyOptions`, `historyPick`, `historyLabels`, `historySelected`, `historySystem`, `wordsAudit`, `wordsPeople`, `getWordsAudit`, `inlinePicked`, `openAuditFolds`. |

After the combine, rerun this story's five AC tests by name, the three adapted tests (`TestAC7AuditActorNameShowsInlineError`, `TestAuditInvalidLimitShowsInlineError`, `TestAC8AdminFormWrongInputWithPostgres`) and `TestAuditIndexNamesActorsAndObjectsWithPostgres`.

**Suggested merge order:** this story needs no place in the order: none of its source files is touched by a sibling, by their plans. The two stories that share the admin home (`1k5ntztyunh`, `1k5ntztyn18`) and the two that share the setup page (`1k5ntztyn19`, `1k5ntztyn18`) set the order; put this one after `1k5ntztyun5` and `1k5ntztyukt`, so the check for new action codes above runs once on their final code. Merges, never rebases.

With Q2 B instead: the two browser journey tests are not edited, so the `1k5ntztyukt` meeting disappears.

## Choices and assumptions

- The API (`/v1/audit`) and the OpenAPI contract stay as they are: IDs and raw values, for people who script. Names are a page matter.
- Names come from the records' own snapshots (the newest one wins), not from today's tables: a deleted team keeps its name, and a renamed team shows its newest name on all its rows (each row's own stored values are in its fold).
- People's names come from the workspace's user list, as on Teams; when that lookup fails the page still opens and says "Name unavailable".
- The page still says "Latest 100 matching changes" and still has no paging; the back link still says "Admin workspace", as on every admin page.
- The "What changed" list is capped at the 200 most recently changed objects; older ones are reached by a link or by filtering on a person first.
- An action with no words shows its code: nothing is ever hidden from the history.
- The second table row per record keeps the table (other stories' tests and journeys look for `table` and `td.action`).
- No script is added to the page; the fold is the browser's own `<details>`, usable by keyboard.
- One feature commit and one docs commit on `feat/1k5ntztyn1a-change-history-filter`; the combine step merges the branch.

## Risks

- **A new read of tenant data.** The index must stay inside the admin's workspace and admin-only. Covered by the store test (another workspace asking for this one's team by ID gets nothing; a member is refused; no tenant context is refused), by AC3's test (another workspace's names are nowhere on the page) and by mutants M16-M18. Reviewers load `multi-tenant-auth-management`.
- **Cost of the index.** It groups the workspace's whole history on each page view. Measured on 100,000 records over 5,000 objects: about 20 ms + 87 ms on a busy machine (`planner/perf-100k.txt`). Fine for the pilot; a workspace with millions of records would want a small summary table (a follow-up, not now).
- **Words drift.** A later story that adds an action and forgets its words shows a code on the page. The fallback, the README rule and AC4's fixed count (47) make that visible, but nothing fails by itself when the store gains an action. Listed under "Other things found".
- **Same name twice.** Two objects with one name (a deleted team and a new one) are two choices; the deleted one says "(deleted)". Two live objects of different kinds with one name sit in different groups.
- **Adapted tests of earlier stories.** Three inline-error tests and two browser journeys change their reading of this page. The journeys run only with their evidence variables, so nothing in CI would notice a mistake there: Task 5 runs them once.
- **Evidence leaks.** The page shows emails; open folds show IDs. Every picture is masked and looked at before use.
- **Tests that silently skip.** All five AC tests need Postgres; read PASS, not SKIP.
- **Pinned by tests on purpose.** The exact words are in tests; a later wording change edits `TestChangeHistoryWordsEveryRecordedAction`.

## What the planner proved (scratch copy of `819993e`, nothing in the repo touched)

Files in `~/.hermes/plans/leorna/evidence/1k5ntztyn1a/planner/`:
- `audit_readable_postgres_test.go`: the AC test file for Task 1 (sha256 starts `583fe87611806cff`).
- `prototype.patch`: every source and test edit of Tasks 1-3 (13 files; sha256 starts `dffa8b905aa5bcd8`; checked: applied to a clean export of `819993e` it gives the tested tree exactly).
- `red-base-819993e.log`: the AC test file alone on a clean export of `819993e` with a real Postgres: the five AC tests each FAIL with their own assertion lines (no build failure, no skip; `EXIT=1`).
- `green-prototype.log`: with the patch: the five AC tests, the four supporting tests, the adapted tests, `TestTeamsAPIWithPostgres` and the store tests PASS (`WEB_EXIT=0`, `STORE_EXIT=0`).
- `mutants.py` and `mutants-prototype.log`: the 21 deliberate breaks and which test caught each: 21 of 21 on the second run. The first run left one alive (M14: the What changed list offering things of every kind), so the AC3 test got one more check; both runs are in the log.
- `web-db-prototype-summary.txt`: the whole `./internal/web` package with the planner's own throwaway Postgres: 440 tests pass, 0 fail, 17 skip (the ones that need ClickHouse, Chrome or a live address, the two browser journeys among them). The whole `./internal/store/postgres` package: 137 tests pass, 0 fail, 0 skip. Without a database the touched packages pass too; `go build ./...` is clean.
- `perf-100k.txt`: the index queries timed on a large made-up history.
- `preview-rows.png`, `preview-filter.png`: the prototype page in Chrome at 1280 px (made-up people; not evidence for the card).
- Checked in Chrome: with the folds closed the page's readable text holds no action code and no ID; the page is 1280 px wide at 1280.
- `go vet` and `gofmt -l` clean on the three packages.

Not run by the planner: `make check` (lint, audit, the other packages), the two recorded browser journeys, any live script, the docs.

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (Task 4; the index's workspace and admin guards; memory cap), `multi-tenant-auth-management` (the new tenant-scoped read), `ux-frontend-workbench` (wording, the lists and the fold), `playwright` (pictures and the live script).
Reviewers: `requesting-code-review`, `code-review-practice`, plus `multi-tenant-auth-management` and `security-best-practices` (tenant scope, admin-only, output escaping of names taken from stored JSON).
Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
None of these ends with a "Mandatory Validation and Agent Defect Loop". Not needed: `backend-data-migrations` and `api-contract-drift-guard` (no migration; the contract is untouched; both have that loop and are not loaded).

## Done bar

Every AC accepted on one reviewed head of the combined branch, each with its test and picture; `make check` green on the combined head (combine step); the combined PR's CI green; `delivery/stories.json` holds the `1k5ntztyn1a` entry with the PR number; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyn1a` passes (`delivery/README.md`); the live table run on the redeployed server by the verifier and the auditor; the closing comment drafted. The builder never pushes; nothing is posted until Justin says so.

## Other things found (not folded in)

1. **Nothing fails when a story adds a change action without words for this page.** The store's 47 action codes are plain strings spread over 20 files (`appendAudit` calls); a missing entry only shows as a code on the page. A registry of actions in `internal/audit` that both the store and the page use would make it a compile-time matter. Idea, low.
2. **"Latest 100 matching changes" is fixed text** even with `?limit=50` or `200`, and there is no way to page past the newest 200 (`internal/web/audit.go:130`). Idea, low.
3. **Change history still scrolls sideways on a phone**: 771 px wide at 420 px before, 638 px with this change (the Time cell never wraps). Already logged from batch 2's walks (`evidence/1k5ntztyuny/follow-ups.md` CT-2, `evidence/sprint12-batch2/follow-ups.md`). Low.
4. **The two recorded browser journeys are outside CI** (`integrations_browser_test.go`, `control_plane_update_browser_test.go` skip without their variables), so a change to a page they read breaks them unnoticed. Test gap, low.
5. **`/v1/audit` gives scripts IDs only**; a script that wants names has to look them up itself. Idea, low.
6. **Every admin page's back link says "Admin workspace"** while the home's bar now says "Admin console" (known from batch 2's plan). Naming, low.

## Skill lessons

- `implementation-planning`: when a story moves readable text of a page into a closed `<details>` fold, search the tests for readers of that page's visible text (`chromedp.Text`, `innerText`), above all browser journeys that only run with their evidence variables. Tests that search the HTML keep passing, and the scratch run of the touched package can't show the break because those journeys skip. Evidence: Chrome probe on the prototype (closed folds: `innerText` has no action code, `textContent` has it); `integrations_browser_test.go:248`, `control_plane_update_browser_test.go:171-180`; both are among the 17 skips in `planner/web-db-prototype-summary.txt`.
- `implementation-planning`: run the plan's own list of deliberate breaks on the prototype before handing off. Here it found a hole in an AC test the red and green runs could not show (the test checked each expected group of a list and never that no other group existed), fixed in the plan instead of a review round. Evidence: `planner/mutants-prototype.log` (first run M14 SURVIVED, second run 21 of 21).
