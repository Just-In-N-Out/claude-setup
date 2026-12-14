# Bug: installer rerun after an interrupted install stops with "Cannot select one verified installation" and no reason (1k5ntztyumj)

Repo: `leorna-control-plane` (the Windows installer: `cmd/launcher`, `internal/launcher`, `internal/installer`). Card `1k5ntztyumj` (hunt finding F-014, list Bugs, component Installer). Full pipeline, batch 4 (seven stories built apart, combined once). Base: `b348ebc9f23672e9ba7307bb4e5ddc181878d453` (the batch-3 branch), not `main`. Builder branch `feat/1k5ntztyumj-rerun-after-interrupted`, worktree `~/Leorna/1k5ntztyumj-rerun-after-interrupted`. Evidence: `~/.hermes/plans/leorna/evidence/1k5ntztyumj/`. Planner's receipts: `…/1k5ntztyumj/planner/` (called `$P` below).

## Open questions (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. The rerun finds an install that did not finish. What does the installer do?**
- A ⭐ Finishes it, and says so in the window and the log
- B Only says it is half-done; you delete and reinstall

**Q2. The check of the chosen project fails (Scaleway refuses, two installs, …). How does the admin go on?**
- A ⭐ The reason shows; the button becomes "Check again"
- B The reason shows; "close and start the installer again"
- C The installer tries again by itself, three times

**Q3. A half-done install with nothing saved on this PC (older installer, or another PC).** With this fix an interrupted run saves its details first, so this is only for installs cut off before the fix.
- A ⭐ Finish it with a new encryption key, as a rerun does today
- B Stop and tell the admin to delete it by hand

**Q4. Chrome's "Restore pages?" bubble after a hard stop** (it is in the card's "what happened").
- A ⭐ Hide it here: one Chrome start-up switch
- B Leave it; it gets its own card

**Q5. A real check by you at the batch's sitting** (about 15 minutes; needs a Scaleway project with no Leorna in it).
- A ⭐ One real install: stop it hard, start again, see it finish
- B No real install: agents' checks on a fake Scaleway only

If you pick Q5 B, AC6 is dropped and the wiring in `cmd/launcher/main.go` (Task 6) is proven by review alone. If you pick Q4 B, AC5 and Task 2 are dropped. Q1 B or Q2 B/C need a short re-plan.

## Acceptance criteria (all proposed: the card has none; "go" approves them)

The card says what was expected: "The installer finds the half-done install and finishes it, or says what it found and what to do." The six criteria below are written by the planner from that sentence. AC6 is the only one an agent cannot run.

- AC1 (proposed): When the installer's check of the chosen project fails, the window gets one sentence that names the cause and what to do, a different one for each of four causes (Scaleway did not answer or refused; the project holds two or more Leorna control planes; the install found is not the chosen project's and region's; the install found has no web address the installer can use), never the old "Cannot select one verified installation" and never Scaleway's own error text; and `deployment.log` gets exactly one `ERROR  project-check` line for the failed check, holding the full reason with Scaleway's own words. — test `TestAC1_FailedProjectCheckShowsItsCauseAndLogsTheFullReason`
  Verify: what: the installer's own project check on the real Scaleway detector and the real deployment-log writer, with Scaleway replaced by a local fake API; where: `go test` in `./internal/launcher/`, no database, no browser; steps: five failing projects (list refused with 403, container read failing with 500, two control planes, a namespace of another project, an address that is not Scaleway's), each time the check runs until it reports the failure and the installer is then closed; expected: the exact sentence per cause (four different sentences, the two failed reads share one), the failure event names the chosen project and region, one `ERROR  project-check` line in the log file with the cause's own text (for the two failed reads: the fake's provider text), no event carrying the old sentence or provider text. Old code: does not build (the check is new), which counts as failing.
- AC2 (proposed): In the installer's real picker page in Chrome, after a failed check the button stops spinning and reads "Check again", the reason shows under it in view, and the chosen project and region are shown and locked; each press of Check again runs the check exactly once more (a check that fails again leaves the same state; a page reload shows the same state for the chosen project and runs no check); once Scaleway answers, the same window says "Leorna is already installed in this project." and the installer goes on to "Leorna is installed", with no installer restart and no new sign-in. — test `TestAC2_CheckAgainAfterAFailedCheckContinuesInTheSameWindow`
  Verify: what: the installer's real server, real picker page, real project check and real detector, in headless Chrome, with only Scaleway faked; where: `go test` in `./internal/launcher/` with `LEORNA_TEST_CHROME_BIN` set (a SKIP is not a result); steps: choose the second project, press Install while the fake refuses, read the page; press Check again (still refused); reload; let the fake answer, press Check again; expected: after each failure the button reads "Check again", is pressable, has no spinner, the exact reason is visible inside the window, the Project box shows the chosen project and both boxes are locked; checks run = 1, 2, 2 (after the reload), 3; then "Continuing…" with "Leorna is already installed in this project." and the flow's answer is "show the installed page", which opens with the heading "Leorna is installed". Four pictures are written when `LEORNA_INSTALLER_EVIDENCE_DIR` is set. Old code: does not build.
- AC3 (proposed): A control plane that an interrupted install left half-done (still on the installer's placeholder address `https://pending.leorna.invalid`, whatever its status, or with no public address yet) is not shown as "Leorna is installed": the check says "Found a Leorna install in this project that did not finish (…). Finishing it now." in the window and in `deployment.log`, the install path is taken, and the deploy gives that same container its real address and creates no second one; a finished install (ready, being updated in place, or on a company domain) is still shown as installed, and an empty project still installs with "No Leorna install in this project yet." — test `TestAC3_HalfDoneControlPlaneIsFinishedNotShownAsInstalled`
  Verify: what: the same real check and detector on the fake Scaleway, then the installer's real container deployer on the same fake; where: `go test` in `./internal/launcher/`, no database, no browser; steps: seven projects (three half-done, three finished, one empty), run the check on each; for the two half-done ones that have an address, run the control-plane deploy and the check again; expected: half-done → "install" with the "did not finish … Finishing it now." sentence in the event and in the log file; the deploy creates 0 containers, redeploys once and returns the container's own `…scw.cloud` address; the check afterwards says "installed" with that address; finished → "show installed"; empty → "install" with "No Leorna install in this project yet."; no failure event in any case. Old code: does not build; the planner's probe on `b348ebc` shows the old answer (`$P/probe-detect-base-b348ebc.log`: `Present=true ControlPlaneURL="https://pending.leorna.invalid"`).
- AC4 (proposed): An install that is cut off while its control plane deploys has by then saved its details on the PC (project, region, the three database addresses and ids, the encryption key), so the rerun's key choice returns the same encryption key for that project and none for another project, and `launch.bat resume` accepts the saved details. — test `TestAC4_InstallCutOffWhileDeployingKeepsItsEncryptionKeyForTheRerun`
  Verify: what: the installer's install run as `cmd/launcher` wires it (real orchestrator, the repo's fake provisioners, a real saved-state file with a stand-in for Windows DPAPI) and a control-plane deploy that never returns; where: `go test` in `./internal/launcher/`, no database, no browser; steps: start the install, and at the moment the control-plane deploy starts read the saved-state file from disk; then ask the rerun's own functions (`PreviousEncryptionKey`, `ValidateResume`) about that file; expected: the file exists and holds project, region, database id and the three addresses; the same 32-byte key comes back for that project and region, no key for another project; resume validation passes. Old code: builds and FAILS with "when the control plane started deploying, nothing was saved on the PC yet: no saved install state" (`$P/red-base-b348ebc-ac4.log`).
