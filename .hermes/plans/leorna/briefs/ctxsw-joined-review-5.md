# Review 5 of the joined branch: one commit in one test file, report only

You are a fresh REVIEWER. You change nothing in the repo. About 20 minutes.
- Worktree (read only; your own `git clone --shared` under `~/.cache/jr5/`): `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-context-switching-joined`, head `1d24be5aff27ed7700692cc22ecabcdb912700ac`. **Range `b5215a5d86fa4533a70b29e5f7743c297ed195de..1d24be5aff27ed7700692cc22ecabcdb912700ac`:** only `chatupload/lost_end_senders_test.go`: impossible pairs return instead of `t.Skip`, with lower limits on the real pairs.
- Load: `leorna` (reviewer; skip ClickUp and hand-over), `requesting-code-review`, `code-review-practice`, `mutation-testing-discipline`. Read the top of `~/.hermes/plans/leorna/evidence/ctxsw-test-gaps-ruling.md`.

## Look at
1. Can a real pair now go uncounted without a red? Does every early `return` in both tables come before the count, and does each limit fail in a run of the whole table, alone and as AC6 of 1k5ntzu0vgc starts it (`TestAC6BackAndForthKeepsTwoChatsOnTheServer`)?
2. Can a limit go red by chance on a slow machine (a pair that counts only when timing allows)? The fixer's numbers were the same in every run: 983/976, 6,579/6,555, 1,356; run both tables once more under `-race` to see.
3. No program line changed, no expected answer changed.
Two breaks of your own, control first. The fixer's logs: `~/.hermes/plans/leorna/evidence/1k5ntzu0vgc/fixer-10/last/` (after your own look).

**Load on the PC:** the two tables in one turn through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`; what you run by hand with `taskset -c 0-7`, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, a short `-timeout`, an empty HOME (`empty-home.sh` in the same folder), `env --default-signal=INT,QUIT,HUP`, never `nohup`. Scratch `~/.cache/jr5/`, `TMPDIR=/tmp/jr5`, deleted at the end. No commit, push or post; never `claude` or `codex`; never `go clean -cache` or `git stash`.

**Write** `~/.hermes/plans/leorna/evidence/ctxsw-joined/review-5/review.json` in the format of `feature-dispatch/references/review-loop.md` (`"round": 5`, `"scope": "delta"`, `from` `b5215a5d86fa4533a70b29e5f7743c297ed195de`, `head` `1d24be5aff27ed7700692cc22ecabcdb912700ac`; ids R5-1…) with your logs beside it, and run `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base c38197c5e09686998ecfb446fe88dd6961ffca64 ~/.hermes/plans/leorna/evidence/ctxsw-joined`; quote its last line.
**Report:** verdict, findings, each point answered, `ac_status[]` (AC6: only its two tables, say so), what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal). End with: `MAIN SESSION: check and save these skill_lessons now.`
