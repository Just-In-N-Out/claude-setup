# FIXER brief: ctxsw-batch1, every blind-audit gap on bacd80c (stories jjv, jhu, jhv) — leorna-client

**Role:** FIXER. **Model/effort:** Opus 5.6, high. Work in `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1` (branch `feat/1k5ntzu0jhu-ctxsw-batch1`), head `bacd80cc82b8d5034770bae58b9d228e05a2add4`, story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Only you write to it now. Scratch `~/.cache/cb-f7/` (literal; TMPDIR `~/.cache/cb-f7/t`), Windows `%TEMP%\cb-f7`; delete both at the end. Plans: `/home/justin/.hermes/plans/leorna/evidence/<id>/plan-approved.md`; Justin's readings: `justin-decisions.md` beside each.
**Evidence, one folder per story:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/fixer-4-combined/`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/fixer-6-combined/`, `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-7-combined/`.

## What is wrong
Three blind auditors on this head found the product correct everywhere, and 12 ACs whose **own cited test** misses a mutant of one of the AC's clauses. An assertion counts only inside the test the AC names; a sibling test's kill does not. Verify each gap first, then fix the test. Expect test files only. If a clause can't be proven without a product change, keep it behaviour-neutral and as small as possible, and show the diff. If you find that the product really breaks an AC, say so first in your report.

### 1k5ntzu0jjv — `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/auditor-5/` (`ac.json`, `mutants/`; ready edits `P1`, `P3`, `P4` at the end of `bin/mutants.py`)
- **AC1, AC3:** rows are counted through `store.chatRows`, which skips private-mark rows. Count with plain SQL. Kills: ac1-row-mark, ac3-row-mark.
- **AC4:** compare the whole visible text of `#chat-uploads` (with "Add older chats" open, and with folder A's chats open) and `#chat-waiting`, with and without the helper threads. Kills: ac4-folder-b-waiting, ac4-waiting-line, ac4-older-age.

### 1k5ntzu0jhu — `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/auditor-3/` (`ac.json`, `mutants/`, `mutants/verdicts-all-runs.txt`; working probe tests in `probe/`)
Move the probe's assertions into each AC's own test:
- **AC2:** rows read per `.hook-place[data-place=…]` section, and no bridge call but `TerminalHookSet [true]` or one without arguments. Kills: A2-group, A2-swap, A2-order, A2-sends.
- **AC3:** a Codex file Leorna made and the user then edited, and a settings file with no hooks key. Kills: A3-madeedited, A3-madekeys.
- **AC4:** hash every file under the scratch root before and after the old-card click; read the "Keep it off" label. Kills: M8-notes, M8-at, A4-old-offon, A4-old-touch, A4-label.
- **AC5:** the first switch's whole output is the tip line plus story 3's output. Kills: M10-other-words.
- **AC6:** read the words "Add it again" and "Check again"; a Codex case with `[features] hooks = false`. Kills: A6-label, A6-label-empty, A6-refresh-label, A6-mutedcodex.
- **AC7:** Codex's refused row shows its own file and line. Kills: A7-codexitem, A7-codexnone.
- **AC8 (native Windows):** the state file is the same before and after a refused "on". Kills: A8-noexe-state, natively in AC8's own test.

### 1k5ntzu0jhv — `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/auditor-3/` (`ac.json`, `mutants/`)
- **AC6:** read the card through `run.appView()` and build the notification and toast from `run.notified[0]` (`mutants/fix6-*.log`). Kills: a6-card-title, a6-title-memory2.
- **AC10 (native Windows; Justin: "Fix it with the rest"):** also start the real `main` test build the way Windows does, with no standard handles, on a "Not now" link, and require that it has no console window (`mutants/probe-noconsole.log`; also review 9's R9-1). Kills: w-alloc-typing, r9-allocconsole. Correct `stand-ins.md` (copy it from `fixer-6-combined/`): `useTypingTerminal` was missing from the table.

## Then look once for the same kinds of gap (the blind check has found new ones each round)
For **every agent-run AC of the three stories**, read the AC's words against its own test's assertions for these seven patterns, and list the result in `clause-sweep.md` in each evidence folder (AC, clause, assertion line, pattern, ok or fixed):
1. a quoted UI label is read whole, not only clicked by id;
2. a clause about "each tool" or "Claude Code or Codex" has a case per tool;
3. "one per X under Y" is read per section, in order;
4. "no …" and "nothing …" compare the whole output, page or file tree, not a list of known words or files;
5. counts come from the raw table or file, not through a helper that filters;
6. the code under test has the app's own collaborators (view, starters, `main`), not the test's stand-in;
7. every number the AC states is asserted.

Fix a real gap the same way, with one mutant showing it. Read `git diff --stat 3f83b0c..HEAD` for the files; don't rewrite tests that already hold, and don't widen beyond the AC's words. The P3 items in each `follow-ups.md` stay follow-ups.

## Native Windows runs
First the fail-closed check (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-5-combined/bin/appgone.sh`) that `leorna-client.exe` isn't running. AC10 needs `LEORNA_TEST_MAIN_BIN` (build command: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-6-combined/bin/winrun-limits.sh`). **Never run a real release build of the app on Windows, and never a mutant of `main.go` whose helper branch doesn't exit.** `testdata/` beside the program, `set -o pipefail` for EXIT, `win-state.py` snap/diff SAME, scratch keys 0 left, counting `HKCU\…\Notifications\Settings\Leorna.Test.*` again at the very end (`~/.claude/skills/leorna/references/gates.md`). Don't touch `~/.cache/cb1-wl` or Leorna's real Windows places.

## Do
- **RED then GREEN per gap:** each named mutant passes the bacd80c test and is killed by the AC's own test alone, on the clause's own line, after your change; the unmutated head passes. Mutants run via `-overlay` (never by editing the worktree, never under `timeout`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
- **Three commits, one per story:** `test(<id>): …`; identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder), never CLAUDE.md.
- **Gates on the new head:** `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks over your commits, every changed AC test alone by exact name (e2e, Chrome and native ones included), then the full `make check` in CI's form. `TestAC8HelperHandsOverToTheUpdatedProgram` is load-sensitive: rerun it alone before calling it a failure, and report both results.
- **Speed:** split slow work into independent lanes and run them side by side in your own `git clone --shared` copies, with at most 1 ClickHouse/MongoDB pair and 1 heavy suite at a time. Skip no test or gate for speed. Stop starting things above 48 GB Windows commit (`/mnt/c/Users/Admin/crashlog/windows-<date>.log`).

## Skills (load all, and say so)
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Never push, open a PR, rebase, bring in `main`, or touch the story branches. Never touch the live server, Justin's real `~/.claude`/`~/.codex` (count only; never run `claude`/`codex`, not even `--version`, with the real HOME), sign-in, PATH, Run key, Startup folder, Notifications settings or Credential Manager. No `.github/`. Stop every process you start. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status: ready-for-review|stopped, head, commits[], fixed[{story, ac, test, red, green, mutants}], sweep[{story, ac, pattern, result}] (only the gaps found), product_change, gates[{name, exit}], owed_native_runs[], windows_state, found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
