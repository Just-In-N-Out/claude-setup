# BUILDER brief: 1k5ntzu0v9x, join with the Ubuntu story and close J1 to J3 (leorna-client)

**Role:** BUILDER. **Model:** Opus 5.6, effort xhigh. Small job: about 3 commits after one merge.
**Contract, read-only:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/plan-approved.md` with `justin-decisions.md` (AC4, AC7, D7), and for the sibling `evidence/1k5ntzu0v99/plan-approved.md` with `justin-decisions.md`. The first builder's `evidence/1k5ntzu0v9x/builder/` (`INVENTORY.md`, `live-steps.md`) and the live run `evidence/ctxsw-live-joined/report.md`.
**Your evidence:** `evidence/1k5ntzu0v9x/builder-join/`.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v9x-switch-word-for-word`, branch `feat/1k5ntzu0v9x-switch-word-for-word`, head `af6784a32e1a781f4959fef7bc8ad4d8b2d57263`. Only you write there. Never `main`, never rebase.
1. **Merge `3f217e229fbaa36876336169026d2ca54f705147`** (`feat/1k5ntzu0v99-wsl-continue-chat`; a trial merge is clean). It is in review 2; if that finds something, its fix is merged in later. Check what git can't: same-named helpers, changed signatures, both Windows vets, the tests of every file both sides changed. From then on the story's base is `3f217e2`.
2. **J1, the clause of AC7 that failed live:** Share of an Ubuntu chat whose file is over 32 MiB is refused. `chatupload/window_wsl.go` (`windowChatMax`, `errWSLTooLarge`, the two uses in the reading) still limits the file. The limit is 32 MiB of message **text**, enforced by `ReadChat`, as on every other route. AC7's own test gets the Ubuntu route: Continue, Share and Import with a file over 32 MiB show the same messages; one byte more than 32 MiB of text is refused with a true sentence. `window_wsl_test.go` pins the old limit: change it and say why.
   - The one-minute limit for reading a whole chat through the Ubuntu share must be enough for a 70 MB file; measure on Linux and write down what the live check has to time. A hang must still end with the approved sentence and free the lock (1k5ntzu0v99 review 1, R1-1).
   - How the list and the names read a big file: only its ends, as today.
3. **J2, one name everywhere:** Continue, Share, "What uploads", the terminal and the teammate's copy give one chat the same name, from Windows and through Ubuntu (1k5ntzu0v99 review 1, R1-3; this story's `titleOf`). One function, used by all. Its test runs the same files through every route: a name Claude Code gave, a first message that is a paste, a chat with only commands, a Codex chat.
4. **J3, README:** true for both stories together: the limit, the names, what the lines say.

## How
Each test first and seen failing for the stated reason. Values and sentences as literals. One mutant per clause, killed at its line. Pictures for J1 and J2 in `pics/` (the result only: no banner, test name, SHA, user or computer name). Commits `fix(1k5ntzu0v9x): …`.
**Don't change** the sentence "you see all of it" (card 1k5ntzu0vj1 part 1 does), `pick`'s default, the shown commands, or the offers.
**Live is the proof:** add the live steps for J1 and J2 to a new `builder-join/live-steps.md`, with what the first builder's steps 2, 4, 11, 16 and 17 still owe on the joined head, in the order one live agent would do them.

## Load: this PC is short of memory, and seven agents share it. You are on the critical path
Heavy steps only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` (pipeline: `turn.sh bash -c '…'`; 75 = no turn yet), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; at most about 15 minutes a turn. `TMPDIR=/tmp/v9xj`, `GOTMPDIR=~/.cache/v9xj`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`; delete both at the end. Containers `v9xj-*`, one pair, only for the end-to-end run, removed with `docker rm -fv`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Never `go clean -cache`.
**Gates on the final head:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, all page tests, AC1 to AC7 of this story and AC1 to AC7 of 1k5ntzu0v99 alone by exact name, the full `make check`, the full `./chatupload` end-to-end run with `-race`. Exit codes in `gates/`. **Return after J1 to J3 are committed and the light gates are green** with `status: joined-ready`, if the two long runs still wait for a turn: say so, keep them queued, and report again when they end. The next builder waits for your head.

## Skills (load all, and say so)
`leorna` (BUILDER role; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Made-up text only. Never open Justin's real chats or real `~/.claude`/`~/.codex`; never run `claude`/`codex` with the real HOME; nothing native on Windows; never the live server. Never push, open a PR or post. Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status: joined-ready|ready-for-review|stopped, head, merge_commit, commits[], rulings[], ac_status[], fixed[{task, test, red, green, mutant}], gates[{name, exit}], owed_live[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