- AC5 (proposed): The installer starts its Chrome window with Chrome's switch `--hide-crash-restore-bubble` (Chrome's own switch against the "Restore pages?" bubble after a hard stop) and keeps the four switches it had. — test `TestAC5_InstallerWindowStartsWithChromesRestorePagesBubbleHidden`
  Verify: what: the list of switches the installer starts Chrome with; where: `go test` in `./internal/launcher/`; steps: read the list; expected: `hide-crash-restore-bubble=true`, the four earlier switches with their earlier values, five in all. This proves the switch is passed, not what Chrome then shows: the bubble itself is looked at once by Justin in AC6 (step 5). Old code: does not build.
- AC6 (proposed) (live): On Justin's Windows desktop, with the installer built from the combined batch-4 branch: a real install into a project with no Leorna, stopped hard while the "Control plane" tile says "In progress", then the installer started again and the same project chosen, finishes without another restart: no "Restore pages?" bubble, no "Cannot select one verified installation", the window says the install did not finish and is being finished (or, if Scaleway did not yet have the control plane, goes straight to the tiles), the parts already made say "Reused existing", and the new server's setup page opens. — check `ac6-live-interrupted-install-rerun`
  Verify: by Justin's eyes and clicks on the real installer, steps under "The live check". It is the one proof that the wiring in `cmd/launcher/main.go` works with a real sign-in, that real Scaleway leaves a cut-off control plane the way the fake does, and that the Chrome switch hides the bubble. Not run by any agent: agents never start a real install.

## Playback

The hunt's real install (2026-12-07) is where this was seen. The PC turned off while the control plane was deploying. He started the installer again, signed in, picked the same project and pressed Install. The run stopped at once with "Cannot select one verified installation; check the chosen project and retry". The window kept saying "Starting installation…", the sentence was only in `deployment.log`, and nothing anywhere said why. Two minutes later a third run found a finished install. The installer's window had also opened with Chrome's "Restore pages?" bubble.

What he asked for (the card): the installer finds the half-done install and finishes it, or says what it found and what to do.

This plan does both: the check says what it found, in the window and in the log; a failed check can be run again with one press, with no restart; a half-done install is finished and not shown as "installed"; an interrupted run keeps its encryption key for the rerun; and the bubble is hidden.

## Root cause (file:line on `b348ebc`; the bug is still there)

The card was seen on `cde98ce`. Between `cde98ce` and `b348ebc` the installer code changed only for the IAM teardown story; `git grep "Cannot select one verified" b348ebc` still hits `cmd/launcher/main.go:466`. Four causes, each proven:

1. **The reason of a failed check is thrown away.** After the project pick the installer looks for an install in the project (`cmd/launcher/main.go:464`, `domains.Select` → `sdkDetector.Detect`). On any error it publishes one fixed sentence and returns (`main.go:465-468`). It does not log the error; every other failure branch of this function calls `deployLog.Errorf`. Six different errors end in that one sentence (planner's probe on a clean export of `b348ebc`, `$P/probe-detect-base-b348ebc.log`): Scaleway refusing the list (`detect.go:48-51`), two containers (`detect.go:52-54`), a failed container read and a failed namespace read (`domain.go:94-104`, which also drop Scaleway's own error), a container of another project (`domain.go:98`, `:105`), an address that is not Scaleway's (`domain.go:108-111`).
2. **The window never hears the result.** The sentence is published as step `install`. The window is still on the picker page, whose script has no event listener at all (`internal/launcher/ui_installer.go:280-413`: no `EventSource`; the click handler `:384-408` only reacts to a failed request). So the button says "Starting installation…" for good (`$P/probe-flow-base-b348ebc.log`: 0 listeners). And the install run exists once per installer (`main.go:350-353`, `sync.Once`), so the only way out is to close the installer and start it again.
3. **An interrupted run saves nothing.** The details a rerun needs (the three database addresses and the encryption key) are saved only after the whole run returned (`internal/launcher/installer_flow.go:68-73`). A run cut off inside the control-plane deploy never gets there (`$P/probe-flow-base-b348ebc.log`: "saves when the control-plane deploy started: 0"). The rerun then makes a new encryption key (`main.go:540-549`: it keeps the old key only when a saved state exists) and `launch.bat resume` has nothing to load.
4. **A half-done control plane is taken for a finished one.** The first deploy boots the control plane on a placeholder address and a second pass sets the real one (`internal/installer/scaleway/container.go:50-57`, `:91-104`). `Detect` reports whatever is configured as the install's address (`detect.go:64-69`) and calls it present (`detect.go:70-76`). A container left on the placeholder, ready or crashed, is therefore shown as "Leorna is installed" with the dead address `https://pending.leorna.invalid` (probe log, cases B and C), and the install is never finished.

**What is not known, said plainly:** the exact error of the hunt's second run. It is nowhere: run 2's `deployment.log` ends with the sentence itself, one second after "Deploy key reused", and has no reason line (hunt `walks/live/deployment-run2.log`, 11 lines); the installer's own output has two lines; the screenshots show the same sentence. That is cause 1 itself. The cloud state should not have changed between run 2 and run 3 (run 1 was dead), so the likeliest reason is a read that Scaleway failed or refused once, right after the new sign-in; a container that was still being created is the second candidate. Both are covered: either gives a named sentence, a log line and "Check again". The live check (AC6) may show which one it is; if "Could not check…" appears there, the log now holds the reason.

Ruled out: the saved install cache (`state.Load`) is not read on this path; the deploy key was reused correctly ("Deploy key reused" is the line before the failure); the teardown hook set just before (`main.go:461`) only stores a function.

