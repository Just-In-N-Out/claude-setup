# FIXER brief 3 (tests only): 1k5ntzu0v99, Continue and Share find chats inside Ubuntu — leorna-client

**Role:** fresh FIXER. **Model:** Opus 5.6, effort high. **Tests only: no product file changes.** The blind auditor found the product right in all these cases, but the criteria's own tests don't hold them. If a case shows that the product is wrong after all, stop and tell the main session.
**Contract:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` (AC1 to AC8). **Read:** `ac-check-3f217e2.txt`, `auditor-1/` (`ac.json`, `breaks-*.tsv`, `bin/zz_probe_test.go.txt`, `bin/zz_probe2_test.go.txt`) and `verifier-1/` there.
**Your evidence:** `fixer-3/` beside them.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v99-wsl-continue-chat`, branch `feat/1k5ntzu0v99-wsl-continue-chat`, head `3f217e229fbaa36876336169026d2ca54f705147`. Only you write there. Never `main`, never rebase.

## Add, inside the criteria's own tests (literals, whole lists compared)
1. **AC1** `TestAC1AFolderInsideWSLListsThatSystemsChats`: chats of a second Linux user and of root in that system are listed; a chat whose first message is one line over 1 MiB is listed; a chat of a folder that differs only in letter case is NOT listed.
2. **AC2** `TestAC2AWindowsFolderListsWindowsAndWSLChats`: Ubuntu runs but reading its files hangs: the Windows chats are listed, within the plan's time limit. Also a chat in a folder below the picked one (the verifier's `A1k-below`).
3. **AC6** `TestAC6ShareSendsAChatInsideWSL`: a chat over 32 MiB inside Ubuntu is refused with the plan's own sentence and nothing is sent. Build the text cheaply (`gates.md`: texts of many MiB are slow under `-race`).
4. The auditor's breaks `x1-noroot`, `x1-firsthome`, `x1-longfirst`, `o1-linuxcase`, `x2-readhangs`, `x1-copies` and the verifier's `A1k-below`, each against the cited test alone: survived before, killed now, at the line that names the case. A new break for 3. Fold `x1-copies` in only if the plan's words cover it; else say why not.
These tests also live on the joined branches with small changes (names of chats, the 32 MiB limit counts text): keep your cases self-contained, so that merging them up is easy, and name in your report what will differ there.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, everything in one or two turns, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check first (`gates.md`, the go/types tool). `TMPDIR=/tmp/v99f3`, `GOTMPDIR=~/.cache/v99f3`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`; delete both at the end. Every test program gets an empty HOME of its own; commit from a shell with the normal HOME. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Nothing native on Windows (a live run uses the screen).
**Gates on the final head:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, page tests, AC1 to AC7 alone by exact name (AC5 with real servers: your own `*_test` database, `CREATE DATABASE` in your own ClickHouse container before the first run, one pair `v99f3-*`, removed with `docker rm -fv`), `make check` once.

## Skills (load, say so)
`leorna` (fixer rules), `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Commits `test(1k5ntzu0v99): …`, identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder), never `CLAUDE.md`, no `.github/`. Never push or post, never the live server, never Justin's real `~/.claude`/`~/.codex` or chats, never `claude`/`codex` with the real HOME. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{status, head, commits[], fixed[{case, test, line, breaks}], ac_status[], gates[{name, exit}], differs_on_joined[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
