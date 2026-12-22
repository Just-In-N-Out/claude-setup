# FIXER brief 4 (tests only): 1k5ntzu0v99, Continue and Share find chats inside Ubuntu — leorna-client

**Role:** fresh FIXER. **Model:** Opus 5.6, effort high. **Tests only: no product file changes.** The second blind auditor found the product right (its own probe with `D:` and `Z:` listed, continued and shared the right chats), but AC2's test only ever picks `C:`. If a case shows that the product is wrong after all, stop and tell the main session.
**Contract:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` (AC1 to AC8). **Read:** `auditor-2/` (`ac.json`, `bin/zz_au2_desktop_test.go`, `siblings/A2-linuxc-*.log`, `siblings/A2-onlyc-*.log`, `siblings/probe-other-drive.log`), `follow-ups.md`.
**Your evidence:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/fixer-4/`.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v99-wsl-continue-chat`, branch `feat/1k5ntzu0v99-wsl-continue-chat`, head `019e190d61fc04bc215c1a5327eccec9b1c0b135`. Only you write there. Never `main`, never rebase.

## Add, inside the criteria's own tests (`desktop/wsl_chats_ac_test.go`; literals, whole lists compared)
1. **AC2** `TestAC2AWindowsFolderListsWindowsAndWSLChats`: also pick a folder on another drive (`D:\Work\app`), with a Claude Code chat and a Codex chat recorded under `/mnt/d/…` in a system, and the same folder under `/mnt/c/…` as the one that must NOT be listed (and the other way round for the `C:` pick, which already has `/mnt/d/Work/app`).
2. **AC1**, R3-1 of review 3: one `turn_context` line between the first line and the first message over 1 MiB of the long Codex chat, so that a Codex-only fault in reading on turns red.
3. **The same kind of gap, once through all criteria:** a placeholder or an "or" in a criterion's text (`<drive>`, either tool, either share spelling `\\wsl.localhost` and `\\wsl$`, either direction) needs two different values in that criterion's own test. Make the list from the plan's text, one row per placeholder and criterion with the test line that holds each value, and add the missing ones only (the auditor names AC4: only `C:\work\app` is picked, never a `\\wsl…` folder). Keep it small: rows, no new tests.
4. The breaks `A2-linuxc`, `A2-onlyc`, the Codex-only read-on break, and one per row you add in 3: survived before, killed now, each against the cited test alone, at the line that names the case.
These tests also live on the joined branches with small changes (names of chats, the 32 MiB limit counts text): keep your cases self-contained, and name in your report what will differ there.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, everything in one or two turns, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. A turn waits about an hour: type-check first with `evidence/1k5ntzu0vge/builder/tools/scratch/tc/main.go`. `TMPDIR=/tmp/v99f4`, `GOTMPDIR=~/.cache/v99f4`; delete both at the end. Every test program gets an empty HOME: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`; commit from a shell with the normal HOME. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Nothing native on Windows.
**Gates on the final head:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, page tests, AC1 to AC7 alone by exact name (AC5 with real servers: your own `*_test` database, `CREATE DATABASE` in your own ClickHouse container before the first run, one pair `v99f4-*`, removed with `docker rm -fv`), `make check` once.

## Skills (load, say so)
`leorna` (fixer rules), `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Commits `test(1k5ntzu0v99): …`, identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder), never `CLAUDE.md`, no `.github/`. Never push or post, never the live server, never Justin's real `~/.claude`/`~/.codex` or chats, never `claude`/`codex` with the real HOME. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Stop only what you start.

## Return
`{status, head, commits[], placeholder_table, fixed[{case, test, line, breaks}], ac_status[], gates[{name, exit}], differs_on_joined[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
