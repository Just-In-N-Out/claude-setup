# Bug: a second installer window's Install is ignored and shows "Starting installation…" forever

Card: [Bug: a second installer window's Install is ignored and shows "Starting installation…" forever](https://app.clickup.com/t/1k5ntztyunx) (bug, Bugs list, component Installer; Sprint 11 hunt finding F-024). The card has no acceptance criteria, no comments and one picture.
Repo: `leorna-control-plane` only, the Windows installer's own pages (`internal/launcher`). Planned 2026-12-14 on **`b348ebc9f23672e9ba7307bb4e5ddc181878d453`** (branch `feat/1k5ntztyunh-sprint12-batch3-admin-console`: GitHub `main` `4bf878b` + the six batch-3 stories, PR being opened). GitHub `main` = local `origin/main` = `4bf878b832b80bb08b159f1ee003ae353f99ce84` (read with `gh api`, nothing fetched). Batch 3 changed no installer file (`git diff --stat 4bf878b..b348ebc -- cmd/launcher internal/launcher` is empty).
One of seven installer stories planned at the same time (batch 4: `1k5ntztyunx`, `1k5ntztyumu`, `1k5ntztyumn`, `1k5ntztyumj`, `1k5ntztyumg`, `1k5ntztyumy`, `1k5ntztyumc`): built on seven branches, combined into one branch and one PR.
Plan only: nothing built in the repo, no ClickUp write, no server or cloud contacted. The change was tried out in scratch copies of `b348ebc` (see "Proof from the planner's prototype").

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. A second window's Scaleway tile hangs the same way** (it says "Opening Scaleway sign-in…" for good, hunt picture `052`; the hunt did not file it). It is another page and the install-start code, where `1k5ntztyumg` (retry) also works. Fix it in this story?
- A ⭐ No: this card is Install only; the tile gets its own card
- B Yes, here too (needs a short re-plan with `1k5ntztyumg`)

**Q2. What does the second window do once it is told?**
- A ⭐ Shows a sentence under the button and stays on the picker
- B The sentence plus a link that opens the progress page
- C It jumps to the progress page by itself

**Q3. A check on your real installer?** (Agents prove it locally in two real Chrome windows; `cmd/launcher/main.go` is not changed.)
- A ⭐ No live check
- B One extra tab and one click during the batch's installer run

## Playback

The installer's pages are open in two browser windows (a second tab of the installer's own Chrome, or the address copied into another browser). In the first window the admin picks a project and presses **Install Leorna**. In the second window someone picks a project and presses **Install Leorna** too. Today the second window's button turns into "Starting installation…" with a spinner and never changes again, while the install runs with the first window's project. Nothing tells the person at the second window that their choice was dropped.

Wanted (the card: "The second window says an install is already running (and which), or follows the running one"): the second window stops waiting and says which installation this installer started and that this window's choice was not used. The first window and the install itself behave exactly as before.

