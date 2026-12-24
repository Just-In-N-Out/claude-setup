# Fixer 12: 1k5ntzu0jhv, the tests of AC3 and AC5 (test files only)

You are the FIXER. Card 1k5ntzu0jhv (usage-limit offer), leorna-client. Verifier 7 on `ecec73c7571db4320f8b797fbb4ed7ac081a46c5` accepted 10 of 12 agent-run criteria and refused AC3 and AC5: the program is right, their tests can't see three breaks a user would notice.

**Load with the Skill tool:** `leorna` (role fixer; skip the ClickUp and hand-over parts), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`.
**Read:** `leorna/references/gates.md`, `leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`; in `~/.hermes/plans/leorna/evidence/1k5ntzu0jhv/`: `plan-approved.md`, `justin-decisions.md`, `verifier-7/` (`ac.json`, `CLAUSES.md`, `probe/`, `mutants/SURVIVORS.md`, `mutants/page-breaks.txt`, `bin/`).

**Where:** your own worktree. Create it from the main client checkout: `git -C /home/justin/Leorna/leorna-client worktree add -b feat/1k5ntzu0jhv-ctxsw-batch1-fix12 /home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1-fix12 ecec73c7571db4320f8b797fbb4ed7ac081a46c5`. Never touch `ctxsw-batch1-fix10` and `ctxsw-batch1-fix11`: another card's review works there.

**Fix, one commit, test files only:**
1. **AC3** (`TestAC3OneOfferPerChatAndLimitAndNoRepeatNotifications`): a limit line of the declined chat one second before the reset, and one of the chat whose offer was accepted, also one second before the reset: no second offer and no second notification for either. `verifier-7/probe/t3.diff` is a start (its `<` lines are the new ones).
2. **AC5** (`TestAC5NotNowOrNoAnswerChangesNothing`): the next line comes one second before the reset, not 30 minutes in (`probe/t5.diff`).
   The breaks `v7-snooze-60` (AC3 and AC5) and `v7-used-again` (AC3) must each die on an assertion of the cited test alone.
3. **The same kind of hole in this card's other criteria:** go through every clause of AC1 to AC12 that names a time, a number, "once", "again", "until" or "no second" (`CLAUSES.md` has the list). Is it checked right before AND right after its edge, and in every state an offer can be in (open, declined, accepted, switch failed, reset time not known)? Make the table, write a break per hole, and close those a clause of the plan covers, in the same commit. This card was refused six times over holes in tests; the blind check comes next.
4. **Two P3 of verifier 7:** a page test that goes red when a later failed read stops clearing the offers card (`v7-failed-read-keeps`), and AC11's test counting the offers in the saved file too. AC11 is native Windows: change it only if the count needs no new Windows step.
Nothing else. If you find that the program itself is wrong, stop and tell me (SendMessage to "main").

**Prove:** each new check red on its break and green on the head; AC1 to AC9 and AC12's changed parts by exact name with -race, AC3 and AC5 three times; the page tests. AC10 and AC11 only if you changed them: native Windows, only when `~/.hermes/plans/leorna/evidence/ctxsw-batch1/SCREEN` doesn't exist, through `flock ~/.cache/ctxsw-native.lock`, `win-state.py snap`/`diff` SAME around it. Light gates: gofmt, vet (Linux, Windows, darwin, and without Linux test files with `leorna/scripts/nolinux.py`, repaired today), lint, gitleaks. Every package you changed whole with -race. `make check` isn't needed for test lines in one package when that package ran whole; say which ones ran.

**Rules:**
- Heavy runs through `evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`; never `TURN_FIRST` or `TURN_ALONE`. Every hand-run test or break: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, a short `-timeout`, an empty HOME through `empty-home.sh` in the same folder. Commit from a shell with the normal HOME.
- `/tmp` is memory: small files only, scratch under `~/.cache/jf12/`, deleted at the end. Every variable that names a folder as `"${dir:?}"`.
- A command that dies with 137, 143 or "Killed": check `journalctl -u earlyoom` first.
- Never run `claude` or `codex` with the real HOME, not even `--version`. No live server, no real chats. Never `wsl --shutdown` or `--terminate`.
- Git: never override the author, no AI lines, no CLAUDE.md, no `.github/`, no push, no rebase, never bring in main.
- Split slow commands into independent parts and run them side by side when memory allows; run every test you normally would.

**Evidence:** `~/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-12/`; new pictures only for a criterion whose result changes (no banner, no user name, no address). A line per finding that you don't fix here goes into the report, not into the code.
**For the join later:** say whether your commit merges cleanly with `d1127b12a61a2e9da68bf252bc4ed39d3d376f4f` (`git merge-tree --write-tree`).

**Report** at `ready-for-review`: commit id, files, red and green per point, the table of point 3, breaks with the line that caught them, gates with exit codes, `ac_status[]` for AC1 to AC13 (AC13 live: not_run), assumptions, what you left behind. `skill_lessons[{skill, lesson, evidence, enforce}]`: only what a future task needs and the skill doesn't say yet (empty is normal); never edit skills or memory yourself. End with: `MAIN SESSION: check and save these skill_lessons now.`