## The change

Exact text: `$P/prototype-source.patch` (the source change as one diff against `b348ebc`; `git apply -p1` on a fresh export gives the tested tree) and `$P/tests/` (the nine test files at their repo paths). The builder copies and applies them task by task; nothing has to be designed again.

1. **`internal/installer/scaleway/detect.go`, `domain.go`, `container.go`; `internal/installer/state/state.go`: the detector says what it found.**
   - `Detect` returns a `*DetectError{Kind, Count, Err}` for every failure. `Kind` is one of `DetectUnreadable`, `DetectAmbiguous`, `DetectMismatch`, `DetectEndpoint`; `Err` is the full reason. For the two failed reads the reason now carries Scaleway's own error (`readError{msg, cause}` in `domain.go`: `Error()` is still the same fixed sentence, so the installed page's domain box shows exactly what it showed before; `Unwrap()` gives the provider error to the log).
   - `state.InstallState` gets `Unfinished string` (`json:"-"`, never cached): empty for a finished install or none; otherwise a few plain words saying why the control plane found is not finished.
   - `Detect` sets it in two cases: the container has no public address yet (`Present` stays false, as today), or its `LEORNA_PUBLIC_BASE_URL` is exactly the placeholder (`Present` true). Nothing else marks an install half-done: not the container's status (a finished install is "updating" while the admin console updates it, and may be in "error" for reasons the installer must not paper over) and not a missing public URL.
   - The placeholder becomes one constant, `pendingPublicURL`, used by `container.go` (three places) and `detect.go`.
2. **`internal/launcher/project_check.go` (new) and `events.go`: the check is its own step.** `ProjectCheck` runs the look, publishes what it found as events of the new step `project-check` (with the chosen project and region in two new optional event fields), and returns what the installer does next: show the installed page, run the install, or stop. On a failure it writes the full reason to the deployment log (`ERROR  project-check  …`), publishes the sentence for that kind, and waits for "Check again" (or for the installer to close). A press counts only while a failed check waits; it is never stored for later. The window's sentences:
   - failed read or refusal: "Could not check this project for a Leorna install: Scaleway did not answer or refused. Wait a minute, then press Check again. If this stays, the full reason is in the deployment log (deployment.log)."
   - two or more: "This project holds 2 Leorna control planes and the installer needs exactly one. Delete the extra ones in the Scaleway console (Serverless Containers), then press Check again."
   - another project's: "The Leorna install found does not belong to the chosen project and region. Press Check again. If this stays, close this window and start the installer again."
   - no usable address: "The Leorna install in this project has no web address the installer can use yet. Wait a minute, then press Check again. If this stays, the full reason is in the deployment log (deployment.log)."
   - answers: "Found a Leorna install in this project that did not finish (its control plane was started but never given its public address). Finishing it now." / "… (its control plane has no public address yet). Finishing it now." / "Leorna is already installed in this project." / "No Leorna install in this project yet." / with `launch.bat resume`: "Found the install to resume."
3. **`internal/launcher/server.go` (4 lines) and `project_check_server.go` (new): `POST /install/check-again`.** Same CSRF check as the page's other posts; 204 when a failed check was waiting and now runs again, 409 when none was; never a redirect. It is a route of its own on purpose: it does not go through the project selector, so it does not meet `1k5ntztyunx`'s new rule that a second Install is refused.
4. **`internal/launcher/ui_installer.go`, the picker template only: the page shows the check.** One line in the click handler (`if (again) { checkAgain(); return; }`), one own script block after it, three CSS rules, `role="alert"` on the message box and a new line for the answer. A failed check shows in every picker window (reason, "Check again", the chosen project and region shown and locked), so a reloaded window still has it. The running and passed states show only in the window that pressed, so a second window is never left on a spinner. The page still never navigates itself.
5. **`internal/launcher/installer_flow.go`: save before the control plane deploys.** `Install` saves the state at the start of the `control-plane` step (the step runs only after every other step finished, so the state is whole) and once more after the run when that early save failed. One save per run when it works, as before.
6. **`internal/launcher/chrome.go`:** the window's switches move into one small list, plus `hide-crash-restore-bubble`.
7. **`cmd/launcher/main.go` (wiring, 3 places):** `projectCheck := launcher.NewProjectCheck(broker)` beside the selector; `ProjectCheck: projectCheck` in the server's config; and the block at `:463-468` becomes `existing, next := projectCheck.Run(ctx, launcher.ProjectCheckRun{Chosen: selection, Detect: …domains.Select…, LogError: deployLog.Errorf, LogInfo: deployLog.Info, LogPath: deployLogPath, Resume: resumeMode})`, then `NextStop` → return, `NextShowInstalled` → the existing "show `/installed`" lines, anything else falls through to the existing install path.

Not changed: the provider page, the progress page, the installed page, the project selector (`selector.go`), the legacy `--out` picker, `launch.bat`, the orchestrator, the deployer's logic, any API, OpenAPI, migration, workflow file or dependency. No new package is imported.

Security notes for the builder and reviewers: provider error text can hold request ids and resource ids, so it goes to `deployment.log` only (a local file the admin owns) and never into an event or a page (pinned by AC1 and by `TestSelectedKeepsItsFixedOperatorSentences`). The new route changes no state except waking a waiting check, checks the CSRF token first, and answers a loopback page. The two new event fields carry the chosen project id and region, which the page already lists; the page sets them with `value`, never as HTML. The messages are put on the page with `textContent`.

## What the planner proved (scratch copies of `b348ebc` under `~/.cache/b4-umj-p/`; nothing in any repo or worktree was touched)

- `$P/probe-detect-base-b348ebc.log`, `$P/probe-flow-base-b348ebc.log` (+ the two `zz_probe_*_test.go` files): the four causes on the untouched base.
- `$P/red-base-b348ebc-all-tests.log`: the nine test files alone on `b348ebc`: both packages fail to build (`undefined: ProjectCheck`, `launcherChromeFlags`, `DetectFailure`, …). `$P/red-base-b348ebc-ac4.log`: AC4's file alone on `b348ebc` builds and fails with the reason above.
- `$P/green-prototype-ac-tests.log`: the five AC tests pass by name on the prototype, Chrome set (EXIT=0). `$P/tally-prototype-touched-packages.log` against `$P/tally-base-b348ebc-touched-packages.log`: every touched package passes whole; `internal/launcher` goes from 81 tests to 93, `internal/installer/scaleway` from 83 to 86, nothing else moves, no existing test had to change.
- `$P/prototype-static-checks.log`, `$P/prototype-lint.log`: `gofmt` clean, `go vet` for Linux and Windows, `GOOS=windows go build ./cmd/launcher`, `golangci-lint` 0 issues on the touched packages.
- `$P/deliberate-breaks.py` and `$P/deliberate-breaks-prototype.log`: 28 deliberate breaks of the fix, each caught by the named test with a failure of its own, none by a build error or a timeout of the test binary (list in Task 7). The run is from just before one supporting test file was split in three; no line of code or test body changed after it.
- `$P/replay-tasks.sh` and `$P/replay-tasks.log`: Tasks 1 to 6 replayed on a fresh export of `b348ebc` in the order below, with `git apply --include` per file: each task's tests fail before its source files are applied and pass after, the touched packages pass whole after Tasks 1, 3 and 6 with no test skipped, the race detector is clean on Task 4, and the tree after Task 6 equals the prototype file for file.
- `$P/prototype-shots/`: the four pictures the AC2 test took on the prototype (failed check, reloaded page, passed check, installed page).