The sentence (Q2 A; reuses the picker's existing red box under the button, no new style):

> This installer already started an installation into Acme Production (fr-par). This window's choice was not used. Follow the installation in the window that started it.

"Already started", not "is running", so it is also true after that install finished or stopped. The project is named by its name, and by its ID only when it has no name.

## Acceptance criteria (both proposed: the card states none)

- AC1 (proposed): Once one window's Install was accepted, an Install from another window (another project or the same one, before or after the install took the first choice) is answered 409 with the sentence naming the started install's project and region, never 204, and the install gets only the first choice: the later one is neither used nor kept for later. — test `TestSecondWindowAC1SecondInstallIsRefusedAndNamesTheStartedInstall`
  Verify: Go test on the installer's real server and picker logic (`internal/launcher`, no database, no browser). Two made-up projects are offered ("Acme Production", "Acme Sandbox"). Three cases: the second press comes after the install took the first choice; before it took it; and for the same project. Each: the first press answers 204; the second answers 409, `text/plain`, body exactly the sentence above; the install's wait returns "Acme Production" in fr-par; a further wait gets nothing. Nothing visual: terminal capture of the run, `ac1-second-install-refused.png`.
- AC2 (proposed): In a real browser with two windows on the installer's picker, after the first window pressed Install, the second window's Install shows that sentence under the button within 5 seconds, its button reads "Install Leorna" again with no spinner and can be pressed, and the first window keeps waiting with no message. — test `TestSecondWindowAC2PickerSaysAnInstallWasAlreadyStartedInsteadOfHanging`
  Verify: Go test that drives real Chrome (`LEORNA_TEST_CHROME_BIN`; it skips without it, so every run that counts is `-v` and must show PASS, never SKIP) against the installer's real server on 127.0.0.1, with the install's side played by a wait for the one choice, as `cmd/launcher` does. Window 1 opens the picker, chooses "Acme Production", presses Install; the install takes that choice. Window 2 (a second window of the same browser) chooses "Acme Sandbox", presses Install. Expected in window 2 within 5 s: the red box under the button shows the sentence; the button's label is "Install Leorna", no spinner, not disabled. Window 1: still "Starting installation…" with its spinner and no message (the installer moves that window itself). The install never gets window 2's choice. Pictures, saved by the test when `LEORNA_SECOND_WINDOW_EVIDENCE_DIR` is set: `ac2-second-window.png` (the picker card with the sentence) and `ac2-first-window.png`.

No `(live)` AC (Q3 A): an agent runs both checks. Nothing here needs a real install, a real sign-in or Justin's installer window.

The other half of both criteria, "one window alone installs exactly as before", is true on the old code too, so it is not a criterion of its own: it is a clause inside both tests (the first press answers 204 and reaches the install) and the existing picker tests, which stay green unchanged.

## Current behaviour and root cause (file:line on `b348ebc`; the bug is still there)

The card was seen on `cde98ce`. It is unchanged on `b348ebc`: both AC tests fail there (`planner/red-base-b348ebc.log`), and the planner's Chrome run on `b348ebc` gives the hunt's picture again (`planner/shots/base-second-window-still-starting.png`, compare the hunt's `walks/edge/shots/058-installer-select-second.png`).

1. **The picker page waits for the installer to move it.** On Install the page disables its button, shows "Starting installation…" and posts the choice (`internal/launcher/ui_installer.go:384-398`). On any OK answer it does nothing more (`:399-400`): by design the install flow is the only thing that moves the window (`:391-392`). Only a failed request puts the button back (`:401-408`).
2. **The server answers every choice the same.** `handleInstallSelectSubmit` checks the CSRF token and the region, hands the choice to the selector and always answers 204 (`internal/launcher/server.go:389-412`; the call at `:407-410`, the 204 at `:411`).
3. **The selector cannot say what it did with a choice (the root cause).** `Selector.Submit` returns nothing. It puts the choice in a one-slot channel, or silently drops it when the slot is full (`internal/launcher/selector.go:46-52`). So the handler has nothing to tell the page.
4. **The install takes one choice and moves one window.** The flow runs once per installer (`cmd/launcher/main.go:350-353`), waits for one choice (`:398`) and from then on steers only its own controlled window (`:473`, `:478`). A second window is never moved, so its "Starting installation…" stays.

Two orders, both proven by the AC1 test's failures on `b348ebc` (the hunt's two presses were 92 ms apart, `walks/edge/steps.jsonl` steps 56 and 57; which order it hit was not recorded, and the page looks the same in both):
- The second press comes **before** the install took the first choice: the slot is full, the second choice is dropped, the answer is 204.
- The second press comes **after**: the slot is empty again, so the second choice is **stored** and answered 204. Nothing reads it today, but the next wait would get it: the test line "the refused choice {proj-2 fr-par} was handed to the install afterwards". That matters once a later story lets the installer run again without a restart (`1k5ntztyumg`, retry): the stale choice from the other window would be used without anyone pressing anything.

Ruled out: the page's own double-press guard (`started`, `ui_installer.go:383-386`) works, and is per window by nature; the progress events are not involved (the picker does not listen to them); the legacy `--out` picker (`server.go:136-148`) is another page that redirects to `/done` and has no "Starting installation…".

## The change

1. **The selector takes one choice per run and says so.** `Submit` returns a result: accepted, or not accepted plus the choice that is in use. The first choice wins; a later one changes nothing and is never stored. So that a later story's retry is not blocked for good, a new `Offer` after the install took a choice starts a new run's choice (see Overlap; not reachable on this branch, where the flow runs once, and not an acceptance criterion).
2. **The server tells the window.** When the choice was not accepted, `handleInstallSelectSubmit` answers 409 with the sentence as plain text, naming the started install's project (name, else ID) and region. An accepted choice still answers 204.
3. **The picker shows it.** On 409 the page's script puts the button back ("Install Leorna", no spinner, pressable) and shows the answer's text in the existing box under the button. It still never navigates (Q2 A): a window must not move itself, because the installer's own window is moved by the flow and two moves at once can break the install (`server.go:454-461`).

Not changed: `cmd/launcher/main.go`, the install flow, the Scaleway tile and `/install/start` (Q1 A), the progress and installed pages, the legacy `--out` picker (a second submit there still redirects to `/done`; pinned by a supporting test), CSS, markup, the CSRF and region checks, any README. No API, no OpenAPI, no migration, no new dependency.

Security notes for the builder and reviewer: the project name comes from Scaleway and reaches the page only as `text/plain` (`http.Error` also sets `nosniff`) and is put on the page with `textContent`, never as HTML. The 409 is given only after the same CSRF check as before, to a loopback page. It reveals the chosen project's name to a window that already lists every project.

## Proof from the planner's prototype (scratch copies of `b348ebc`; files in `~/.hermes/plans/leorna/evidence/1k5ntztyunx/planner/`)

- `second_window_test.go`: the two AC tests, final text. It names no new symbol, so it builds on the old code and fails there test by test.
- `red-base-b348ebc.log`: that file alone on `b348ebc`: both tests FAIL ("second window's Install answered 204, want 409"; in Chrome "label "Starting installation…", spinner=true, disabled=true").
- `prototype.patch`: the three source changes and the supporting test file as one diff against `b348ebc` (246 added lines, 16 removed). Applied with `git apply` to a fresh export of `b348ebc`, plus the AC test file, it gives the tested tree byte for byte.
- `green-head.log`: the two AC tests and the supporting tests pass. `green-packages.log`: `internal/launcher` and `cmd/launcher` pass whole with the race detector (Chrome test included), `go vet` (also `internal/web`, which builds an installer server in a test), `gofmt`, `golangci-lint` 0 issues, `GOOS=windows go vet` and `go build ./cmd/launcher` for Windows. `green-head-chrome-15x.log`: the Chrome test 15 times in a row, 15 passes.
- `mutants/mutants.log`: 11 deliberate breaks, each caught by a named failing test, none by a timeout (list in Task 5). `mutants-earlier/README.txt` says what happened before that: in the first run 10 of 11 were caught and one run (break 9) blocked in a test that waited without a limit; the planner stopped it by hand, gave the supporting test's waits a 1 s limit, and ran all 11 again on the final files.
- `shots/`: `base-second-window-still-starting.png` (the bug on `b348ebc`), `prototype-second-window-told.png`, `prototype-first-window.png`.
- `trial-combine-with-siblings.log` and `shots/trial-with-siblings-second-window.png`: a **prediction, not a gate**: this story's tree merged file by file (3-way) with the saved planner prototypes of `1k5ntztyumy`, `1k5ntztyumn` and `1k5ntztyumu` merges with no conflict, builds, and `internal/launcher`, `cmd/launcher` and `internal/installer/...` pass, this story's tests by name included.

No existing test had to change: every existing caller ignores `Submit`'s result, and the tests that send a choice before the list is offered (`flow_test.go:113`, `:169`, `ui_installer_test.go:248-269`) still pass.

## Tasks (in order; test first; see each RED fail for the reason given)

Size: about 30 to 45 minutes of building (the code exists as a tried patch), plus about 30 minutes for the breaks, pictures and the two-window walk.

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna/references/gates.md` (the Chrome notes) and `leorna-control-plane-workflow.md`.

**Task 0. Worktree and tools.** `git -C ~/Leorna/leorna-control-plane worktree add ~/Leorna/1k5ntztyunx-second-installer-window -b feat/1k5ntztyunx-second-installer-window b348ebc9f23672e9ba7307bb4e5ddc181878d453` (from `b348ebc`, not `main`; no upstream; never write in `~/Leorna/sprint12-batch3`). Go: `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH with `GOTOOLCHAIN=local`. Own scratch `~/.cache/unx-b/` with a short `TMPDIR` (`~/.cache/unx-b/t`). No database is needed: `internal/launcher` and `cmd/launcher` have no Postgres tests. Chrome for the AC2 test, as the planner ran it: `env -u DISPLAY -u WAYLAND_DISPLAY LD_LIBRARY_PATH=$HOME/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu LEORNA_TEST_CHROME_BIN=$HOME/.cache/chrome-for-testing/chrome-linux64/chrome go test …`.

**Task 1. RED.** Copy `planner/second_window_test.go` to `internal/launcher/second_window_test.go` byte for byte. Run (with the Chrome variables) `go test ./internal/launcher -run '^TestSecondWindow' -count=1 -v`. Expected: both tests FAIL, as in `planner/red-base-b348ebc.log`: the AC1 test with "second window's Install answered 204, want 409 (it must not look accepted)" in all three cases and "the refused choice … was handed to the install afterwards" in two; the AC2 test with "second window's button: label "Starting installation…", spinner=true, disabled=true".

**Task 2. The selector** (`internal/launcher/selector.go`; exact text in `planner/prototype.patch`).
- New type above `Selector`: `type SubmitResult struct { Accepted bool; Current Selection }` (`Current` is the choice in use: the submitted one when accepted, otherwise the earlier one).
- `Selector` gets two fields **directly under `mu`**, above `projects` (not at the end: `1k5ntztyumy` adds its fields at the end): `chosen *Selection` and `taken bool`.
- `Submit(selection Selection) SubmitResult`: under `mu`; when `chosen != nil` return `SubmitResult{Current: *selector.chosen}`; otherwise set `chosen`, send to `ch` and return `SubmitResult{Accepted: true, Current: selection}`. The send cannot block: the one-slot channel is empty whenever nothing is chosen.
- `Await`: after it received the choice, set `taken = true` under `mu`.
- `Offer`: under `mu`, set the projects; when `taken` is true, clear `chosen` and `taken` (a new run's choice). A choice that was sent before the offer and not yet taken is kept, as today.
- New `ProjectName(id string) string`: the offered project's name for that ID, or the ID when it was not offered or has no name.

**Task 3. The server** (`internal/launcher/server.go`, `handleInstallSelectSubmit`, old lines `:407-411`, and its comment `:385-388`). Keep the CSRF and region checks above it as they are. Take `result := s.selector.Submit(…)`; when `!result.Accepted`, `http.Error(w, installAlreadyStartedMessage(s.selector.ProjectName(result.Current.ProjectID), result.Current.Region), http.StatusConflict)` and return; otherwise the 204 as before. New function right below it: `installAlreadyStartedMessage(project, region string) string`, which returns `"This installer already started an installation into " + project + " (" + region + "). This window's choice was not used. Follow the installation in the window that started it."`, with `"another project"` in place of an empty project. Leave `Server.handleSelect` (`:136-148`, the legacy picker) untouched.

**Task 4. The picker's script** (`internal/launcher/ui_installer.go`, only the click handler's script block in `installerSelectTemplate`, old lines `:383-408`; no markup, no CSS).
- Right after `var started = false;` add `function stop(message)`: `started = false`, remove the button's `loading` class and `disabled` attribute, set the label back to "Install Leorna", put `message` into `errBox` with `textContent` and show it (`"err show"`).
- In the answer handler, before the `!resp.ok` line: `if (resp.status === 409) { return resp.text().then(function(text){ stop(text.trim() || "This installer already started an installation. This window's choice was not used."); }); }`.
- The existing failure branch becomes `stop("Could not start the installation. Please try again.");` (same result as today).
- Copy `planner/second_window_support_test.go` to `internal/launcher/` (it names the new symbols, so it comes with the fix): `TestSelectorTakesOnlyTheFirstChoice`, `TestSelectorConcurrentSubmitsAcceptExactlyOne`, `TestSelectorNewOfferAfterATakenChoiceStartsANewChoice`, `TestSelectorProjectNameFallsBackToTheID`, `TestSecondWindowRefusalWithoutAProjectName`, `TestInstallerSelectPageShowsARefusedChoiceItsReason` (runs in CI, where the Chrome test skips), `TestLegacyPickerSecondSubmitStillRedirectsToDone`.
- GREEN: Task 1's command passes both tests (PASS, not SKIP); `CGO_ENABLED=1 go test -race ./internal/launcher ./cmd/launcher -count=1` passes with no existing test edited. Tasks 1 to 4 are one commit: `fix(1k5ntztyunx): tell a second installer window its Install was not used`.

**Task 5. Deliberate breaks** (`python3 planner/mutants/run.py <worktree> <own out folder>`, run as `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 …` with the Chrome variables; it uses `go test -overlay` and a 240 s limit and never edits the worktree). Each must be caught by a test that fails, as in `planner/mutants/mutants.log`; a line that says "timed out" or "SURVIVED" is not a catch: stop and look.
1. `Submit` accepts every choice: both AC tests fail.
2. The handler ignores the refusal (always 204): both AC tests fail.
3. The sentence names the refused project, not the started one: both AC tests fail.
4. The refusal answers 200: both AC tests fail.
5. The project is always named by its ID: both AC tests fail.
6. The page has no 409 branch: the AC2 test and `TestInstallerSelectPageShowsARefusedChoiceItsReason` fail.
7. The page shows the sentence but keeps the spinner: the same two fail.
8. `Offer` never starts a new choice: `TestSelectorNewOfferAfterATakenChoiceStartsANewChoice` fails.
9. `Offer` always forgets the choice: the same test fails.
10. `Await` does not mark the choice taken: the same test fails.
11. The sentence drops the region: both AC tests fail.

**Task 6. Pictures and the two-window walk (the check beyond tests).**
- Pictures for the two criteria into `~/.hermes/plans/leorna/evidence/1k5ntztyunx/`: `ac2-second-window.png` and `ac2-first-window.png` from the AC2 test run with `LEORNA_SECOND_WINDOW_EVIDENCE_DIR` set to that folder; `ac1-second-install-refused.png`, a terminal capture of the AC1 test's `-v` run (command, the three sub-test PASS lines, exit code), taken as it runs.
- The walk, time box 30 minutes: the card's steps from the first page, in two windows, on a local installer with a made-up cloud. In a `git archive` export of the head under `~/.cache/unx-b/walk/`, add a throwaway `cmd/unxwalk/main.go` with `go build -overlay` (never in the worktree, never committed; the Sprint 11 hunt did the same, see `~/.hermes/plans/leorna/1k5ntztwv8w-hunt-install-org.md:261` and, read only, `~/Leorna/1k5ntztwv8w-hunt/driver/walks/fake.mjs` mode `twice`). It serves the real pages with `launcher.NewInstallerServer` on 127.0.0.1 with the real `Selector` and broker and an install function that runs once, offers two made-up projects ("Acme Production", "Acme Sandbox", made-up IDs), waits for the one choice and then sends progress steps through the broker. It calls no cloud code; start it with `HTTPS_PROXY=http://127.0.0.1:9 NO_PROXY=127.0.0.1,localhost` so a missed call fails instead of leaving the machine. Headless Chrome, two windows: window 1 welcome → **Access Leorna** → the Scaleway tile → the picker (the walk opens the picker where the real installer would move its window) → "Acme Production" → **Install Leorna** → the progress page; window 2 opens the picker's address, chooses "Acme Sandbox", presses **Install Leorna**. Pictures into `evidence/1k5ntztyunx/walk/`: `w1-1-welcome.png`, `w1-2-providers.png`, `w1-3-picker.png`, `w1-4-progress.png`, `w2-1-picker.png`, `w2-2-told.png`; and the same walk on an export of `b348ebc`: `walk-base/w2-2-still-starting.png`. If it cannot be built in the time box, stop, keep the AC pictures and say so in the report.
- The real `cmd/launcher` binary is not walked: without a real Scaleway sign-in it cannot reach the picker, its first two pages are unchanged by this story, and agents never sign in to a cloud or click in Justin's installer. `GOOS=windows go build ./cmd/launcher` (Task 7) shows it still builds for Windows.
- Every picture shows the result only: no banner or label, no address bar, no real project ID, tenant ID, key, token or email (the made-up names and IDs are fine). Look at each picture before citing it.

**Task 7. Checks on the story's own head** (the batch's "tests now, gates later": no full `make check` here). The two AC tests by exact name with `-v -count=1`; `CGO_ENABLED=1 go test -race ./internal/launcher ./cmd/launcher -count=1`; `go vet ./...`; `gofmt -l internal/launcher cmd/launcher` prints nothing; `golangci-lint run ./...` (0 issues); `GOOS=windows go vet ./cmd/launcher ./internal/launcher` and `GOOS=windows go build ./cmd/launcher`. `git diff --name-only b348ebc...HEAD` lists exactly the five files under "Touched files": no `.github/` path, no `cmd/launcher/main.go`, no README, not `delivery/stories.json`. Stop at `ready-for-review`. Never push.

