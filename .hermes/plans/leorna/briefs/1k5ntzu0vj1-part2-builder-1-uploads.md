# BUILDER 1 brief: 1k5ntzu0vj1 part 2, what uploads (leorna-client)

**Role:** BUILDER of lane 1. **Model:** Opus 5.6, effort high. You build what the background helper sends and what "What uploads" says about it.
Paths are under `/home/justin/.hermes/plans/leorna/`.
**Contract, read-only:** `evidence/1k5ntzu0vj1/part2/plan-building-2026-12-25.md` with `evidence/1k5ntzu0vj1/justin-decisions.md` and `evidence/1k5ntzu0vj1/notes-for-the-builder.md`. Justin approved part 2. **Still open, so don't build it yet:** the exact sentences S18 to S23 of AC28, and the last line after Ctrl+C at the delete question of `leorna private` (one row of task 16). The frozen `plan-approved.md` comes when he has answered; the main session tells you.
**Your evidence:** `evidence/1k5ntzu0vj1/part2/builder-1/`.

## Where
Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-part2-uploads`, branch `feat/1k5ntzu0vj1-part2-uploads`, from **23a7ef1** (the joined branch `feat/1k5ntzu0vj1-context-switching-joined`). Only you write there. When the joined branch moves the main session tells you; then you merge it in (a merge, never a rebase). Never `main`.
Another builder works on lane 2 at the same time in its own worktree. Stay in your lane's files (the plan's table "Who builds what"). If you need a change in one of theirs, send `main` one line and go on with something else.

## Order
1. **Now:** task 1 (the folder of each message), then 27 (the second count: counting only, no sentence; reuse the parts of a Codex chat the reader already found), 7 (one message that is too long), 10 (repair of old Continue uploads, its new file only).
2. **Only when the main session says the joined branch's test round is green:** tasks 2 to 6, 8, 9, 11, and your rows of task 25, in the plan's order. They change `runner.go` and `store.go`, where the rules about lost messages live: run the random days and AC6 of 1k5ntzu0vgc after each.
3. Tasks 21, 22, 23, 28, 24 and 26 are not yours: one builder does them after both lanes are joined.
After each task: commit, then one plain line to `main` (SendMessage) with the commit. When "now" is finished and the word has not come, write what is done in `builder-1/progress.md`, report `stopped: waiting for the joined branch`, and end; you are resumed with your context.

**Task 1 starts with a check of about ten minutes:** how the real Claude Code writes the folder of a message when it changes inside one session. If it differs from what the plan says, stop that task and tell `main` at once; the stop in a switched-off folder rests on it.

## How
- Test first: each new test red for the right reason, then the smallest code. Values and sentences in AC tests are literals from the plan, never product constants. Every sentence of a criterion is held by that criterion's own cited test (`words.md`: sentence, subtest, line).
- One break per clause and one per row of the plan's "Breaks each test must catch", killed at its line in the cited test alone; control first; a break that lives must have fired.
- An approved test of an earlier story that goes red is a finding: change it only where the plan names it, else tell `main`.
- `evidence/ctxsw-test-gaps-ruling.md` and `evidence/ctxsw-known-being-fixed.md` hold.
- **Live is the proof** (Justin): write `live-steps.md` as you go: per criterion what the tests replace with a stand-in, and the steps on a real server with real tools. A fresh agent does that run.
- Pictures per criterion in `pics/`: the result only (no banner, test name, SHA, computer or user name, address, email). Look at each.

## Skills (load all, and say so)
`leorna` (BUILDER; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard`, `security-best-practices`, `git-commit-rules`. Read `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md` and `leorna/references/gates.md` before you start.

**Load on the PC:** read `evidence/ctxsw-after-power-cut.md` (rule 3 holds). Heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, one waiting at a time, many small jobs in one turn of about 10 minutes; what you run by hand under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 taskset -c 0-11` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. Own databases and containers (`p2a-*`, ClickHouse with 3 GB when four test programs share it; `docker rm -fv` at the end). Scratch `~/.cache/p2a/` and `TMPDIR=/tmp/p2a` (memory: small files only), deleted at the end; folder variables as `"${dir:?}"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin`. Exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. Never `go clean -cache`, never bare `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

## Rules
- Real `claude` or `codex` only where the plan asks for it, only through `nonet.sh` / `nonet-claude.sh` / `nonet-codex.sh` in `evidence/1k5ntzu0vgc/planner/tools/` (`check` must pass before `run`), with a made-up home, a made-up project outside `/home/justin` (Claude Code reads CLAUDE.md files on its way up) and made-up text; never with the real HOME, not even `--version`.
- Never open Justin's real chats or real `~/.claude`/`~/.codex`, his Leorna app, `server.env`, or any live server. No window on his screen; native Windows runs only through `flock ~/.cache/ctxsw-native.lock`, not while `evidence/ctxsw-batch1/SCREEN` exists, with `win-state.py` SAME before and after. Never `wsl --shutdown` or `--terminate`.
- Never push, open a PR or post. Identity from git's own config; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never commit `CLAUDE.md`; no `.github/`. Stop only what you start.

## Return
`{status: ready-for-review|stopped, head, commits[], tasks[{task, test, red, green, breaks}], ac_status[], gates[{name, exit}], changed_approved_tests[], questions[], owed_live[], found_else[], skill_lessons[]}`. Live checks are `not_run`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