## Tasks (in order; test first; one commit a task, each commit builds and passes)

Size: about 45 to 60 minutes of building (the code exists as a tried patch), plus about 45 minutes for the breaks, pictures and gates.

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna/references/gates.md` (the Chrome notes), `leorna/references/evidence-capture.md`, `leorna-control-plane-workflow.md`.

**Task 0. Worktree and tools.** `git -C ~/Leorna/leorna-control-plane worktree add ~/Leorna/1k5ntztyumj-rerun-after-interrupted -b feat/1k5ntztyumj-rerun-after-interrupted b348ebc9f23672e9ba7307bb4e5ddc181878d453` (from `b348ebc`, not `main`; no upstream; never write in `~/Leorna/sprint12-batch3` or the main checkout). Go: `~/.local/leorna-toolchain/go1.27.5/bin` and `~/.local/leorna-toolchain/bin` first on PATH, `GOTOOLCHAIN=local`; do not set `GOFLAGS=-mod=mod` (the repo uses `go.work`). Own scratch `~/.cache/umj-b/` with `TMPDIR=~/.cache/umj-b/t` (short: Chrome needs it). No database: none of the touched packages has a Postgres test. Chrome for the two browser tests, as the planner ran it: `env -u DISPLAY -u WAYLAND_DISPLAY LD_LIBRARY_PATH=$HOME/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu LEORNA_TEST_CHROME_BIN=$HOME/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome go test …`. A command that dies with exit 137 or 143 or "Killed": check earlyoom (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`) before reading it as a result.

In every task: `T=$P/tests`, `S=$P/prototype-source.patch`. "Apply `<files>`" means `git apply -p1 --include='<file>' … $S` for exactly the named files. Commit messages `fix(1k5ntztyumj): …`.

**Task 1. An interrupted run saves its details first (criterion 4).**
- RED: copy `$T/internal/launcher/install_cutoff_ac_test.go` and `install_cutoff_support_test.go`. `go test -count=1 -run '^(TestAC4_InstallCutOffWhileDeployingKeepsItsEncryptionKeyForTheRerun|TestInstallSavesOnceWhenTheControlPlaneDeploys)$' ./internal/launcher/` → both FAIL: "when the control plane started deploying, nothing was saved on the PC yet: no saved install state" and "saved …, want the whole state from before the control plane deployed".
- GREEN: apply `internal/launcher/installer_flow.go`. Same command → ok. Then `go test -count=1 ./internal/launcher/` → ok (the existing `TestInstallSavesStateEvenWhenControlPlaneFails` still sees exactly one save).
- Commit: `fix(1k5ntztyumj): save install details before the control plane deploys`.

**Task 2. Chrome starts without the restore bubble (criterion 5).**
- RED: copy `$T/internal/launcher/chrome_bubble_ac_test.go`. `go test -count=1 -run '^TestAC5_' ./internal/launcher/` → does not build: `undefined: launcherChromeFlags`.
- GREEN: apply `internal/launcher/chrome.go`. Same command → ok.
- Commit: `fix(1k5ntztyumj): start the installer window without Chrome's restore bubble`.

**Task 3. The detector says what it found.**
- RED: copy `$T/internal/installer/scaleway/detect_test.go`. `go test -count=1 ./internal/installer/scaleway/` → does not build: `undefined: pendingPublicURL`, `DetectFailure`, `st.Unfinished`.
- GREEN: apply `internal/installer/state/state.go`, `internal/installer/scaleway/domain.go`, `detect.go`, `container.go`. `go test -count=1 ./internal/installer/... ./internal/launcher/ ./cmd/launcher/` → ok; the three new tests are `TestDetectMarksOnlyTheInstallersPlaceholderAsUnfinished`, `TestDetectErrorsCarryTheirKindAndTheProvidersReason`, `TestSelectedKeepsItsFixedOperatorSentences`.
- Commit: `fix(1k5ntztyumj): detector names why it cannot select an install and marks a half-done one`.

**Task 4. The project check (criteria 1 and 3).**
- RED: copy `$T/internal/launcher/project_check_fake_test.go`, `project_check_ac_test.go`, `project_check_test.go`. `go test -count=1 -run 'ProjectCheck|^TestAC1_|^TestAC3_' ./internal/launcher/` → does not build: `undefined: ProjectCheck`, `ProjectCheckStep`, `NextStop`.
- GREEN: apply `internal/launcher/events.go`, `internal/launcher/project_check.go`. Same command → ok: `TestAC1_FailedProjectCheckShowsItsCauseAndLogsTheFullReason`, `TestAC3_HalfDoneControlPlaneIsFinishedNotShownAsInstalled`, `TestProjectCheckAgainCountsOnlyWhileAFailedCheckWaits`, `TestProjectCheckResumeRedeploysAnInstallThatIsThere`, `TestProjectCheckStopsQuietlyWhenTheInstallerCloses`. Run them once with `-race` too.
- Commit: `fix(1k5ntztyumj): project check says what it found and can be run again`.

**Task 5. The picker shows the check; Check again (criterion 2).**
- RED: copy `$T/internal/launcher/project_check_page_test.go`, `project_check_browser_test.go`. With the Chrome variables, `go test -count=1 -run '^(TestAC2_CheckAgainAfterAFailedCheckContinuesInTheSameWindow|TestPickerSecondWindowShowsAFailedCheckButIsNeverLeftSpinning|TestCheckAgainRouteNeedsTheTokenAndAWaitingCheck|TestPickerPageShowsTheProjectCheck)$' ./internal/launcher/` → does not build: `unknown field ProjectCheck in struct literal of type InstallerServerConfig`.
- GREEN: apply `internal/launcher/server.go`, `internal/launcher/project_check_server.go`, `internal/launcher/ui_installer.go`. Same command with `-v` → four `--- PASS`, no SKIP. Run the AC2 test 10 times in a row (`-count=10`): 10 passes (its waits allow 30 s each; on a loaded machine a run takes up to 40 s).
- Commit: `fix(1k5ntztyumj): picker shows the project check and offers Check again`.