**Task 8. Docs & records (last).**
- README files: no change. No README describes the installer's picker (`git grep -i picker b348ebc -- '*.md'`: only the legacy `--out` picker, `cmd/launcher/README.md:17`), the card names none, and `1k5ntztyumc` is rewriting the launcher README's top; its plan lists nothing for this story. The behaviour is documented where it lives: the comments on `Selector`, `Submit`, `Offer` and `handleInstallSelectSubmit`.
- `delivery/stories.json`: **not on the story branch.** The entry is added once on the combined branch with the combined PR's number: `"1k5ntztyunx": { "name": "Bug: a second installer window's Install is ignored and shows \"Starting installation…\" forever", "prs": { "LeornaAI/leorna-control-plane": [<PR>] } }`, appended as text after the last entry.
- Hand-over drafts (finisher, on the combined branch; never pushed or posted unasked): this story's lines of the PR text, the review prompt, and the closing comment below.
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/launcher/selector.go`, `internal/launcher/server.go` (`handleInstallSelectSubmit` and one new function below it), `internal/launcher/ui_installer.go` (the click handler's script block of `installerSelectTemplate`).
Tests: `internal/launcher/second_window_test.go` (new, the AC tests), `internal/launcher/second_window_support_test.go` (new).
On the combined branch only: `delivery/stories.json`.
Not touched: `cmd/launcher/main.go`, `internal/launcher/flow.go`, every other template and style block in `ui_installer.go`, `ui.go`, every existing test file, every README, `launch.bat`, migrations, `contracts/`, `.github/`, the client repo, `deploy/local/`.

## Pipeline and timing (Justin, 2026-12-14)

Full pipeline. The builder builds test first on its own branch from `b348ebc` and stops at `ready-for-review`; its tests, deliberate breaks, pictures and the walk are part of the build. **No review, verifier or auditor runs until the batch-3 PR has merged and the seven stories are combined into one branch.** Then, on the combined head: review → fix until clean, verifier, blind auditor, `ac-check.sh`, the batch's checks and click-through, one PR.

For the checks on the combined head:
- Old-code run of a criterion: copy **only** `internal/launcher/second_window_test.go` onto the base. `second_window_support_test.go` names the fix's new symbols and does not build there.
- Both runs need the Chrome variables from Task 0; a SKIP of the AC2 test is not a result.
- Pictures and logs the verifier and auditor make go into their own folders under `~/.hermes/plans/leorna/evidence/1k5ntztyunx/`.

## Live (Q3 A: none)

Agents never click in Justin's installer window, never start a real install or delete, and never call a real cloud API; this story needs none of that. No server is involved at all: the change is in the installer's local pages.

Only if Justin picks Q3 B, this is the whole check, done by him during the batch's own installer run, about 20 seconds. At the picker, **before** pressing Install: copy the page's address, open a new tab in the same Chrome window (Ctrl+T), paste it. In **both** tabs choose the same project, the one the batch's run is meant for (so the order of the two presses cannot pick a wrong project). Press **Install Leorna** in the first tab, then in the second. Expected in the second tab: the button reads "Install Leorna" again and the red sentence under it names that project and fr-par; the first tab goes on as usual. It would then be recorded as owed to Justin, not as an agent check.

## Overlap and merge order for the combine

- **With `b348ebc`'s own changes:** none. Batch 3 touched no file under `cmd/launcher` or `internal/launcher`.
- **`1k5ntztyumy` (project picker; its plan is saved and names this story):** same three files, different places. Its plan keeps out of `Submit`, `Await`, the `s.selector.Submit(…)` call, the 204 line and the click handler; this plan keeps out of the Project field, its CSS, its own script block and its `Offers` check. The one place both would have edited, the end of the `Selector` struct, is avoided: this story's two fields go directly under `mu`. The planner's 3-way trial of both prototypes merges with no conflict and all tests pass (`planner/trial-combine-with-siblings.log`). Behaviour that meets: its picker starts with no project chosen and Install off, and refuses a project that was not offered (422) before this story's 409; this story's tests already fit that (they offer the projects they post, and the Chrome test picks a project with a change event before pressing Install). On the combined picture the Project box shows the name only and a "Project ID" line.
- **`1k5ntztyumg` (stopped install, retry; plan not saved when this one was finished, checked 2026-12-14 19:58 UTC):** it works on the progress page and most likely on how the install is started again (`cmd/launcher/main.go:350-353`, `server.go` `handleInstallStart`). No file line in common is expected. One behaviour meets: a retry that offers the project list again gets a fresh choice, because `Offer` after a taken choice starts a new run's choice (Task 2, supporting test `TestSelectorNewOfferAfterATakenChoiceStartsANewChoice`). A retry that reuses the first choice without offering again is not affected. After the combine, run that story's retry test and this story's AC tests together.
- **`1k5ntztyumn` (installed page; its plan is saved and read):** the dashboard template and its data in `ui_installer.go`, `custom_domain.go`, new `domain_words*.go`, tests of its own. Same file `ui_installer.go`, another template; its tests open `/installed` directly and never use the picker. Its saved prototype applied cleanly on top of this story in the trial. Its plan gives the same merge order as below.
- **`1k5ntztyumj` (rerun after an interrupted install; plan not saved yet, same check):** from its card it works in `cmd/launcher/main.go` after the choice (`:464-468`) and in the installer's detection. Nothing in common with this story's three places is expected; the combine agent checks its touched-file list against this one.
- **`1k5ntztyumu` (provider page labels):** the provider page's style block only. Its saved prototype applied cleanly in the trial.
- **`1k5ntztyumc` (README):** no file in common; this story edits no README. Its test reads the installer pages' words: this story changes no visible word on a page that loads normally (the sentence appears only after a refused press).
- **Any sibling that adds a test posting to `/install/select` twice on one selector** now gets 409 for the second post. None exists on `b348ebc`.
- **Shared text files:** `delivery/stories.json` only, and that is left to the combine step.
- **Test names:** this story's start with `TestSecondWindow` or `TestSelector`; run them with an anchored `-run`.
- **Merge order:** as `1k5ntztyumy`'s and `1k5ntztyumn`'s plans suggest: `1k5ntztyumu` and `1k5ntztyumn` first, then `1k5ntztyumy`, then **this story**, then `1k5ntztyumj` and `1k5ntztyumg`, and `1k5ntztyumc` last. This story can also go anywhere else in that order. After the last merge the combine agent runs this story's two AC tests by exact name with the Chrome variables.

## Risks

- `Submit` sends on the channel while holding the lock. It cannot block as long as "nothing chosen means the slot is empty" holds; `Offer` clears the choice only after `Await` emptied the slot. Covered by `TestSelectorConcurrentSubmitsAcceptExactlyOne` (40 presses at once, race detector) and breaks 1, 8, 9, 10. A reviewer should still read those twelve lines closely.
- The AC2 test needs Chrome and skips without `LEORNA_TEST_CHROME_BIN`, as the repo's other Chrome tests do; CI does not set it. In CI the page's 409 branch is held only by `TestInstallerSelectPageShowsARefusedChoiceItsReason`, which reads the script's text.
- Chrome tests that keep their profile in `t.TempDir()` fail now and then at cleanup on this desktop ("directory not empty", `leorna/references/gates.md`). This test lets chromedp make and remove its own profile and closes Chrome before returning; 15 of 15 runs passed at a load average of 17 (`planner/green-head-chrome-15x.log`), and 15 of 15 on an earlier text of the test at a load of about 33 (that log was overwritten by the later run).
- The sentence says "already started" even when that install has since failed. The window that started it shows what happened; `1k5ntztyumg` improves that page.
- A window that pressed Install is told only when it presses; a second window that just sits on the picker is told nothing until then (Q2 A).

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the one-choice rule is a guard on what the install provisions into), `security-best-practices` (a cloud-supplied name shown on a page; plain text and `textContent` only), `ux-frontend-workbench` (the sentence and the button's states). Reviewers: `requesting-code-review`, `code-review-practice`. Fixers: `receiving-code-review`. Not needed: `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` (no tenant data, contract or schema), `playwright` (the pictures come from the Go Chrome test). None of the skills named carries a "Mandatory Validation and Agent Defect Loop".

## Done bar and closing comment draft

Done when: CI green on the combined PR; the PR merged; `delivery/stories.json` lists `1k5ntztyunx` with that PR; `python3 scripts/check-story-shippable.py 1k5ntztyunx` passes after main's CI (`delivery/README.md`); the closing comment posted when Justin says "post" (only after the merge). The builder never pushes; nothing is posted unasked.

Draft (finisher fills the brackets; `clickup-evidence.md` format; images only, no log files):

```
✅ Merged and done — Bug: a second installer window's Install is ignored and shows "Starting installation…" forever (1k5ntztyunx)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): the installer takes one project choice. A second window that presses Install is now told "This installer already started an installation into <project> (<region>). This window's choice was not used. Follow the installation in the window that started it." and its button is usable again, instead of showing "Starting installation…" for good. The first window and the install are unchanged.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| A second window's Install is answered with the sentence naming the started install, never as accepted, and the install keeps the first choice | TestSecondWindowAC1SecondInstallIsRefusedAndNamesTheStartedInstall + ac1-second-install-refused.png | ✅ |
| In two real browser windows the second shows the sentence within 5 seconds and stops spinning; the first is left alone | TestSecondWindowAC2PickerSaysAnInstallWasAlreadyStartedInsteadOfHanging + ac2-second-window.png, ac2-first-window.png | ✅ |
- Local two-window walk on the installer's real pages with a made-up cloud: w2-2-told.png (before the fix: w2-2-still-starting.png).
- Gates on <sha7>: make check ✅ (gates-<sha7>.png)
- CI on merge: <checks> — <Actions run URL>

NOT VERIFIED
- Not run on a real installer with a real Scaleway sign-in: the installer's own program file (cmd/launcher/main.go) is unchanged, and the check was done on its real pages locally.
- <anything else, or "nothing else">
```

## Assumptions

- "Which" install means the project's name and the region. The project ID is shown only when the project has no name.
- 409 is the answer for "your choice came second", like the installer's other stale-page answer (`internal/launcher/custom_domain.go:117`).
- The second window's button becomes pressable again, so the page keeps no memory of its own: pressing again asks the installer again and gets the same true answer.
- A second window means a second page of the same installer. Starting the installer twice is another matter: each has its own pages and the second one fails to open its Chrome profile (`live/sprint12-redeploy-recipe.md`).

## If Justin picks Q1 B (not planned in detail)

It would add a third criterion: a second window's Scaleway tile press, after the install was started, shows "This installer already started an installation…" instead of "Opening Scaleway sign-in…" for good. The pieces: `handleInstallStart` (`server.go:462-473`) answers 409 when the install was already started, the provider page's script (`ui_installer.go:254-274`) shows the answer, and the start itself (`cmd/launcher/main.go:350-353`) has to say whether this press started it. That last piece is exactly where `1k5ntztyumg`'s retry is expected to work, so the planner would read that plan first and write a short amendment (about 30 minutes) rather than guess.

## Other things found (not part of this story)

- **A second press of the Scaleway tile is ignored and the page says "Opening Scaleway sign-in…" for good** (Q1). `cmd/launcher/main.go:350-353` runs the flow once, `server.go:471-472` answers 204 every time, `ui_installer.go:262-267` does nothing on OK. Seen in the hunt for a second window (`walks/edge/shots/052-installer-login-second.png`), never filed. From the code, not run: the same happens in **one** window when the admin presses Back on the Scaleway sign-in page and presses the tile again; the sign-in wait then ends after 10 minutes with "Scaleway login did not complete". Medium: a real person can hit it with one window.
- **A choice posted before the project list is loaded is accepted** (a second window opened on the picker's address early shows an empty Project box; its Install sends an empty project, which the install then uses and fails on). `server.go:407-410` checks only the region. `1k5ntztyumy`'s plan adds the missing check (a project that was not offered is refused). Low on its own; gone once that story lands.
- **The old code keeps a second window's choice for the next wait** (see root cause, second order). Fixed by this story; named here because it would have turned into a wrong-project install as soon as a retry exists.
- **The legacy `--out` picker drops a second submit silently too**, but lands on `/done`, which shows the one run's result (`server.go:136-148`). Low; unchanged.
- **The picker's message box has no `role="alert"`** (`ui_installer.go:372`), so a screen reader does not announce the new sentence or the old "Could not start the installation". Low; left alone to keep this story out of the markup `1k5ntztyumy` works on.

## Skill lessons

- `leorna` (`references/gates.md`, the Chrome-test note): a chromedp test that does not pass `chromedp.UserDataDir(t.TempDir())` and ends with `defer func() { _ = chromedp.Cancel(browser) }()` has no "TempDir RemoveAll cleanup … directory not empty" failure: chromedp makes its own short-named profile and removes it after Chrome has exited. Evidence: the first prototype run with `UserDataDir(t.TempDir())` failed at cleanup after every assertion passed; after the change 15 of 15 runs passed at a load average of 17 (`planner/green-head-chrome-15x.log`; an earlier 15 of 15 at load about 33 was overwritten by that run). Enforce: none.
- `feature-dispatch` (`references/batch-combine.md`, step 2, where planners read sibling plans): when siblings saved prototype patches in their evidence folders, also 3-way merge your prototype with them (`git merge-file` per shared file) and run your tests on that trial tree before handing off; reading the plans alone does not show a text conflict. Evidence: the trial merge showed a struct-end conflict with `1k5ntztyumy` (avoided by moving two fields; `planner/trial-combine-with-siblings.log` is the run after that). Reading that sibling's patch before the trial showed two of this story's tests that its changes would break (a select set without a change event; posts of projects that were not offered); they were changed first, so the trial never ran the unfixed versions. Enforce: none.

Not listed as a lesson, because `mutation-testing-discipline` already says it (a capped run with no result is "unknown", and waits in tests are bounded): break 9's first run blocked and was stopped by hand; see `planner/mutants-earlier/README.txt`.
