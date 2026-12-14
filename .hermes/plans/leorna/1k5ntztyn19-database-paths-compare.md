# Setup page: the two database paths side by side

Card: [Admins can compare the two database setup paths at a glance](https://app.clickup.com/t/1k5ntztyn19) (user story by Yan, Improvement Ideas, page `/admin/setup`, step "2. Database"; seen again in the Sprint 11 hunt as F-005, picture `walks/happy/shots/071-setup-manual.png` in the hunt repo). The card has two rough criteria, no comments, one picture (`database-paths.png`).
Repo: `leorna-control-plane` only. Pipeline: Full. One of six admin-console stories planned together, built on six branches, then combined into one branch and one PR (`feature-dispatch/references/batch-combine.md`).
Base: **`819993edb0fd99a955eea3676a1d5216d145d0ce`** (GitHub `main` `e47f61c` + the five batch-2 stories). **PR #190 (batch 2) merged while this plan was being written** (2026-12-14 03:05Z): GitHub `main` is now `ce71984` = `819993e` + two commits that change only `delivery/stories.json` (re-read at 22:15 on 2026-12-13 local time; `setup.go` and both READMEs are the same blobs on both). So everything proved on `819993e` holds on `ce71984`, and the builder may start from either; this plan names `819993e` as briefed. Branch `feat/1k5ntztyn19-database-paths-compare`, worktree `~/Leorna/1k5ntztyn19-database-paths-compare`.
Planned 2026-12-13. The planner built nothing in the repo, wrote nothing to ClickUp and contacted no server. It did prove the plan's tests on scratch copies of the base (see "What the planner proved").

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. How do the two paths sit on the page?**
- A ⭐ Side by side on a wide window, stacked on a phone
- B Always one under the other, in two equal boxes

A is what "compare at a glance" asks for; below 46rem (about 736 px) the boxes stack so nothing scrolls sideways. B is the same boxes without the two-column rule (one CSS line less; criterion 3's test would change to "stacked at both widths").

**Q2. The button words in the "create" path.** The box is headed "Create a new database"; its buttons today say "Provision database" and "Retry provisioning".
- A ⭐ Keep "Provision database" / "Retry provisioning"
- B Change them to "Create database" / "Try again"

A keeps the word the Cloud providers pages and the "being provisioned" and "provisioning attempt failed" lines use, and needs no edit to existing tests. B reads plainer next to the heading; it changes two strings and two existing test pins (`internal/web/setup_test.go:397`, `:407`) and still leaves "provision" in three other lines of the step ("being provisioned", "The last provisioning attempt failed", "Provisioning could not start").

**Q3. Say that the new database costs money?**
- A ⭐ Yes: "Scaleway bills you for it."
- B No cost line

It is the practical difference between the paths (the repo's own README calls it "a second billable database", `internal/web/README.md:233`). With B the line ends after "in your Scaleway account."

**Q4. The two paths cannot be shown on your Sprint 12 server** (the installer finished the database step there, so step 2 reads "Using the control-plane database for your AI context." and offers no choice; undoing that would mean wiping the server).
- A ⭐ Real browser on a local copy; live: step 2 unchanged
- B Also a second server started without the installer

With A two agents (verifier, then blind auditor) each open a local copy of the combined build in a real browser for the two paths, and on the Sprint 12 server only confirm the finished step still reads right. B means a second cloud install for one layout check; not recommended. No criterion is `(live)`.

## Playback

On a server that was not made by the installer, step 2 of setup offers two ways to get a database, but they don't look like two choices: creating one on Scaleway is a plain sentence and two links (or a bare form with four fields), while connecting your own is a bold heading "Or connect an existing database" with a form. Nothing says which one makes something new, and neither says what you need before you start.

After this story, step 2 (while no database is ready or being made) shows:
1. one line: "Leorna needs a database for your AI context. There are two ways to set one up. Choose one:";
2. two boxes of the same kind, side by side: **Create a new database** and **Connect an existing database** (no "Or");
3. in each box, a first line saying what it does (creates a new database in your Scaleway account, billed by Scaleway / uses a PostgreSQL database you already run, nothing new is created), then a "You need:" line (Scaleway connected to this server, with its current status / a database Leorna can reach over TLS and its four details), then that path's own form or next step.

Layout and wording only. Both forms keep their addresses, fields and buttons; no route, handler, stored data, contract, migration or sign-in code changes. Steps that are finished or running look as they do today.

## Acceptance criteria

The card's two rough criteria are kept in its own words (marked card); what each means on the page is in its Verify line. One more is the planner's (marked proposed). No criterion is `(live)`: an agent can run every check.

- AC1 (card): Both choices are visible as database setup paths, with each path's prerequisite stated. — test `TestDatabasePathsAC1BothPathsShownWithPrerequisite`
  Verify: unit test, no database (renders the setup page's own template for each state of step 2 that `onboarding.Evaluate` can produce). Expected, in the three states where nothing is started (Scaleway not connected; connected; last attempt failed): the lead line, then exactly two boxes in the order create, existing, each labelled by its own heading and each with exactly one "You need:" line: create says "You need: Scaleway connected to this server. Status: not connected yet." or "… Status: connected."; existing says "You need: a database Leorna can reach over TLS, and its endpoint, database name, username and password." Without Scaleway the create box links to "How to connect Scaleway" and "Check again" and shows no form; with Scaleway it shows its form (region, engine, size, name) and no connect link; the existing box always keeps its form (endpoint, database, username, password). After a failed attempt the "last provisioning attempt failed" alert sits inside the create box. After a failed connection test both boxes stay and the typed endpoint, database and username are filled back in, never the password. While a database is being created or is ready, no box and no form is shown. On the base it fails: `database step shows path boxes [], want [new existing]`. The same checks run on the real signed-in page in `TestDatabasePathsOnTheRealPageWithPostgres`. Picture, real browser on a local copy of the head: `ac1-both-paths-prerequisites.png` (step 2, Scaleway not connected), plus `ac1-connected.png` (the same step with Scaleway connected, written by the Chrome test). Local browser check B1. Live server: L1 (finished step only).
- AC2 (card): A newcomer can tell which choice creates a new resource and which reuses an existing PostgreSQL database. — test `TestDatabasePathsAC2SaysWhichCreatesAndWhichReuses`
  Verify: unit test, no database, the same three states. Expected: the create box is headed "Create a new database" and its first line reads "Leorna creates a new database for you in your Scaleway account. Scaleway bills you for it."; the existing box is headed "Connect an existing database" and its first line reads "Leorna uses a PostgreSQL database you already run. Nothing new is created."; both headings are `<h3>` under the step's `<h2>`; the words "Or connect" are gone from the step. On the base it fails with the same line as criterion 1 (no boxes to read). Picture, real browser on a local copy: `ac2-creates-or-reuses.png` (the two boxes: headings and first lines). Local browser check B1.
- AC3 (proposed): The two paths are shown as equals: in a desktop-wide window (1280 px) the two boxes sit side by side with the same top, width, height, box style and heading style, and every field fills its box; in a phone-wide window (420 px) they sit one under the other with the same width; at both widths the page does not scroll sideways and no field sticks out of its box. — test `TestDatabasePathsAC3PathsSitSideBySideAsPeersInChrome`
  Verify: browser test (headless Chrome, `LEORNA_TEST_CHROME_BIN`; the page is served with the admin console's own Content-Security-Policy, so the styles count only if the real page would apply them). For each of the three states it measures both boxes at 1280 px and at 420 px. Measured on the planner's prototype: 1280 px: each box 463 × 573 px, at x = 169 and x = 648, same top; 420 px: both 306 px wide, existing below create; no sideways scroll. On the base it fails: `the page has no two path boxes (#db-path-new, #db-path-existing)`. **This test skips without Chrome**: every role sets `LEORNA_TEST_CHROME_BIN` and reads `--- PASS`, never "ok" alone. Pictures, real browser on a local copy: `ac3-side-by-side-1280.png` and `ac3-stacked-420.png` (whole setup page at each width). Local browser checks B1 and B2. Live server: L1 (no sideways scroll on the finished page at both widths).

## Current behaviour (file:line on `819993e`; still there, re-checked)

The batch-2 work changed `internal/web/setup.go` only for the base pack's name and lines (`:80-98`, `:434`, `:466`, `:472-473`, `:518-528`); step 2 is the same as on `main`, and the hunt's picture of it (taken on `cde98ce`) still matches.

- `setup.go:492-516` is step 2. It has five states (`databaseStatus`, `internal/onboarding/state.go:79-95`): done, in progress, needs-connect (no Scaleway credential stored), failed, todo.
- Needs-connect (`:500-503`): a plain paragraph "Connect Scaleway first to provision a new database: run the Leorna launcher to link your Scaleway account, then check again.", then two links, then `{{template "existing-database" .}}`.
- Todo and failed (`:504-514`): the create form with no heading and no explanation at all (four fields "Region", "Engine", "Node type", "Name" and the button "Provision database"), then the same template.
- `setup.go:536-547`, the `existing-database` part: a form whose first child is `<h3>Or connect an existing database</h3>`, the only heading inside step 2, followed by its explanation in small grey text.
- So one path has a heading, its own explanation and a form; the other has no heading, and is either a sentence (not connected) or an unexplained form (connected). Neither says what it needs first; "Or" makes the second read as a fallback. Fields and buttons are not aligned: the inputs are inline, so "Test and connect" sits beside the password field (visible in the hunt picture).
- Nothing in the handlers is involved: `setupDatabase` (`:189`) and `setupExistingDatabase` (`:224`) keep working as they do.
- On an installed server (auto-setup, `setup.go:129-132`) step 2 is always done, so the choice never shows there. That is why Yan and the hunt both saw this on a local server only.

### Is the new text true? (code read on `819993e`)

- "Leorna needs a database for your AI context": the step's own finished line says "Using the control-plane database for your AI context." (`setup.go:496`).
- "Leorna creates a new database for you in your Scaleway account": `POST /admin/setup/database` → `runDatabaseProvision` → `Provision(…, "scaleway", spec)` (`setup.go:204`, `:300-314`). It does not say "PostgreSQL" because the form's Engine field is free text (default `postgres`; the Scaleway provider also lists MongoDB and ClickHouse, `internal/cloud/scaleway/scaleway.go:62`).
- "Scaleway bills you for it": a managed database instance is a paid Scaleway resource; the repo's README says a retry "could create a second billable database" (`internal/web/README.md:233`). Q3 lets Justin drop the line.
- "You need: Scaleway connected to this server. Status: …": needs-connect is exactly "no Scaleway credential stored" (`state.go:88-89`, `setup.go:112-117`); todo and failed are reached only with one. The Cloud providers page reads the same stored credential (`cloud.go:20-32`), so the two pages can't disagree.
- "Leorna uses a PostgreSQL database you already run. Nothing new is created.": `ConnectExisting` tests the connection and stores the encrypted DSN and a ready connection; PostgreSQL only (`internal/web/README.md:300-322`).
- "a database Leorna can reach over TLS, and its endpoint, database name, username and password": the four fields of the form; TLS is required (`cloud.ErrDatabaseTLS`, `setup.go:75`), and unreachable or refused addresses are turned down (`:72-73`).
- "Leorna tests the connection before saving anything, and stores the password encrypted.": today's sentence (`setup.go:539`), kept under the form without "Use a PostgreSQL database you already run" (now the box's first line) and without the second "over TLS".

## The change

One source file, `internal/web/setup.go`, three edits. They are byte-exact in `~/.hermes/plans/leorna/evidence/1k5ntztyn19/planner/apply-fix.py`, which applies them by anchor and writes nothing if an anchor is missing or doubled; the resulting diff is `planner/setup.go.diff`.

1. **Styles** (after `:450`, `form button { margin-top: 1rem; }`), six lines:
   ```
   .db-paths { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin-top: 1rem; }
   .db-path { padding: 1.25rem; background: #0b1726; border: 1px solid #2b4058; border-radius: .75rem; }
   .db-path h3 { margin: 0 0 .5rem; font-size: 1.1rem; }
   .db-path p { margin: .5rem 0; }
   .db-path input { display: block; width: 100%; box-sizing: border-box; }
   @media (max-width: 46rem) { .db-paths { grid-template-columns: 1fr; } }
   ```
   Colours and radii are the page's own (`#2b4058` border as `.step`, one step darker background than the step). They sit in the page's nonce'd `<style>` block, so the Content-Security-Policy is untouched.
2. **Step 2** (`:500-515`): the `needs-connect` branch and the final `else` branch become one `else` branch:
   ```
   <p id="db-paths-lead">Leorna needs a database for your AI context. There are two ways to set one up. Choose one:</p>
   <div class="db-paths">
     <div class="db-path" id="db-path-new" role="group" aria-labelledby="db-path-new-title">
       <h3 id="db-path-new-title">Create a new database</h3>
       <p class="db-path-what">Leorna creates a new database for you in your Scaleway account. Scaleway bills you for it.</p>
       {{if eq .Progress.Database "needs-connect"}}
       <p class="db-path-needs"><strong>You need:</strong> Scaleway connected to this server. Status: not connected yet.</p>
       <p>Connect Scaleway first, then check again.</p>
       <p><a href="/admin/cloud/scaleway/connect">How to connect Scaleway</a> · <a href="/admin/setup">Check again</a></p>
       {{else}}
       <p class="db-path-needs"><strong>You need:</strong> Scaleway connected to this server. Status: connected.</p>
       {{if eq .Progress.Database "failed"}}<p class="error" role="alert">The last provisioning attempt failed. Check the settings and try again.</p>{{end}}
       <form method="post" action="/admin/setup/database"> … the same hidden token, four fields and button as today … </form>
       {{end}}
     </div>
     {{template "existing-database" .}}
   </div>
   ```
3. **The `existing-database` part** (`:536-547`) becomes the second box: `<div class="db-path" id="db-path-existing" role="group" aria-labelledby="db-path-existing-title">`, heading `Connect an existing database`, first line `Leorna uses a PostgreSQL database you already run. Nothing new is created.`, the needs line `You need: a database Leorna can reach over TLS, and its endpoint, database name, username and password.`, then today's form unchanged (same address, token, four fields, refill, button "Test and connect") with `Leorna tests the connection before saving anything, and stores the password encrypted.` as a small line under the button.

The boxes are `<div role="group">`, **not `<section>`**: the existing tests cut a step at its first `</section>` (`setupStepSection`, `internal/web/setup_test.go:138`), so a nested section would hide the rest of the step from the more than 30 existing `assertStep` checks.

What step 2 reads after the change (Scaleway not connected):

```
2. Database
Leorna needs a database for your AI context. There are two ways to set one up. Choose one:

[ Create a new database ]                         [ Connect an existing database ]
Leorna creates a new database for you in your     Leorna uses a PostgreSQL database you already run.
Scaleway account. Scaleway bills you for it.      Nothing new is created.
You need: Scaleway connected to this server.      You need: a database Leorna can reach over TLS, and its
Status: not connected yet.                        endpoint, database name, username and password.
Connect Scaleway first, then check again.         Endpoint (host or host:port) / Database / Username / Password
How to connect Scaleway · Check again             [Test and connect]
                                                  Leorna tests the connection before saving anything, and
                                                  stores the password encrypted.
```

With Scaleway connected the left box shows "Status: connected." and the Region / Engine / Node type / Name form with "Provision database". Planner previews of all three states at both widths: `planner/preview/database-step-<state>-<width>px.png`.

Not changed, on purpose: every Go function and type in `setup.go`, the routes, both forms' addresses, field names, labels and buttons (Q2 A), the finished and in-progress lines of step 2, the red notice at the top of the step after a failed submit, steps 1 and 3, the ready panel, the quick start, the page header and progress line, `handler.go`, `admin_ui.go`, the connect page (`cloud_connect_form.go`), `internal/onboarding`, contracts, migrations, `.github/`. The words "run the Leorna launcher to link your Scaleway account" leave the setup page: the linked "How to connect Scaleway" page now explains both the installer and the self-run case (batch 2, card 1k5ntztyukv), and one place is enough.

## What the planner proved (scratch copies of `819993e`, Go 1.27.5; files in `~/.hermes/plans/leorna/evidence/1k5ntztyn19/planner/`, sealed by `SHA256SUMS`)

Run by `planner/prove.sh <base tree> <tree with the fix> <log folder>` and `planner/mutants.py <tree with the fix> <log folder>`:

- `red-base-819993e.log`: base + the new test file only → the package compiles (the file uses only names that exist on the base) and the three AC tests fail on their own assertion lines; the Postgres test skips (no database given).
- `green-prototype.log`: base + `apply-fix.py` + the test file → the three AC tests pass, Chrome included; it also wrote the six preview pictures.
- `setup-family-proto-postgres.log`: on the prototype, with the planner's own throwaway PostgreSQL 18.6: `TestSetup…`, `TestConnectExisting…`, `TestDatabasePaths…`, `TestAutoSetup…`, `TestQuickStart…`, `TestOpeningSetup…`, `TestBasePackName…` → 30 pass, 0 fail, 0 skip. That includes `TestDatabasePathsOnTheRealPageWithPostgres` and every existing pin of step 2's words, **so no existing test needs an edit**.
- `mutants/mutants.log` (one log per break beside it; `mutants-run.out`): 23 deliberate breaks of the fix (each of the three edits left out; lead line, each needs line, each heading and first line, heading level, the form shown without Scaleway, the failed alert, paths shown while a database is being made, the phone rule, unequal columns, one box styled differently, field widths, a form posting to the other address, a dropped field, the boxes swapped): 23 of 23 turn a named AC test red, 0 survive; green again after restore.
- `web-package-proto-postgres.txt`: the whole `internal/web` package on the prototype with PostgreSQL and Chrome, all 452 top-level tests: 438 pass, 13 skip (they need ClickHouse, a live server or their own evidence switches), 1 fail. The one failure is `TestTimeDisplayChoiceIsUsedOnAdminPagesInChrome`, an existing test that never opens the setup page and fails only while deleting Chrome's profile folder; alone, it failed 4 of 9 runs on the untouched base and 1 of 3 on the prototype, so it is a flake of the base (see "Other things found"). `golangci-lint` on `internal/web`: 0 issues; `go vet`: clean.
- **Not run by the planner:** `make check`, anything outside `internal/web`, a real local server (the pictures in `preview/` come from the Chrome test, which serves the page's own template), and nothing on any live server.

## Tasks (in order; test first)

Host notes for the builder (WSL desktop): Go 1.27.5 is in `~/.local/leorna-toolchain/go1.27.5/bin`; Chrome for Testing is `~/.cache/chrome-for-testing/chrome-linux64/chrome` and needs `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` (without it: "libnspr4.so: cannot open shared object file"), a short `TMPDIR` (for example `~/.cache/n19b/t`) and `env -u DISPLAY -u WAYLAND_DISPLAY`. The builder starts its own throwaway Postgres container (never another agent's; the planner's `b3-n19-p-pg` is removed) with a database named `*_test`, and sets `LEORNA_TEST_DATABASE_URL` for every Postgres run. A command that dies with SIGTERM, 137 or 143 may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.

1. **Worktree and RED.** `git -C ~/Leorna/leorna-control-plane worktree add -b feat/1k5ntztyn19-database-paths-compare ~/Leorna/1k5ntztyn19-database-paths-compare 819993edb0fd99a955eea3676a1d5216d145d0ce` (the main checkout stays as it is; never write in `~/Leorna/sprint12-batch2`). Copy `planner/setup_database_paths_test.go` to `internal/web/`. Run `go test ./internal/web -run '^TestDatabasePaths' -count=1 -v` with Chrome and the database URL set: expect the three AC tests and `TestDatabasePathsOnTheRealPageWithPostgres` to fail on their own assertions (not a build failure, not a skip). Save as `builder/ac1-3-red.log`.
2. **The fix.** `python3 planner/apply-fix.py <worktree>` (or the same three edits by hand), `gofmt -l internal/web` clean. Run the same command: all four pass, none skipped; save as `builder/ac1-3-green.log`.
3. **The step's whole family, with Postgres.** `go test ./internal/web -run 'TestSetup|TestConnectExisting|TestDatabasePaths|TestAutoSetup|TestQuickStart|TestOpeningSetup|TestBasePackName' -count=1 -v`: read PASS (not SKIP) for each; the planner saw 30 of 30. No existing test should need an edit; if one does, stop and say which line and why before changing it.
4. **Prove the tests can fail.** `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 python3 planner/mutants.py <worktree> <evidence>/builder/mutants` (Chrome set, no database needed; it restores `setup.go` itself; check `git status` is clean after). Expect "23 mutants, 0 survived". Save its output as `builder/mutants-run.out`.
5. **Commit A:** `feat(1k5ntztyn19): setup shows the two database paths side by side with what each needs`, with exactly `internal/web/setup.go` and `internal/web/setup_database_paths_test.go`.
6. **Pictures** (one per criterion at least; no banner, label or note on any image; no URL bar, domain, tenant ID, token or email; each one looked at before it is used):
   - A real local server of the head **without auto-setup and without any Scaleway credential**: build `./cmd/control-plane`, then start it the way the hunt's `driver/local/up.sh` starts its instance "M" (`~/Leorna/1k5ntztwv8w-hunt/driver/local/up.sh`, read only: copy it; `LEORNA_DEV_MODE=true`, `LEORNA_AUTO_SETUP` unset, `LEORNA_PUBLIC_BASE_URL=https://pending.leorna.invalid` so the "Connect Leorna clients" card is hidden, own `_test` database, 127.0.0.1 only). Give the server a bare `PATH` without `tofu`. Never store a Scaleway credential on it and never set `LEORNA_AUTO_SETUP` (memory note: a stored credential plus auto-setup starts real provisioning).
   - Capture with Playwright as in `~/.hermes/plans/leorna/evidence/1k5ntztyukn/builder/capture.cjs.txt` (sign in through `/dev/login`, then `/admin/setup`): `ac1-both-paths-prerequisites.png` (element `#step-database`, 1280 px wide), `ac2-creates-or-reuses.png` (element `.db-paths`, 1280 px), `ac3-side-by-side-1280.png` and `ac3-stacked-420.png` (whole page at 1280 px and at 420 px).
   - `ac1-connected.png`: run the Chrome test with `LEORNA_DATABASE_PATHS_EVIDENCE_DIR=<evidence>/builder/states` and copy `database-step-todo-1280px.png` (the only safe way to show "Status: connected." and the create form; say in the handback that this one is the page's own template drawn by the test, not a server).
   - `before-base.png` for the hand-over: step 2 of a local server built from `819993e`, same recipe (or the hunt's `071-setup-manual.png` if a second build is too slow; say which).
   - Rehearse B1 to B3 below on that local server and note the result; stop the server and remove the container (`docker rm -f -v`).
7. **Docs and records (Commit B, `docs(1k5ntztyn19): …`), last:**
   - `internal/web/README.md`: the `/admin/setup` row (`:207`): add that an unstarted database step shows the two paths as two equal boxes; `:215-216` ("the wizard checks for the stored credential and explains how to connect" → it shows the credential's status in the create box and links to the connect page); `:302` (`"Or connect an existing database"` → the box "Connect an existing database", beside "Create a new database"); and a short paragraph "Database step: two paths" as the last paragraph of "Setup wizard", right before the heading `## Connect an existing database` (`:300`; `1k5ntztyn18` edits `:235-243` of the same section, so stay clear of those lines): the lead line, the two boxes and their ids (`db-path-new`, `db-path-existing`), the "You need" lines, that boxes are `div role="group"` because the tests cut a step at `</section>`, and the test names.
   - `README.md:401-402`: "provision (or reuse) a Scaleway database" → "create a new Scaleway database or connect a PostgreSQL database you already run". Edit only those words (a sibling may edit the "Continue setup" words on `:400`).
   - `internal/onboarding/README.md`: no change (states are untouched). `GLOSSARY.md`: no new term.
   - **Not** `delivery/stories.json`: the six branches would all append there and collide. The combine/finisher adds the six entries once the PR number exists; this story's entry is `"1k5ntztyn19": {"name": "Admins can compare the two database setup paths at a glance", "prs": {"LeornaAI/leorna-control-plane": [<PR>]}}`.
   - Shared notes: the builder lists its status line in the handback; it edits no skill or memory file.
8. **Builder's own checks, then stop at `ready-for-review`.** `gofmt -l` and `go vet ./internal/web/` clean; the `internal/web` package with its own Postgres (`go test ./internal/web -count=1 -timeout 30m`, compare failures by name with `planner/web-package-proto-postgres.txt`; with Chrome set, `TestTimeDisplayChoiceIsUsedOnAdminPagesInChrome` can fail in its cleanup on the base too: rerun it alone before reading it as a failure); the three AC tests by exact name once more on the committed head into `builder/ac<n>-<head7>.log`. **No full `make check`, no live check, no push** (batch rule: the combine step runs the full gates once). Handback: head SHA, `git diff --stat 819993e...HEAD`, the RED/GREEN/mutant logs, the pictures, B1 to B3 results, anything deferred.

## Touched files

Source: `internal/web/setup.go` (template and styles only).
Tests: `internal/web/setup_database_paths_test.go` (new). No existing test file changes.
Docs: `internal/web/README.md`, `README.md`. Record (combine step): `delivery/stories.json`.
Not touched: `internal/web/handler.go`, `admin_ui.go`, `packs.go` (shared `packStyles`), `quick_start.go`, `cloud_connect_form.go`, `internal/onboarding`, migrations, `contracts/`, `.github/`, the installer, the client repo, `deploy/local/`.

## Pipeline and timing (Justin's rule)

- Now, after "go": the builder only. It builds test-first (the tests are part of the build) and stops at `ready-for-review`.
- **No review, verifier, auditor or live check runs for this story until the previous batch's PR (#190, batch 2) has merged and the six stories are combined into one branch.** #190 merged on 2026-12-14 03:05Z, so what is left of that wait is the combine: all six built, then merged onto `main` by the combine step. Then, on the combined head: the full gates once (combine step), this story's review → fix until clean, verifier, blind auditor, `ac-check.sh`, one redeploy of the combined candidate with route (a), the live checks and the click-through, one PR.
- On the combined head the verifier and the auditor each run the three AC tests by exact name on the head and on the base (`-run '^<name>$'`, Chrome set, so AC3 can't pass by skipping; on the base they copy only `setup_database_paths_test.go` from the head), run `TestDatabasePathsOnTheRealPageWithPostgres` with their own Postgres, take their own pictures, and do B1 to B3 and L1.
- Evidence folder: `~/.hermes/plans/leorna/evidence/1k5ntztyn19/` (`planner/` exists; `builder/`, `verifier/`, `auditor/`, `live/` as each role writes).

## Browser checks on a local copy (agents: builder rehearses; verifier, then blind auditor; no cloud, no shared server)

A local server of the head under test, started as in Task 6 (dev mode, no auto-setup, no Scaleway credential, 127.0.0.1, own throwaway database, placeholder public URL). This is where the two paths can be seen in a real browser.

| # | For | Steps | Expected | Picture |
|---|---|---|---|---|
| B1 | criteria 1, 2, 3 | Sign in with the dev sign-in → admin home → "Continue setup" → read step 2 at 1280 px | Lead line; two boxes side by side, same size: "Create a new database" (creates a new database in your Scaleway account, billed by Scaleway; You need: Scaleway connected to this server. Status: not connected yet.; links "How to connect Scaleway" and "Check again"; no form) and "Connect an existing database" (uses a PostgreSQL database you already run, nothing new is created; You need: …; form with four fields and "Test and connect") | `ac1-both-paths-prerequisites.png`, `ac2-creates-or-reuses.png`, `ac3-side-by-side-1280.png` |
| B2 | criterion 3 | Same page at 420 px wide | The two boxes one under the other, create first; the page does not scroll sideways; every field inside its box | `ac3-stacked-420.png` |
| B3 | criterion 1 (each path keeps its own next step) | (a) Press "How to connect Scaleway", read, go back. (b) In the existing box type endpoint `127.0.0.1`, database `x`, username `x`, password `x`, press "Test and connect" | (a) The "Connect Scaleway" page opens and Back returns to setup. (b) Step 2 shows the red line "That endpoint points to an address Leorna can't use, such as localhost. Enter the database's own address."; both boxes are still there; endpoint, database and username are filled back in, the password is empty; step 2 is still not done | `b3-existing-refused.png` (step 2 only) |

Nothing is stored by B3 (the address is refused before any connection). At the end: stop the server, `docker rm -f -v` the container.

## Live checks (run by agents: verifier, then blind auditor; the planner contacted no server)

**When:** after the six are combined, the combined head is reviewed clean, and it is redeployed on Justin's Sprint 12 server with route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` (one round of Justin's installer clicks for all six). The checker first proves this story's reviewed head is an ancestor of the deployed commit (`git merge-base --is-ancestor`), reads the address only from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) and never prints it.

**Deployer's before/after probe for this story** (signed in): the setup page's style block contains `.db-paths {` after the redeploy and not before it. (The visible page does not change on this server; see Q4.)

| # | For | Steps on the Sprint 12 server | Expected | Picture |
|---|---|---|---|---|
| L1 | criteria 1, 2, 3 (nothing broke where the step is finished) | Sign in with the demo sign-in → admin home → "Review setup" → read step 2 at 1280 px and at 420 px | Step 2 reads "Using the control-plane database for your AI context." (or "Using database …"), with no box, no form and no "Create a new database" or "Connect an existing database" heading; steps 1 and 3 and the ready panel read as before; the page does not scroll sideways at either width | `live/l1-setup-database-finished.png` (step 2 only) |

- The two paths themselves are **not** checked live: this server's database step is finished, and reopening it would mean wiping its data. B1 to B3 cover them in a real browser.
- **Click-through agent** (batch step 7): on the live site it walks admin home → setup → back to admin and reports step 2 as in L1; on its local copy it repeats B1 to B3 like a user would (tab through both boxes with the keyboard: create box first, then the existing box's four fields and button).
- **Pictures:** crop to step 2. The "Connect Leorna clients" card at the top of the live setup page shows the server's domain and must not be in any picture; no URL bar, tenant ID, `tenant-…` handle, token or email either.
- **What stays, what to undo:** L1 reads only; nothing is created, changed or deleted. Never the shared DEV server, Christian's or Yan's. Agents delete nothing in the cloud.

## Overlap with the five sibling stories and with `819993e`

This story changes no Go symbol and touches neither `internal/web/handler.go`, `admin_ui.go` nor the shared `packStyles`.

- **`1k5ntztyn18` (find Continue setup; `/admin` and `/admin/setup`):** its plan (read after it was written) does **not** edit `internal/web/setup.go`: it changes the home's setup box and links to `/admin/setup#step-database` and `#step-pack`. It relies on this page keeping `id="step-database"` under `<h2>2. Database</h2>`, `id="step-pack"`, and the words "existing database" in step 2 while no database is ready: all kept here ("Connect an existing database"). Its home text ("Next: 2. Database. Connect Scaleway to create a new database, or connect an existing database.") uses the same words as this story's two headings. It edits `internal/web/setup_test.go:257` (one `href`); this story edits no existing test. Should either plan change before the build, this is the **boundary:** this story owns the inside of step 2 from `setup.go:500` to `:515` (the unstarted branches), the `existing-database` part at `:536-547`, and six new style lines placed right after `:450`. It does not touch the page header, the "N of 3 steps done" line (`:460`), the `<section class="step …">` elements themselves or their `<h2>` lines, steps 1 and 3, the ready panel, or the admin home banner (`handler.go:881-883`). If that story marks the next step, it should do so on the step's `<section>`/`<h2>` or with its own element above the list, and put any new style lines next to `.step-done`/`.step-failed` (`:445-446`), not after `:450`: two stories inserting after the same line give a text conflict, resolved by keeping both. Kept for it: the ids `step-login`, `step-database`, `step-pack` (a link to `/admin/setup#step-database` keeps working) and the heading "2. Database". If it names the step's action in words, "set up a database" fits both paths.
- **A rule for every story that edits the setup page:** never nest a `<section>` inside a step (the tests cut a step at its first `</section>`), and add no line with the words "starter pack" or "version" in steps 1 to 2 or the page header (batch 2's page-wide checks `TestSetupPackNamesAC1…` and `…AC2…` would go red).
- **`1k5ntztyunh` (admin home grouped):** `handler.go` admin home only. No shared line.
- **`1k5ntztyun5` (client versions), `1k5ntztyukt` (Updates feed), `1k5ntztyn1a` (change history):** their own pages (`client_versions.go`, `control_plane_update.go`, `audit.go`). Nothing in common with this story's source or test.
- **All six:** `README.md` and `internal/web/README.md`. This story: `README.md:401-402` (two lines; `1k5ntztyn18` may edit `:400`, the line above, so expect an adjacent-line conflict there and keep both), `internal/web/README.md:207`, `:215-216`, `:302` and one new paragraph at the end of "Setup wizard" (before `:300`); `1k5ntztyn18` rewrites `:235-237` and adds a clause at `:243` there, so the two don't share a line. `delivery/stories.json` is left to the combine/finisher step (Task 7).
- **`819993e`'s own work:** this story's "How to connect Scaleway" link opens the connect page batch 2 rewrote (`cloud_connect_form.go`), unchanged here; its setup-page edits (`setup.go:80-98`, `:434`, `:466`, `:472-473`, `:518-528`) are at least two lines away from this story's hunks (`:516` vs `:518`). Batch 2 is merged now (`ce71984`), with `setup.go` unchanged from `819993e`, so the branch merges onto `main` without touching that work.
- **Live:** L1 reads only and needs no order against the siblings' live checks.
- **Suggested merge order for the combine:** any order works for this story's source and test (no sibling edits `setup.go` or adds to this story's test file). Its one text meeting is `README.md:400-402` with `1k5ntztyn18`, so merge the two back to back in either order and keep both sentences. The sibling plans suggest `1k5ntztyunh` and `1k5ntztyn18` together first; this story can follow them. Right after the combine: `go test ./internal/web -run '^TestDatabasePaths' -count=1 -v` with Chrome set; the two unit tests need no database and take seconds.

## Choices and assumptions

- Headings "Create a new database" and "Connect an existing database": the card's own words for the two choices ("creating a database and connecting an existing database").
- The step's "You need" line states the prerequisite and, for Scaleway, whether it is met right now; that is the part a newcomer can't see today.
- Equal heights: the two boxes stretch to the taller one, so when Scaleway is not connected the create box has empty space under its two links. Chosen over ragged boxes because equal boxes are what reads as "peers".
- The failed-attempt alert moves from the top of the step into the create box (it is about that path). The red notice after a failed submit stays at the top of the step for both paths, as today: telling the two apart would need a new field on the page data, and each message already names its subject. Listed under "Other things found".
- The create form's four fields keep their names, defaults and labels; nothing explains "Node type" or "Engine" (see "Other things found").
- Boxes are `div role="group"` labelled by their heading, so a screen reader announces each path by name; tab order is create, then existing (page order).
- The Chrome test writes pictures only when `LEORNA_DATABASE_PATHS_EVIDENCE_DIR` is set, so every role writes to its own folder.
- `mutation-testing-discipline` is not loaded (no permission, identity or data guard changes); Task 4's 23 breaks are the "tests can fail" proof and run under the memory cap.

## Risks

- **A browser test that skips silently:** CI sets no `LEORNA_TEST_CHROME_BIN` (same as the repo's other Chrome tests), so criterion 3's test never runs in CI. Builder, verifier and auditor run it with Chrome and read `--- PASS`.
- **Postgres tests that skip silently:** the three AC tests need no database; `TestDatabasePathsOnTheRealPageWithPostgres` does. Read PASS with `-v`.
- **Brittle on purpose:** the unit tests read the boxes by their exact markup (`class`, `id`, `role`, `aria-labelledby` in that order) and compare the four lines whole. A later wording change must change the test's constants too.
- **"Connected" can't be shown from a real local server safely:** it needs a stored Scaleway credential, and pressing the button there could start real provisioning. That state is proven by the unit test, by the Postgres test with the mocked cloud, and drawn by the Chrome test.
- **Not visible on Justin's server** (Q4): the live check is a "nothing broke" read.
- **Sibling edits next to this story's lines:** only in `README.md:400-402` (`1k5ntztyn18`); see Overlap.
- **A busy machine:** with six planners running, the whole `internal/web` package took longer than `go test`'s default 10 minutes and stopped with "panic: test timed out" after 278 of 452 tests; that is not a test failure. Builders running at the same time pass `-timeout 30m` for a whole-package run. `make test` passes no timeout, so the combine step should run its full gates when the six builders are done, not beside them.
- **Evidence leaks:** local pages under the placeholder URL show no domain; live pictures are cropped to step 2.

## Skills

- Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `ux-frontend-workbench` (layout, states and wording), `frontend-testing-workflow` (the Chrome test), `playwright` (pictures). Reads `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.
- Reviewers: `requesting-code-review`, `code-review-practice`. Fixers: `receiving-code-review`. Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
- None of the skills the build loads has a "Mandatory Validation and Agent Defect Loop". Not needed: `security-best-practices`, `multi-tenant-auth-management` (no auth, tenant, CSRF or data path changes; the tests pin both forms' addresses and fields), `backend-data-migrations` (no migration; has the loop, not loaded), `api-contract-drift-guard` (contract untouched; has the loop, not loaded), `frontend-accessibility-audit` and `frontend-visual-regression-gate` (both have the loop; not loaded: no new control, and the layout is pinned by measurements, not by image diffs), `mutation-testing-discipline`.

## Done bar

Every criterion accepted on one reviewed combined head, each with its test and picture; `make check` green on the combined head (combine step); CI green on the combined PR; `delivery/stories.json` holds the entry for `1k5ntztyn19` with the PR number, and after the merge and main's CI `python3 scripts/check-story-shippable.py 1k5ntztyn19` passes (`delivery/README.md`); B1 to B3 and L1 run by the verifier and by the auditor. The builder never pushes; nothing is posted to ClickUp until the PR is merged and Justin says "post".

Closing comment draft (format of `clickup-evidence.md`; the finisher fills the brackets after the merge):

```
✅ Merged and done — Admins can compare the two database setup paths at a glance (1k5ntztyn19)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): step 2 of setup now shows "Create a new database" and "Connect an existing database" as two equal boxes side by side. Each says what it does and what you need first. Layout and wording only; both forms work as before.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| Both choices are visible as database setup paths, with each path's prerequisite stated | TestDatabasePathsAC1BothPathsShownWithPrerequisite + ac1-both-paths-prerequisites.png, ac1-connected.png | ✅ |
| A newcomer can tell which choice creates a new resource and which reuses an existing PostgreSQL database | TestDatabasePathsAC2SaysWhichCreatesAndWhichReuses + ac2-creates-or-reuses.png | ✅ |
| The two paths are shown as equals: side by side on a wide window, stacked on a phone, never scrolling sideways | TestDatabasePathsAC3PathsSitSideBySideAsPeersInChrome + ac3-side-by-side-1280.png, ac3-stacked-420.png | ✅ |
- Gates on <sha7>: make check ✅ (gates-<sha7>.png)
- CI on the PR: Go quality gates ✅ — <Actions run URL>
- Browser run (<date>, a local copy of the merged build without the installer's auto-setup): two separate agents opened setup, read both paths at desktop and phone width, followed "How to connect Scaleway" and sent the existing-database form with a refused address — b3-existing-refused.png.
- Live run (<date>, Justin's Sprint 12 server, combined build): the finished database step still reads as before and the page does not scroll sideways — l1-setup-database-finished.png.

NOT VERIFIED
- The two paths were not seen on the live server: the installer finishes the database step there, so the choice never shows. They were checked in a real browser on a local copy.
- No real Scaleway database was created and no real existing database was connected in a browser (tests cover both forms with a mocked cloud and a test PostgreSQL).
```

## Other things found (not folded in)

- **The create form's fields are bare free text** ("Region", "Engine", "Node type", "Name", defaults `fr-par`, `postgres`, `DB-DEV-S`, `leorna-db`; `setup.go:508-511`): no hint what they mean or which values are allowed, and Engine accepts anything the admin types although the Scaleway provider also knows MongoDB and ClickHouse (`internal/cloud/scaleway/scaleway.go:62`). What setup does with a non-PostgreSQL engine was not tested. Low to medium; an improvement idea (pickers or a fixed engine), its own card. The hunt noted the same ("four free-text fields", walk step 71).
- **A failed submit's red notice sits at the top of step 2 for both paths** (`setup.go:494`). With two boxes it would read better inside the box it came from; that needs a field on `setupNotice` saying which path failed. Low; follow-up.
- **Step 2 still says "provision" in four places** ("Provision database", "Retry provisioning", "being provisioned", "The last provisioning attempt failed") next to the new plain heading "Create a new database". Low; Q2 B or a later plain-words pass.
- **The setup page's inputs elsewhere keep the old look** (step 3 has none today; the quick start's fields are styled by `quickStartCSS`). Nothing to fix now; noted because this story's field rule is scoped to `.db-path` on purpose.
- **`internal/web/README.md:215`** still says connecting Scaleway "happens through the launcher"; batch 2's connect page says the installer does it too. Task 7 rewrites that sentence for step 2; the "Cloud connect form" section it points to belongs to card 1k5ntztyukv's docs and was not re-read here.
- **An existing Chrome test flakes on the base:** `TestTimeDisplayChoiceIsUsedOnAdminPagesInChrome` (`internal/web/local_time_test.go:69`) gives Chrome a profile inside `t.TempDir()`; when Chrome is still writing as the test ends, the cleanup fails with "TempDir RemoveAll cleanup: … directory not empty" and the test is marked failed (4 of 9 runs on `819993e` on the WSL desktop). Four more tests use the same pattern (`library_live_filter_browser_test.go:30`, `item_editor_history_test.go:32`, `pack_native_preview_issue_test.go:108`, `custom_domain_acceptance_helpers_test.go:293`). CI sets no Chrome, so it never shows there. Low; the newer tests' pattern (`os.MkdirTemp` plus a best-effort `RemoveAll`) avoids it, and this story's Chrome test uses that.
- From the last batch's follow-ups (not this card's gap): CT-3 "Your workspace is ready" and "Quick start" cards touch with no gap (`evidence/1k5ntztyunw/follow-ups.md`); the pack line's five kinds on old seeds (R1-5). Both are on the setup page but outside step 2.

## Skill lessons

- `leorna` (control plane, setup page): the setup tests cut each step with a non-greedy `<section …>(.*?)</section>` pattern (`setup_test.go:138`), so any `<section>` nested inside a step silently hides the rest of the step from every `assertStep` pin. Use `div role="group"` for boxes inside a step. Evidence: read on `819993e`; the prototype with `div` passed all 30 setup-family tests. Enforce: none.
- `leorna-control-plane-workflow` (memory): Chrome for Testing on the WSL desktop needs `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` for chromedp tests too, not only for Playwright's headless shell (the note names it only there). Evidence: `chrome failed to start … libnspr4.so` on the first run, PASS with the variable. Enforce: none.
- `leorna-control-plane-workflow` (memory): a whole-package `go test ./internal/web` with Postgres and Chrome set can pass `go test`'s default 10 minute limit when other agents load the desktop; it then ends with "panic: test timed out" and exit 1 although no test failed. Pass `-timeout 30m`, and before trusting a tally compare the number of finished top-level tests with `grep -h '^func Test' internal/web/*_test.go | wc -l`. Evidence: run 1 stopped after 278 of 452 tests at 600 s with six planners running; the other 174 passed in 213 s with `-timeout 30m`. Enforce: none.
