# VERIFIER brief (head 019e190): 1k5ntzu0v99, Continue and Share find chats inside Ubuntu — leorna-client

**Role:** fresh, independent, read-only VERIFIER. You did not see the build. **Model:** Opus 5.6, effort high. Write only into V = `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/verifier-2/` and scratch `~/.cache/v99w/` (`TMPDIR=/tmp/v99w`; delete both at the end). Containers and databases `v99w-*` / `v99w_*`.

## Head
**`019e190d61fc04bc215c1a5327eccec9b1c0b135`** on `feat/1k5ntzu0v99-wsl-continue-chat`, worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v99-wsl-continue-chat`, base **`a8059a6fa69961d73a101463cb227c6e21937704`** (stacked, never `main`). Work in your own detached `git clone --shared`. Reviews are clean on it (`review-3`, MOVE ON). Against the last verifier's head 3f217e2 only `desktop/wsl_chats_ac_test.go` changed (AC1, AC2, AC6): check that first; `verifier-1/` (`CLAUSES.md`, its breaks) is your start, not your proof: every AC runs again on this head, and all 139 breaks of verifier 1 that were killed by a test of that file run again. The blind auditor's survivors (`ac-check-3f217e2.txt`) must be killed now.
**Contract:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` (AC1 to AC8; AC8 is live) with `justin-decisions.md`. Read them first, then the method: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`.

## What to do
1. **Each of AC1 to AC7, on head and on base:** the cited test alone, by exact anchored name, no skip. Head passes. On the base the same test file fails for a stated reason (its own fail line, or the names this story adds). AC5 needs the real control plane (clean build of `249e35df0cc9fa17e4ac785d1b9f403905632bdb`) with Postgres, ClickHouse and MongoDB.
2. **Each clause of each AC** in `V/CLAUSES.md`: the test line that proves it and one mutant that the cited test alone kills at that line. Read what a clause says literally: every number, every quoted sentence, every "nothing", "only", "exactly", "in order". Expected values that come from the product count as a gap (blind auditor, 1k5ntzu0jjv AC2 and AC3). The fixer's `fixer-2/mutants/` may be reused, graded by you.
3. **A picture per AC** in `V/shots/`: the result only (no banner, test name, SHA, computer or user name, address, email). Look at each one.
4. **Gates:** `make lint`, `go vet ./...`, Windows vet plain and `-tags "desktop production"`, gofmt, gitleaks over the range, page tests, clean tree, no `.github/` change. `make check` was done on this exact head (`fixer-3/gates-019e190/`), the end-to-end run on 3f217e2 (`fixer-2/gates-3f217e2/`; no product file changed since): open them, confirm exit, date, head and tally, cite them.
5. **`V/LIVE.md`, honest and in plain words:** per AC what the test replaces with a stand-in, what was already seen live and on which head (`live-first/report.md`, `evidence/ctxsw-live-joined/report.md` on 06d220f, `evidence/ctxsw-live-joined-2/report.md` and `part-b.md` on 9138137, which holds this story), and what is still owed live. Review 2 names three new looks: a Windows tool's chat in an Ubuntu folder with Ubuntu stopped, the 20-chat limit over both places, a late answer of Continue. You start no live run.
6. `V/ac.json` in the format of `ac-verification.md`; AC8 `not_run`. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh --repo <worktree> --base a8059a6fa69961d73a101463cb227c6e21937704 --plan <plan-approved.md> V/ac.json V/ac.json`; quote its last line.

## Load
The PC is short of memory and seven agents share it. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run (one waiter at a time; a pipeline: `turn.sh bash -c '…'`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, at most about 10 minutes a turn: put several tests or mutants into one turn. One ClickHouse/MongoDB pair at most, removed with `docker rm -fv`. `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`. Nothing native on Windows.

## Skills to load (say so)
`leorna` (VERIFIER), `engineering-best-practices`, `mutation-testing-discipline`, `software-security-testing`. Read `gates.md` and both `references/repeat-mistakes.md` files.

## Rules
Never push, post, commit, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
`{verdict: clean|not clean, head, ac_status[{ac, accepted, test, evidence, screenshot}], gates[{name, exit}], self_check, mutants, live[{ac, stand_ins, live_proof, still_owed}], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}`; never edit skills or memory; empty lessons are normal. End with `MAIN SESSION: check and save these skill_lessons now.`
