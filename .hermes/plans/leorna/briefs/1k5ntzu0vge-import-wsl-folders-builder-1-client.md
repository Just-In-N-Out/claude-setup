# BUILDER brief, part 1: 1k5ntzu0vge, "Import a teammate chat" works for Ubuntu folders — leorna-client

**Role:** BUILDER. **Model:** Opus 5.6, effort xhigh. **This part: tasks 1, 2 and 3 only.** Tasks 4 to 7 need the finished 1k5ntzu0v9x; the main session gives you (or a second builder) its head later.
**Contract, read-only:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vge/plan-approved.md` (AC1 to AC7; AC7 is live) with `justin-decisions.md` (Q1 A: Import runs in an Ubuntu window that opens on the click). The planner's prototype `planner/prototype.patch` is a reference, not reviewed code.
**Your evidence:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vge/builder/`.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vge-import-wsl-folders`, branch `feat/1k5ntzu0vge-import-wsl-folders`, base **`3f217e229fbaa36876336169026d2ca54f705147`** (1k5ntzu0v99, reviews clean, its verifier is running). Only you write there. Never `main`, never rebase.

## Build
1. **Offer the right tools** (AC1, AC2), 2. **the note and the terminal** (AC3), 3. **the page.** Exact texts from the plan. Test first and seen failing for the stated reason; one commit per task, `fix(1k5ntzu0vge): …`.
- **Stay out of the siblings' way.** On other branches right now: the reading limit, one name function and README in `chatupload/window_wsl.go`, `desktop/handoff.go` and `team-handoff.js` (1k5ntzu0v9x), and rewound Codex chats in the readers (1k5ntzu0vgd). Put your code in new files, and touch shared files only with the small additions the plan's table names.
- **A hung or stopped system:** use 1k5ntzu0v99's time limits and its "leave it behind" guard. A stopped system is never started. Calls from Windows into Ubuntu can stall for 30 seconds on this PC (`leorna/references/gates.md`): what the page says then has a test. Review 2 of 1k5ntzu0v99 noted that `wsl.exe --list` runs outside that guard without a `cmd.WaitDelay`: don't add another call like it while the handoff lock is held.
- **The note:** only this user can read it (mode 600, and its Windows counterpart), a random checked id, one hour, gone after the import. The share's id, the title and the teammate's text are on no command line, in no file name, no log and no sentence.
- **Values and sentences in AC tests are literals from the plan,** never product constants (an auditor refused two criteria for that). One mutant per clause, killed at its line in the cited test alone.
- **Pictures** for AC1 to AC3 in `pics/`: the result only (no banner, test name, SHA, user or computer name, address, email). Look at each.
- **Live is the proof** (Justin): write `builder/live-steps.md`, per AC what the tests replace with a stand-in and the live steps that prove it, with the real app, his own server and real tools. You start no live run.

## Load: this PC is short of memory and several agents share it
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time (a pipeline: `turn.sh bash -c '…'`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, at most about 10 minutes a turn. `TMPDIR=/tmp/vge1`, `GOTMPDIR=~/.cache/vge1`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`; delete both at the end. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Never `go clean -cache`.
**Gates for this part:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, all page tests, the packages you touched, AC1 to AC3 alone by exact name, and 1k5ntzu0v99's AC1 to AC7. No full `make check` and no end-to-end run yet: they run once, after task 7. Exit codes in `gates/`.

## Skills (load all, and say so)
`leorna` (BUILDER role; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Made-up text only. Never open Justin's real chats or real `~/.claude`/`~/.codex`; never run `claude`/`codex` with the real HOME, not even `--version`; nothing native on Windows; never the live server. Never push, open a PR or post. Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status: part-1-ready|stopped, head, commits[], rulings[], ac_status[], tasks[{task, test, red, green, mutants}], gates[{name, exit}], needs_from_v9x[], owed_live[], found_else[], skill_lessons[]}`. AC4 to AC7 are `not_run`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