**Task 6. Wire it into the installer.** Apply `cmd/launcher/main.go`. This closure cannot be driven by a test without a real Scaleway sign-in (it starts at the sign-in capture), so this task has no test of its own; said plainly, it is proven by review, by the build, and by AC6. Checks: `go build ./...`; `go vet ./cmd/launcher/ ./internal/launcher/ ./internal/installer/...`; `GOOS=windows GOARCH=amd64 go vet` on the same packages and `GOOS=windows GOARCH=amd64 go build -o /dev/null ./cmd/launcher/`; `git grep -n "Cannot select one verified" -- cmd internal` → no hit; `go test -count=1 ./cmd/launcher/ ./internal/launcher/ ./internal/installer/...` → ok. Read the diff of `main.go` against the three places named under "The change", point 7: nothing else may differ. Commit: `fix(1k5ntztyumj): installer runs the project check before installing`.

**Task 7. Deliberate breaks, pictures, gates** (`mutation-testing-discipline`: the check decides between "show", "install" and "stop", and keeps provider text out of the window).
- Breaks, in a `git archive HEAD` copy under the builder's scratch, never in the worktree, with the Chrome variables: `python3 $P/deliberate-breaks.py <copy> <scratch> 1 10`, then `11 19`, then `20 28` (three parts so each stays under 10 minutes; run each under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`). Each part must end "N of N deliberate breaks caught". The 28: the failure is not logged; a kind gets the generic sentence; provider words reach the window; a read loses the provider's words (2); the placeholder counts as finished; a container with no address counts as no install; half-done is read from the status; a half-done install is shown as installed; the half-done note is not logged; state is saved only after the run, or before the wrong step; Chrome lacks the switch, or has it false; the page does not listen; the button keeps spinning; the message stays hidden; the boxes stay changeable; Check again sends Install instead; the answer is not shown; a reloaded page is not told the project; the route answers without running the check; a double press is kept; the route skips the token; a second window is left spinning; the count of control planes is lost; the installed page's fixed sentence gains provider text; a failed early save is never retried. Add a break for anything written differently from the prototype. Save the three logs in `<evidence>/builder/`. No commit.
- Pictures, into `<evidence>/builder/` (see "Pictures").
- Gates on the final head, each into `<evidence>/builder/gates-<sha7>/` with an `EXIT=` line: `make check` (needs `LEORNA_TEST_DATABASE_URL` and the `leorna-test-pg` container; this story has no Postgres test, the full gate still runs once), `make lint audit`, `scripts/test-module-add.sh`, the Windows vet and build of Task 6, and the launcher's tests once more with Chrome set (so the two browser tests are in the receipt, not skipped). If Docker is down, say so and run everything that needs no database; the combine agent runs the full gates once on the combined head anyway.
- Stop at `ready-for-review`. Never push. Nothing is posted.

**Task 8. Docs and records (last).**
- `internal/installer/README.md`: one new section before "## Live testing", `## Starting again after an interrupted install`, in plain words: the installer checks the chosen project before it installs; what each of the four failure sentences means and that "Check again" runs the check again; an install that did not finish is finished, and how the installer tells (the placeholder address, or no address yet); the install details are saved on the PC when the control plane starts deploying, so the rerun keeps the encryption key and `launch.bat resume` works after a cut-off run; the full reason of a failed check is the `ERROR  project-check` line in `deployment.log`. No other doc file: `1k5ntztyumc`'s plan asks siblings to keep out of `README.md`, `cmd/launcher/README.md` and `docs/`.
- Commit: `docs(1k5ntztyumj): installer README on starting again after an interrupted install`.
- Shared notes (the finisher, lessons-only rule): `leorna-workflow.md` story state. `delivery/stories.json` is not touched by the builder.

## Touched files

