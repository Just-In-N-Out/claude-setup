# Fixer 11: 1k5ntzu0jhu, the test of AC6 (test files only)

You are the FIXER. Card 1k5ntzu0jhu (terminal hook on and off in the app). Blind auditor 4 accepted 7 of 8 agent-run criteria on `ecec73c7571db4320f8b797fbb4ed7ac081a46c5` and refused AC6: the program is right, its test has a gap.

**Load with the Skill tool:** `leorna` (role fixer; skip the ClickUp and hand-over parts), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`.
**Read:** `leorna/references/gates.md`, `leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`; in `~/.hermes/plans/leorna/evidence/1k5ntzu0jhu/`: `plan-approved.md`, `justin-decisions.md`, `auditor-4/` (`ac.json`, `scenarios.txt`, `scenarios-signout.txt`, `ac8-standin-timing.txt`, `breaks/`, `breaks-go.diff`), `verifier-7/` (`ac.json`, report), `follow-ups.md`.

**Where:** your own worktree. Create it from the main client checkout: `git -C /home/justin/Leorna/leorna-client worktree add -b feat/1k5ntzu0jhu-ctxsw-batch1-fix11 /home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1-fix11 ecec73c7571db4320f8b797fbb4ed7ac081a46c5`. Never touch `ctxsw-batch1-fix10`: another card's verifier works on it.

**Fix, one commit, test files only:**
1. **AC6** (`chatupload/hook_switch_ac_test.go`, about line 1072): the way from off to on by opening the tab again. In a window that shows off: `leorna hooks on` in a terminal, open another tab, come back, no "Check again": switch on (`aria-pressed="true"`), the status, one line per tool. Keep every existing step. The auditor's three breaks (re-read only when already on; only the rows refreshed; the old on/off value kept) must each die on an assertion of this test.
2. **AC6**, from verifier 7: Leorna's line taken out in both places at once; "Add it again" on the Ubuntu row must not write this computer's file (break Y6-again-wsllocal must die).
3. **AC1**: "Sign out" clicked while the card is showing takes the card away, signing in shows it again (the auditor's two survivors must die).
4. **AC8** (`switch_windows_test.go`): start the stand-in `wsl.exe` once before the timed call, so a slow first start on a busy PC doesn't fail the test. The product's 5 s limit stays as it is, and AC8 must still be able to fail (its own breaks).
Nothing else. If you find that the program itself is wrong, stop and tell me.

**Prove:** each new check red on its break and green on the head; AC1 to AC8 by exact name with -race; all four tests three times. AC8 is native Windows: only when `~/.hermes/plans/leorna/evidence/ctxsw-batch1/SCREEN` doesn't exist, through `flock ~/.cache/ctxsw-native.lock`, `win-state.py snap`/`diff` SAME around it, 8 cold starts. Light gates: gofmt, vet (Linux, Windows, darwin), lint, gitleaks. `make check` once at the end, 6 GB, 4 processors, `TURN_ALONE=1`, without Chrome.

**Rules:**
- Heavy runs through `evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`; never `TURN_FIRST`. Every hand-run test or break: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, a short `-timeout`, an empty HOME through `empty-home.sh` in the same folder. Commit from a shell with the normal HOME.
- `/tmp` is memory: small files only, scratch under `~/.cache/<short>/`, deleted at the end. Every variable that names a folder as `"${dir:?}"`.
- A command that dies with 137, 143 or "Killed": check `journalctl -u earlyoom` first.
- Never run `claude` or `codex` with the real HOME, not even `--version`. No live server, no real chats. Never `wsl --shutdown` or `--terminate`.
- Git: never override the author, no AI lines, no CLAUDE.md, no `.github/`, no push, no rebase, never bring in main.
- Split slow commands into independent parts and run them side by side when memory allows; run every test you normally would.

**Evidence:** `~/.hermes/plans/leorna/evidence/1k5ntzu0jhu/fixer-11/`; new pictures for AC1 and AC6 (no banner, no user name, no address). A line per finding that you don't fix here goes into the report, not into the code.

**Report** at `ready-for-review`: commit id, files, red and green per point, breaks with the line that caught them, gates with exit codes, `ac_status[]` for AC1 to AC9 (AC9 live: not_run), assumptions, what you left behind. `skill_lessons[{skill, lesson, evidence, enforce}]`: only what a future task needs and the skill doesn't say yet (empty is normal); never edit skills or memory yourself. End with: `MAIN SESSION: check and save these skill_lessons now.`
