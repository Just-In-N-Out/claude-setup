# Review 8 of part 2 of 1k5ntzu0vj1 (small fixes): four small cures, report only

You are a fresh REVIEWER. You change nothing in the repo.
- Worktree (read only; breaks and probes in your own `git clone --shared` under `~/.cache/rp8/`): `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-part2`. **Range: `8e7328ccf7e2a7466c92b82b5a0f2e485fd08904..<head>`** (about 20 lines of product code) and what those lines touch.
- Review 7 found four rare, older leaks of forks (R7-1 to R7-4) and tried a cure for all of them (`review-7/probes/trial-cure.diff`).

**Load with the Skill tool:** `leorna` (reviewer; skip ClickUp and hand-over), `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `mutation-testing-discipline`, `privacy-compliance-guard`.
**Read first:** in `~/.hermes/plans/leorna/evidence/`: `ctxsw-after-power-cut.md` (load rule 3: 8 processors), `ctxsw-test-gaps-ruling.md`, `ctxsw-known-being-fixed.md`; `leorna/references/gates.md`, both `references/repeat-mistakes.md` files (leorna, feature-dispatch).
**The newest rule comes first:** the top of `ctxsw-test-gaps-ruling.md`: P0 to P2 only for what somebody meets in everyday use, and for privacy however rare; rare cases are P3 with scenario and cure.
**Then the approved words:** in `1k5ntzu0vj1/part2/`: `plan-approved.md`, `later-changes.md` (the fork lines of 2026-12-25 at its end); `1k5ntzu0vj1/justin-decisions.md` (17:46: private and deleted). Only after your own look at the diff: `review-7/` and `review-6/` (`review.json`, probes, breaks), `builder-3/` (`held-for-no-reason.md`: twelve cases that are held on purpose), `follow-ups.md`.

## Look at (a small review, about half an hour of reading and one or two turns in the queue)
1. Are R7-1 to R7-4 closed by these lines, each with a row that was red before? Run review 7's probes again.
2. Do the lines hold back or ask about something ordinary? The 162 everyday fork rows, chats after `/clear`, `/compact`, going back, `/resume`; `leorna switch` of plain chats, of copies and of forks in open folders: same answers and no question more than on 8e7328c. Time of a switch with 500 chats against 8e7328c (it now looks at the file list).
3. The reviewer's corrected grid with 4,000 seeds nobody has used, and 500 random days: explain each difference from 8e7328c.
About eight breaks on the new lines; control first, graded = asked. By exact name, once, with -race and real servers: AC18, AC19, AC20, AC26 and the switch, fork and link tests the range touches. No real tools, no live server, no `make check`. Every grid goes through the queue.
**Report everything you see.** For each finding give the steps one by one with the time window, how many of them are unusual with today's Codex (0.179) and Claude Code (2.1.358), and whether it is new in this range or older.
**Send a P0 or P1 to "main" at once.**

**Load on the PC:** heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, at most one waiting at a time, many small jobs in one turn of about 10 minutes; what you run by hand, compiling and vet too, with `taskset -c 0-7` in front; tests under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. One test program that holds many breaks where you can. Your own databases and containers (`rp8-*`); scratch `~/.cache/rp8/` and `TMPDIR=/tmp/rp8`, deleted at the end; folder variables as `"${dir:?}"`; exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. No commit, no push, nothing changed in the worktree. Never `claude` or `codex`, no live server, no real chats, never `go clean -cache`, never `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

**Write** `~/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part2/review-8/review.json` in the format of `feature-dispatch/references/review-loop.md` (`"round": 8`, `"scope": "delta"`, `from` `8e7328ccf7e2a7466c92b82b5a0f2e485fd08904`, the head; findings with `id` R8-1…, `severity`, `file_line`, `claim`, `scenario`), with `breaks/`, `probes/`, `logs/` beside it, and run `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 1d24be5aff27ed7700692cc22ecabcdb912700ac ~/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part2`; quote its last line. **If you refuse, list everything you know in one go,** with scenario and smallest cure.
**Report:** verdict, findings, each point answered, `ac_status[]` for the ACs run, breaks asked and graded, what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills yourself). Never push, post or commit. End with: `MAIN SESSION: check and save these skill_lessons now.`



## Added when the head was known (55afe97; +19/-8 product lines)
- `known-limits.md` case 6 is new and known (Claude Code 2.1.310 only, one unanswered question from a closed folder); the builder tries a cure for its half (a) as a patch. Not a finding.
- One break on the new lines survives and was taken off the list ("the file list in the step that finds the chat changes nothing"): check that reasoning.
- The switch now looks at the file list: what does it do when a folder in it can't be read, or with 2,000 chats?
