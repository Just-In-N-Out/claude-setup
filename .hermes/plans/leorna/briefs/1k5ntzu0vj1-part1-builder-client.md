# BUILDER brief: 1k5ntzu0vj1 part 1, a switch takes the right chat, opens it the right way, and an offer is not lost — leorna-client

**Role:** BUILDER. **Model:** Opus 5.6, effort xhigh.
**Contract, read-only:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part1/plan-approved.md` (AC3, AC12 to AC16; tasks 1 to 7) with `part1/justin-decisions.md`, `evidence/1k5ntzu0vj1/justin-decisions.md` and **`evidence/1k5ntzu0vj1/notes-for-the-builder.md`** (two ways a call between Windows and Ubuntu fails: AC14's test gets both). The full plan is `evidence/1k5ntzu0vj1/plan-approved.md`: read the sections the part 1 plan names. Paths are under `/home/justin/.hermes/plans/leorna/`.
**Your evidence:** `evidence/1k5ntzu0vj1/part1/builder/`.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-codex-settings`, branch `feat/1k5ntzu0vj1-codex-settings`, base **`af143fa2b4878af3a30419de8a819345a9561519`**: the joined head (batch e8d7be8 + 1k5ntzu0v99 3f217e2 + 1k5ntzu0v9x with J1 to J4). Its full test runs are still queued and its reviews are running: a fix there is merged in later, when the main session says so. Only you write in your worktree. Never `main`, never rebase.

## Order
Tasks 1 to 6 of the plan, in its order. **Task 1 (AC16) and task 3 (AC12) matter most to Justin: `leorna switch claude` took an older chat without asking, live on his PC.** After each task, send `main` one plain line with the commit (SendMessage) and go on. Task 7, the live run, is done by a fresh agent: you only write `builder/live-steps.md`.
- **The planner's ready tests** are the first red ones: `planner/tools/file-time_test.go.txt`, `silent-pick_test.go.txt`. Read each line number of the plan again on this base.
- **Task 1, step 1** runs on Windows, about 10 minutes, with scratch programs in `%TEMP%\vj1b` only, no window on Justin's screen.
- **Sibling 1k5ntzu0vgd** is being built on another branch and touches the same places (`pick` and its lines in `switch.go`, `desktop/handoff.go`, `switch_locate.go`, `codex/chats.go`). Keep your changes there small and in your own functions. Whoever ends last takes the other in; the main session says who.
- **Approved tests of earlier stories that change:** only the ones the plan names. Say why for each. Any other approved test that goes red is a finding: stop and tell the main session.
- **Values and sentences in AC tests are literals from the plan,** never product constants (an auditor refused two criteria for that). Set file times with `os.Chtimes` in both the young and the old case. One mutant per clause and one per row of the plan's "Breaks" table, killed at its line in the cited test alone.
- **AC13's test runs on Windows** with stand-in programs and real PowerShell 5.1, in scratch folders with a space and a `'`. PATH and the registry are read, never written.
- **Pictures** per AC in `pics/`: the result only (no banner, test name, SHA, user or computer name, address, email). Look at each.
- **Live is the proof** (Justin): `live-steps.md` lists per AC what the tests replace with a stand-in, and the plan's live checks in the order one agent would do them on his screen.

## Native Windows runs
`leorna/references/gates.md` (Windows part) and `live-acceptance-setup.md`. First `evidence/1k5ntzu0jhv/fixer-7-combined/bin/health.sh` (0) and `evidence/1k5ntzu0jhv/fixer-5-combined/bin/appgone.sh`; `win-state.py` snap and diff SAME around each run; `set -o pipefail` for the exit code; scratch homes only. Never open a window on his screen, never his real `codex`/`claude`, never his Leorna app or settings. When the file `evidence/ctxsw-batch1/SCREEN` exists, another agent does a live run on his screen: no native run then. A call that ends after 10 s with "UtilAcceptVsock" or after 30 s with WSAETIMEDOUT counts as not run.

## Load: this PC is short of memory and several agents share it. You are on the critical path
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time (a pipeline: `turn.sh bash -c '…'`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, at most about 15 minutes a turn. `TMPDIR=/tmp/vj1b`, `GOTMPDIR=~/.cache/vj1b`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`; delete both at the end, `%TEMP%\vj1b` too. Containers `vj1b-*`, one pair, only for the end-to-end run, removed with `docker rm -fv`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Never `go clean -cache`.
**Gates on the final head:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, all page tests, your six ACs alone by exact name, AC1 to AC7 of 1k5ntzu0v9x and 1k5ntzu0v99 and the ACs of 1k5ntzu0jhv, jhu and jjv whose files you touched, the full `make check`, the full `./chatupload` end-to-end run with `-race`. Exit codes in `gates/`.

## Skills (load all, and say so)
`leorna` (BUILDER role; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices` (starting programs, command lines), `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Made-up text only. Never open Justin's real chats or real `~/.claude`/`~/.codex`; never run `claude`/`codex` with the real HOME, not even `--version`; never the live server. Never push, open a PR or post. Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status: ready-for-review|stopped, head, commits[], rulings[], ac_status[], tasks[{task, test, red, green, mutants}], gates[{name, exit}], native[{name, exit, win_state}], changed_approved_tests[], owed_live[], found_else[], skill_lessons[]}`. Live checks are `not_run`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
