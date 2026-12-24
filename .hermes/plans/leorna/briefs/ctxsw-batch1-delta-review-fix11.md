# Review 20: 1k5ntzu0jhu, the one test commit of fixer 11 (delta, report only)

You are a fresh REVIEWER. You change nothing in the repo. Card 1k5ntzu0jhu (terminal hook on and off in the app), leorna-client.
- **Review exactly** `ecec73c7571db4320f8b797fbb4ed7ac081a46c5..d1127b12a61a2e9da68bf252bc4ed39d3d376f4f` (one commit, three test files, +109 lines) and what it touches. Everything before is reviewed (review-19 clean). Worktree: `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1-fix11` (read only; breaks and probes in your own clone under `~/.cache/<short>/`).

**Load with the Skill tool:** `leorna` (reviewer; skip ClickUp and hand-over), `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `mutation-testing-discipline`.
**Read:** `leorna/references/gates.md`, `leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`; in `~/.hermes/plans/leorna/evidence/1k5ntzu0jhu/`: `plan-approved.md`, `justin-decisions.md`, `follow-ups.md`, `auditor-4/ac.json`, `fixer-11/` (gates, `ac8/`, pictures). The brief of the fixer: `~/.hermes/plans/leorna/briefs/ctxsw-batch1-fixer-11-ac6.md`.

**Look at:**
1. Does AC6's new part prove the clause ("shows on with one line per tool after 'Check again', and also after opening the tab again"), with no "Check again" before it? Can it pass for a wrong reason (the window-focus read, a timer, an earlier step)?
2. "Add it again" in both places: does only the clicked row's file change, and does the test compare whole files?
3. AC1's sign-out and sign-in steps, and the change in `window_harness_test.go` (a stand-in's answer may change while the page is open): can it make any other window test weaker or depend on order?
4. AC8's first start of the stand-in: does the product's 5 s limit still bite, and is nothing of the product started before the timed call? The fixer threw away five Windows attempts because the Ubuntu-Windows connection dropped; read those logs (`fixer-11/ac8/*.lost-*`) and say whether each was the PC and not the test or the product.
5. No case dropped or weakened, no sleep that depends on a quiet PC, comments true, only test files.
Try at least five breaks or probes of your own that the fixer doesn't list. Run AC1, AC6 and the harness's other users by name with -race. AC8 native only if you doubt something: then only without `evidence/ctxsw-batch1/SCREEN`, through `flock ~/.cache/ctxsw-native.lock`, `win-state.py` SAME around it.

**Rules:** heavy runs through `evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`; hand-run tests under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); scratch in `~/.cache/<short>/`, small files only in `/tmp`, deleted at the end, folder variables as `"${dir:?}"`; exit 137, 143 or "Killed": check `journalctl -u earlyoom` first; never `claude` or `codex` with the real HOME; no live server; no commit, no push; never `wsl --shutdown`. Split slow commands into independent parts and run them side by side when memory allows.

**Severities:** P0/P1 security hole, guard bypass, false AC, wrong block of normal work. P2 a bug a real person could hit, anything that breaks an AC, a test that can't fail. P3 cosmetic, docs, setups nobody has. Every P0 to P2 names a concrete real-use scenario.

**Write** `~/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-20/review.json`: `{"round": 20, "scope": "delta", "from": "ecec73c7571db4320f8b797fbb4ed7ac081a46c5", "head": "d1127b12a61a2e9da68bf252bc4ed39d3d376f4f", "findings": [{"id","severity","file","line","summary","scenario"}]}` (same fields as earlier rounds with findings, for example `review-18/review.json`). Then run `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 ~/.hermes/plans/leorna/evidence/1k5ntzu0jhu` and quote its last line.

**Report:** `verdict`, findings, the five questions answered with evidence, `ac_status[]` (AC1 to AC8; AC9 live not_run), your breaks, runs with exit codes, what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills yourself). End with: `MAIN SESSION: check and save these skill_lessons now.`