Source, changed (10): `cmd/launcher/main.go` (3 places), `internal/launcher/installer_flow.go` (`Install`, new helper `beforeStep`), `internal/launcher/chrome.go` (`ChromeAllocatorOptions`, new `launcherChromeFlags`), `internal/launcher/events.go` (2 fields on `Event`), `internal/launcher/server.go` (4 lines: config field, struct field, assignment, one `register…` call), `internal/launcher/ui_installer.go` (`installerSelectTemplate` only), `internal/installer/state/state.go` (1 field), `internal/installer/scaleway/detect.go` (`Detect`, new error type), `internal/installer/scaleway/domain.go` (`selected`'s three error returns), `internal/installer/scaleway/container.go` (3 literals → the constant).
Source, new (2): `internal/launcher/project_check.go`, `internal/launcher/project_check_server.go`.
Tests, new (9): `internal/launcher/install_cutoff_ac_test.go`, `install_cutoff_support_test.go`, `chrome_bubble_ac_test.go`, `project_check_fake_test.go`, `project_check_ac_test.go`, `project_check_test.go`, `project_check_page_test.go`, `project_check_browser_test.go`; `internal/installer/scaleway/detect_test.go`.
Docs: `internal/installer/README.md`.
Not touched: `internal/launcher/selector.go`, every existing test file, `README.md`, `cmd/launcher/README.md`, `docs/`, `launch.bat`, `.github/`, `contracts/`, migrations, `go.mod`, `delivery/stories.json` (the batch finisher's), the client repo, `deploy/local/`.

## Pictures (one per criterion; `<evidence>/builder/`)

No banner or label is added to any picture. No address bar, domain, tenant id, key, token or email may be visible; open every picture before it is listed. The project id in the page pictures is the test's fake (`22222222-…`).

| Picture | Of what |
| --- | --- |
| `ac1-failed-check-reasons.png` | terminal capture of the AC1 test's `-v` run as it runs: the five causes, each with the window's sentence and the log line, the PASS and exit lines |
| `ac2-1-check-failed.png`, `ac2-2-reloaded-still-check-again.png`, `ac2-3-check-again-passed.png`, `ac2-4-installed.png` | the page itself, written by the AC2 test (`LEORNA_INSTALLER_EVIDENCE_DIR=<evidence>/builder`) |
| `ac3-half-done-finished.png` | terminal capture of the AC3 test's `-v` run: the seven cases with the window's sentence each |
| `ac4-cut-off-keeps-key.png` | terminal capture of the AC4 test's `-v` run |
| `ac5-chrome-switch.png` | terminal capture of the AC5 test's `-v` run |
| (criterion 6) | Justin's word in `<evidence>/live/ac6.json`; a picture only if he wants one for ClickUp, cropped to the page's card with the "Project ID" line and the address bar cut off |

## Checks beyond tests

Agents never click in Justin's installer window, never start a real install or delete, and never call a real cloud API. No agent step of this story contacts a server; the Sprint 12 address file is not read by any role.

- **The local chain (agents, WSL).** The real installer cannot be run past its first page by an agent: it opens a visible Chrome and needs a real Scaleway sign-in. The nearest runnable thing is what the AC2 test is: the installer's own server (`launcher.NewInstallerServer`, the code `cmd/launcher` serves), its real picker page in headless Chrome on a scratch profile, the real project check and the real Scaleway detector, with Scaleway replaced by a fake API on 127.0.0.1. Steps and expected results are AC2's Verify line. The second browser test does the same with two windows: both show a failed check; after Check again in the first, the second is a plain picker again.
- **Windows (agents).** `GOOS=windows` vet and build of the installer from the branch (Task 6). As a check, not a criterion (say "not run" with the reason if Windows Chrome is missing or the run is refused): build the launcher's test binary for Windows into a Windows temp folder of the role's own and run `-test.run "^TestAC2_CheckAgainAfterAFailedCheckContinuesInTheSameWindow$" -test.v` through `powershell.exe` with `LEORNA_TEST_CHROME_BIN` set to the installed `chrome.exe`. It starts its own headless Chrome on a fresh temp profile and never touches the installer's window, its `chrome-profile` folder or any `.dpapi` file.
- **On the combined head.** The reviewer of this story reruns Task 5's and Task 7's commands there and reads the picker's combined script: `1k5ntztyunx`, `1k5ntztyumy` and this story all work in it (see Overlap).

### The live check (AC6, Justin only; Q5 A)

When: in the batch's one live sitting, after `1k5ntztyumy`'s look at the picker (its step ends without pressing Install). Needs: a Scaleway project with no Leorna in it (not the Sprint 12 server's project). About 15 minutes; it creates a real, small install and ends with his own delete.
1. The main session uses the installer built from the combined head for `1k5ntztyumy`'s check (same file, same SHA-256) and starts it with **a copy of the usual start script that differs in exactly these settings**, checking first that no other installer runs:
   - `LEORNA_INSTALL_STATE` = a new file of this check's own (for example `installer\install-state-umj-check.dpapi`). **Never the Sprint 12 server's file**: the installer keeps one saved install per file, so a real install into another project would replace the saved details every Sprint 12 redeploy needs.
   - `LEORNA_DEPLOY_LOG` = a log of this check's own (for example `logs\deployment-umj-check.log`).
   - no `LEORNA_RESUME`; image: the prebuilt image of GitHub `main` at that time (check the tag exists first), since the installer is what is checked here, not the server.
   - the Chrome profile and the key cache stay the usual ones (so no new sign-in, and keys are reused).
   Before starting, the main session reads the last Sprint 12 redeploy's log line for the directory key ("Directory key reused" or "minted", no ids printed). That key is one for the whole Scaleway organisation and the Sprint 12 server uses it too; the installer reuses the cached one when it has more than a day left (`internal/cloud/scaleway/iam_ensure.go:52`, `:85`) and otherwise replaces it, which would leave the Sprint 12 server's Teams people picker on workspace users until its next redeploy. If the line of this check's first run says "minted", say so to Justin and plan one Sprint 12 redeploy after the check.
2. Justin: **Access Leorna** → **Scaleway** → sign in if asked → on "Where should Leorna live?" choose the empty project → **Install Leorna**. The tiles page opens.
3. He waits until the **Control plane** tile says "In progress" (about 5 to 7 minutes: the databases come first). Then he stops the installer hard: Task Manager → Details → right-click `leorna-installer.exe` → **End process tree**. The installer's window disappears with it (that is the hard stop of Chrome that brings the bubble). If the window is still there, he closes it with its X; step 5 can then not be judged and is recorded as "bubble not checked", and the rest of the check still counts.
4. The main session starts the installer again with the same script (same saved-state file, so the rerun finds what the first run saved).
5. He should see: the installer's window opens on its welcome page with **no** "Restore pages?" bubble.
6. He does step 2 again with the **same** project.
7. He should see, within about 10 seconds, under the button: "Found a Leorna install in this project that did not finish (…). Finishing it now." and then the tiles page. (If Scaleway did not yet have the control plane when it was stopped, the line is "No Leorna install in this project yet." and the tiles page opens: also right.) Never "Cannot select one verified installation", and never a button stuck on "Starting installation…".
   If instead a red sentence and **Check again** appear: he waits a minute and presses it. That is the fix working, and `deployment.log` now holds the reason; the main session reads only that one `ERROR  project-check` line (ids cut to 4 characters in anything it writes).
8. On the tiles page the parts made by the first run say "Reused existing"; **Control plane** finishes; the window opens the new server's setup page.
9. The main session reads `deployment.log` (never printing an address or id): it holds `project check: Found a Leorna install … Finishing it now.` (or no such line in the "not yet" case) and `full install: keeping the encryption key of the previous install in this project`.
10. Justin deletes the test install: start the installer once more, same project → "Leorna is installed" → **Delete instance** (his own clicks, as always). The delete leaves the organisation's directory key alone (`internal/installer/scaleway/iam_cleanup.go:18`). The check's own saved-state file and log stay on the PC; nothing of the Sprint 12 server was touched.
11. He says what he saw; the main session writes it to `<evidence>/live/ac6.json` with the time and the installer's SHA-256.

## Pipeline and timing (Justin, 2026-12-14)

Full pipeline, batch method (`feature-dispatch/references/batch-combine.md`). The builder builds test first on `feat/1k5ntztyumj-rerun-after-interrupted` from `b348ebc` and stops at `ready-for-review` after Task 8; its tests, breaks, pictures and gates are part of the build. **No reviewer, verifier or auditor runs, and nothing is tested beyond the builder's own checks, until the batch-3 PR has merged and the seven batch-4 branches are combined into one branch.** Then, on the combined head: the combine agent runs the full gates once and this story's tests by exact name; this story gets its own round-1 reviewer, fix loop, verifier and blind auditor; `ac-check.sh` with base = the new `main`; one live sitting for the batch (AC6 here); one PR for the seven.

For the checks on the combined head:
- Old-code run of criterion 4: copy only `internal/launcher/install_cutoff_ac_test.go` onto the base: it builds and fails. Old-code run of criteria 1, 2, 3 and 5: their test files name the fix's new symbols and do not build on the base, which counts as failing on old code (`ac-verification.md`).
- The AC2 test and the second-window test need the Chrome variables of Task 0 in both runs; a SKIP is not a result.
- The verifier's and auditor's pictures and logs go into their own folders under `<evidence>/`.

## Done bar

- Every agent-run criterion has its named test passing on the combined, reviewed head, with its picture; AC6 is owed to Justin and named so at the hand-over.
- CI on the PR: "Go quality gates" green (the Chrome tests skip there, as the repo's other Chrome tests do: CI does not set `LEORNA_TEST_CHROME_BIN`).
- Delivery gate (`delivery/README.md`): the batch finisher appends, last in `delivery/stories.json`, `"1k5ntztyumj": {"name": "Installer rerun after an interrupted install says what it found and finishes it", "prs": {"LeornaAI/leorna-control-plane": [<PR number>]}}` once the PR exists (as text, earlier entries unchanged by value); `python3 -m unittest discover -s scripts -p 'test_story_shippable.py'` passes; after the merge and main's push CI, `python3 scripts/check-story-shippable.py 1k5ntztyumj` passes.
- The builder never pushes. Nothing is posted to ClickUp or GitHub unasked: "push", "make a PR" and "post" are Justin's words, each for itself; the ClickUp comment goes up only after the merge.
- Closing comment draft (`clickup-evidence.md` format; the finisher fills the facts):

```
✅ Merged and done — Bug: installer rerun after an interrupted install stops with "Cannot select one verified installation" and no reason (1k5ntztyumj)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): before installing, the installer now checks the chosen project and says what it found. A failed check names its cause and offers "Check again" in the same window; the full reason goes to deployment.log. An install that did not finish is finished, not shown as installed. An interrupted run keeps its encryption key for the rerun. Chrome's "Restore pages?" bubble is hidden.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| A failed check shows its cause (four sentences) and logs the full reason | `TestAC1_FailedProjectCheckShowsItsCauseAndLogsTheFullReason` + ac1-failed-check-reasons.png | ✅ |
| "Check again" in the same window goes on once Scaleway answers; a reload keeps the state | `TestAC2_CheckAgainAfterAFailedCheckContinuesInTheSameWindow` + ac2-1…ac2-4 .png | ✅ |
| A half-done control plane is finished, not shown as installed | `TestAC3_HalfDoneControlPlaneIsFinishedNotShownAsInstalled` + ac3-half-done-finished.png | ✅ |
| A cut-off install keeps its encryption key for the rerun | `TestAC4_InstallCutOffWhileDeployingKeepsItsEncryptionKeyForTheRerun` + ac4-cut-off-keeps-key.png | ✅ |
| The installer starts Chrome with the restore-bubble switch | `TestAC5_InstallerWindowStartsWithChromesRestorePagesBubbleHidden` + ac5-chrome-switch.png | ✅ |
| Real install stopped hard, started again, finishes | Justin's live run, <date> | <✅ / owed> |
- Gates on <sha7>: make check ✅ · lint 0 ✅ · audit ✅ · Windows vet and build ✅ (gates-<sha7>.png)
- CI on merge: Go quality gates ✅ — <Actions run URL>
- Live run (<date>, the batch's installer on Justin's desktop, a project with no Leorna): <what was seen>.

NOT VERIFIED
- <honest list, or "nothing left">; the exact reason of the hunt's second run is not known (nothing recorded it: that was the bug).
```

## Overlap and merge order (for the combine step)

Saved and read when this plan was finished (2026-12-14 20:21 UTC): `1k5ntztyunx`, `1k5ntztyumy`, `1k5ntztyumu`, `1k5ntztyumn`, `1k5ntztyumc`. Not saved yet: `1k5ntztyumg`; its row is from its card and the others' notes, and the combine agent rereads it against that plan. **With `b348ebc` (batch 3): nothing in common** (it changed `internal/web`, `README.md` and one doc).

| Sibling | Where it meets this story | What to do |
| --- | --- | --- |
| `1k5ntztyunx` second window (plan read) | (1) the picker's click handler in `installerSelectTemplate`; (2) behaviour: its selector refuses every Install after the first with 409 | (1) This story adds one line at the top of that handler, right after `if (started) { return; }`: `if (again) { checkAgain(); return; }`, and one own block after the handler. Its edit is lower, in the request's answer. On a text conflict keep both sides whole. Its 409 branch must put `started` back to false (its AC2 needs that anyway): this story's script reads `started` as "this window pressed". (2) No clash by design: Check again posts to its own route, `/install/check-again`, never to `/install/select`. After the combine run both stories' Chrome tests; expected on the real installer: a second window that presses Install gets its sentence; a failed check then shows "Check again" in both windows. |
| `1k5ntztyumy` project picker (plan read) | the same template (its own script block above, CSS, the Project field, `disabled` on the button), `server.go` (`handleInstallSelect…`), one line in `cmd/launcher/main.go` after `selector.Offer(projects)` | Different places in every file; this story's `main.go` places are 100 lines away from its line. Behaviour that meets: (a) its picker starts with nothing chosen and Install off: this story's browser tests choose the project by id with a `change` event before pressing, and offer the projects they post, so they hold; (b) when a failed check shows in a reloaded window, this story sets the Project box to the chosen project and fires `change`, so its "Project ID" line and its button state follow; (c) its line "Leorna is already installed in this project. The installer will not install a second copy." can stand beside this story's "… did not finish … Finishing it now." for a half-done project: both are true (no second copy is made; the first is finished). If the combine reviewer finds the pair confusing, the fix is in its marking (a half-done project could read "Leorna install not finished"), using `InstallState.Unfinished`'s rule; not required. |
| `1k5ntztyumg` stopped install, retry (plan not saved) | `events.go`, the progress page, maybe how the install run is started again in `main.go` | (a) This story adds two fields at the end of `Event`; keep both sides' fields. (b) Its "stopped" banner must not react to step `project-check`: after a failed check and a good one the event log holds a `project-check` error followed by `done`, and the log is replayed to every new page. This story's events use only that step; the progress page ignores steps it has no tile for today. (c) If it lets the install run start again without a restart, `ProjectCheck.Run` is safe to call again (it drops a press left from a closed run), and the old `:463-468` block it may have wrapped is this story's `projectCheck.Run(…)` block. |
| `1k5ntztyumn` installed page (plan read) | `internal/installer/README.md` (it adds one paragraph); `ui_installer.go` in another template | Keep both README texts. A half-done install is no longer sent to its page, so its phase words never have to describe the placeholder address. |
| `1k5ntztyumu` provider labels (plan read) | `ui_installer.go`, another template | Nothing shared. |
| `1k5ntztyumc` README (plan read) | no file in common; its tests read the picker's words "Where should Leorna live?", "Project", "Region", "Install Leorna" | All four stay as they are when the page loads ("Check again" appears only after a failed check). At the combine, two sentences of its `docs/install.md` want one addition each, in its words: under "Come back to it later", that an install which did not finish is finished and not shown as installed; under "If a step fails", that a failed check of the project shows its reason and a "Check again" button. |
| all | `delivery/stories.json` | Not touched by any builder. |

New names in package `launcher` (a same-named helper in a sibling breaks the combined build with no text conflict: run `go vet ./internal/launcher/` after each merge): `ProjectCheck`, `ProjectCheckRun`, `ProjectCheckStep`, `NextStep`, `NextStop`, `NextShowInstalled`, `NextInstall`, `NewProjectCheck`, `failureMessage`, `beforeStep`, `chromeFlag`, `launcherChromeFlags`; in tests: `fakeProject`, `newFakeProject`, `fakeControlPlane`, `realProjectCheck`, `checkEvents`, `runUntilClosed`, `pickerRig`, `newPickerRig`, the `picker…` constants, `plainSealer`, `cutOffControlPlane`, `readyDatabases`. In package `scaleway`: `DetectError`, `DetectFailure`, the four `Detect…` kinds, `detectFailure`, `readError`, `errNoGeneratedEndpoint`, `pendingPublicURL`; in tests: `detectFake`.

**Suggested order** (the one the saved plans agree on): `1k5ntztyumu`, `1k5ntztyumn`, `1k5ntztyumy`, `1k5ntztyunx`, **this story**, `1k5ntztyumg`, `1k5ntztyumc` last. This story goes after `1k5ntztyunx` so the one shared handler is merged with its change already in place. After the last merge the combine agent runs this story's five AC tests and ten supporting tests (seven in `internal/launcher`, three in `internal/installer/scaleway`) by exact name with the Chrome variables, and `1k5ntztyunx`'s two.

## Skills

Planner: `leorna`, `engineering-best-practices`, `implementation-planning`, `systematic-debugging`. Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, plus `security-best-practices` (provider text and a new POST route; it has no "Mandatory Validation and Agent Defect Loop" section) and `ux-frontend-workbench` for the page's wording and states (none either). Reviewers: `requesting-code-review`, `code-review-practice`, `security-best-practices`. Fixers: `receiving-code-review`, `test-driven-development`. No migration, API or tenant code is touched, so `backend-data-migrations`, `api-contract-drift-guard` and `multi-tenant-auth-management` do not apply.

## Choices and assumptions

- The check is a new event step, `project-check`, so the progress page (no tile for it) ignores it and old pages do not change.
- Only the installer's own placeholder address marks a half-done install. A container in "error" on its real address is a finished install with a problem: it is shown as installed, where the admin can see it and delete it.
- A different project after a failed check needs a new installer run (the deploy key and the check belong to the first choice); the page locks both boxes to say so.
- No automatic retry: one failed check, one sentence, one press. It keeps the installer from hammering Scaleway and keeps the admin in charge.
- The message names `deployment.log` by the path the installer writes it to (default `deployment.log` in its start folder).
- Q3 A adds no code: with nothing saved, the installer makes a new encryption key exactly as it does today. In dev mode the server seals its first secret only when an admin first signs in, and nobody can have signed in to a server that never got its address.

## Risks

- **`main.go` has no test.** Its three edits are small and reviewed, and AC6 proves them live. If Justin picks Q5 B, that proof is review only.
- **Real Scaleway may leave a cut-off control plane in a shape the fake does not have** (for example the real address already written while an old revision still runs: Scaleway's update and redeploy are two calls, and the installer was stopped between them). Such an install is shown as installed, as today; the admin can delete it from that page. AC6 shows what real Scaleway does in the common case.
- **`--hide-crash-restore-bubble` is Chrome's own switch** (present in the Chrome build on this machine); a future Chrome could drop it. Then the bubble is back and nothing else breaks. Only AC6 proves the bubble is gone.
- **A second window that itself presses Check again** stays on "Continuing…" after the check passes, because the installer moves only its own window. It needs a failed check and a deliberate press in the other window; left as it is.
- **The AC2 test waits up to 30 s per state.** On a very loaded desktop (load above 60 was seen while planning) one run took 40 s; it did not fail. If it ever times out under load, rerun it alone before reading it as a failure.
- **The live check runs beside the real Sprint 12 server.** It is a second real install from the same PC and Scaleway organisation. The plan keeps the two apart (own saved-state file and log, another project) and names the one thing they share, the organisation's directory key, with what to check first (live check, step 1). A start script that forgets the own saved-state file would replace the Sprint 12 server's saved details: the main session shows Justin the three changed lines of the script before starting.
- **The combine with `1k5ntztyunx`** is the one place with a likely text conflict (one line each in the same handler); the rule is in Overlap.

## Other things found (not folded in)

- `NewDeployLog` empties `deployment.log` on every start (`internal/launcher/deploylog.go:22`, `os.Create`). The log of the interrupted run is gone as soon as the installer is started again, which is exactly when support would want it. Small fix (append, or keep the previous file as `deployment.previous.log`); own card.
- Between pressing Install and the tiles page, the picker shows nothing for the other early failures either (making the deploy key, building the Scaleway clients, a sign-in that ran out): they publish under steps `mint-deploy` and `install`, which the picker does not show. Only the project check is fixed here.
- The installer keeps **one** saved install per PC (one file, `savedstate.DefaultPath`, `internal/installer/savedstate/savedstate.go:107-116`). An install into a second project replaces the first project's saved details, including its encryption key. `launch.bat resume` for the first project is then refused, and a later full install into it (after a half-done state) would make a new key. Not new with this story (the save after the run did the same), but it now matters in one more case. A file per project would fix it; own card.
- `redeployExisting` keeps the placeholder address when the settled container has no address at all (`container.go:163-168`) and then reports the install as done with that address. With this fix the next installer run calls it half-done and finishes it; without a rerun the admin has a dead link. Rare (Scaleway gives the address at creation).
- The hunt's screenshot masks hide every address, so its pictures cannot show whether a page held the placeholder address; the raw logs had to be read instead.
- A rerun after an interruption **before** the control plane existed (databases only) already works by reuse; it was not re-proven here beyond the "No Leorna install in this project yet." path.

## Skill lessons

In the planner's report (`skill_lessons`). None changes this plan.
