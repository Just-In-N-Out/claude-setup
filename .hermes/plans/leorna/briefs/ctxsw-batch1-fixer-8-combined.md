# FIXER brief: ctxsw-batch1, two P2s and the load-timed tests on d026637 (stories jhu, jhv) — leorna-client

**Role:** FIXER 8. **Model/effort:** Opus 5.6, high. Work in `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1` (branch `feat/1k5ntzu0jhu-ctxsw-batch1`), head `d0266371f0e55a5b0b87474860375864b61dadf9`, story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Only you write to it now. Plans: `/home/justin/.hermes/plans/leorna/evidence/<id>/plan-approved.md`; Justin's readings: `justin-decisions.md` beside each.
**Scratch:** `~/.cache/cb-f8/` for clones and build files (`GOTMPDIR`), `/tmp/cbf8` for test files (`TMPDIR`, in memory: tests timed on disk syncs failed today). Windows: `%TEMP%\cb-f8`. Delete all three at the end. `~/.cache/cb-f7/` is the last fixer's leftover (its owner is done): copy `bin/gates-third.sh` if you want it, look at what else is there, then delete that folder too.
**Evidence:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/fixer-8-combined/` and `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-8-combined/`.

## Fix (verify each finding yourself first; `receiving-code-review`)
Full text: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-12/review.json` and `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-10/review.json`.

**Product, test first**
1. **R10-1 (P2, jhv):** a usage-limit offer is lost for good when saving it fails once, because the watch has already marked the line as read (`chatupload/limits/watch.go:182`, `:138-144`). After the fix, a failed save is tried again at the next look and gives exactly one offer and one notification, never two, also when a new limit line arrives in between. Say in the report what happens when the helper restarts between the failed save and the next look. Then look at `Book.save` (`book.go`): on Windows the rename is tried once. Prove natively on Windows (scratch folder, no real Leorna places) whether an open reader or `os.ReadFile` in a loop makes that rename fail; if it does, retry it for a short bounded time.
2. **R12-1 (P2, jhu):** after the hook is turned off and on, the page (`chatupload/toolhooks/switch.go:505`) and the switch (`chatupload/terminal_pick.go:150`) say Codex never ran the hook and must trust it, which is false when Codex already trusts that line. Make both texts true in both cases: Codex not asked yet, and Codex already trusting it. The row's meaning stays plan D6 ("no chat noted"), forgetting the open terminals stays (AC3), and every sentence the approved ACs quote stays word for word. If a quoted sentence is itself the false one, stop on that item and give me the exact old and proposed wording: it is Justin's call. Plain words, no jargon.

**Tests only**
3. **R12-3:** AC2's and AC3's page tests wait for the signed-in state before the first click (the reviewer proved `#logout-button:not([hidden])`). Look for the same pattern in the other page tests of the three stories.
4. **R10-2:** `TestBookThreeWritersLoseNothing` waits for all three writers before it reads their output or fails. Keep its strength: it must still catch a lost write.
5. **`TestAC8HelperHandsOverToTheUpdatedProgram`** (older code, 1k5ntzu0b0p): wait for the "started" log line before the stop signal, as `handOverOnce` does in the same file. The reviewer showed why with a 1.5 s pause in the settings open.
6. **R12-4, R12-5, R10-3, R10-4:** close these four gaps inside the AC's own test. The blind auditors don't accept a sibling test's kill.

**Not yours:** R12-2 (the "always takes the chat" sentence is in the approved plan: Justin decides), and everything in `follow-ups.md`.

## Do
- **RED then GREEN per item.** For 3 and 5, RED is the injected delay failing the old test, GREEN the same delay passing. For 1 and 2 add one mutant each that puts the bug back. Mutants run through `-overlay`, never by editing the worktree, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
- **Commits:** one per story and kind (`fix(<id>): …`, `test(<id>): …`); identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder), never CLAUDE.md.
- **Gates on the new head:** `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks over your commits, every changed test alone by exact name (native ones included: any changed AC test that runs on Windows, plus the limits package).
- **The full `make check`, in two stages.** Two builders share this PC, and their load broke this gate twice today. When everything else is green, STOP and return with `status: needs-quiet-slot` and the exact command. I hold the other agents, then resume you to run it. If a test fails in the quiet slot, treat it as a real finding.
- **Speed:** split slow work into independent lanes and run them side by side in your own `git clone --shared` copies, at most 1 ClickHouse/MongoDB pair and 1 heavy suite at a time. Skip no test or gate for speed. Before starting anything heavy, a check that STOPS the command must pass: Windows commit under 48 GB in `/mnt/c/Users/Admin/crashlog/windows-<date>.log` (a working gate script: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh`).

## Native Windows runs
First the fail-closed check (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-5-combined/bin/appgone.sh`) that `leorna-client.exe` isn't running, and `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-7-combined/bin/health.sh` (exit 0) that Windows isn't stalling. Build and run recipe: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-7-combined/bin/`. Never run a real release build of the app on Windows, and never a mutant of `main.go` whose helper branch doesn't exit. `win-state.py` snap/diff SAME, scratch keys 0 left (`~/.claude/skills/leorna/references/gates.md`). Don't touch `%TEMP%\cb-show`, `~/.cache/cb1-wl`, `%APPDATA%\Leorna`, `%LOCALAPPDATA%\Leorna` or Leorna's saved sign-in: those are Justin's.

## Skills (load all, and say so)
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `systematic-debugging`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Never push, open a PR, rebase, bring in `main`, or touch other branches. Never touch the live server, Justin's real `~/.claude`/`~/.codex` (count only; never run `claude`/`codex`, not even `--version`, with the real HOME), sign-in, PATH, Run key, Startup folder, Notifications settings or Credential Manager. No `.github/`. Stop every process you start, and only those. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status: ready-for-review|needs-quiet-slot|stopped, head, commits[], fixed[{finding, test, red, green, mutants}], disputed[], wording_changes[{file_line, old, new}], windows_rename_result, gates[{name, exit}], windows_state, found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
