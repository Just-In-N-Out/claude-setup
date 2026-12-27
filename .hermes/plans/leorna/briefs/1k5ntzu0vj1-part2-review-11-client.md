# Review 11 of part 2 of 1k5ntzu0vj1 (small fixes): tests only, report only

You are a fresh REVIEWER. You change nothing in the repo.
- Worktree (read only; breaks and probes in your own `git clone --shared` under `~/.cache/rp11/`): `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-part2`. **Range: `3a824289faaf29cfa1ea121f4234a9bdc2865ed8..<head>`.** It may change only `_test.go` files and testdata: check that first; anything else is a P1.
- Review 10 was clean on 3a82428 and the card was accepted there. This last commit closes test gaps the final checkers found; the list is in `../final-auditor/part2/ac.json` (F1 to F8), `../final-auditor/part1/ac.json`, `../final-verifier/part1/` and the end of `follow-ups.md`. The builder's proofs: `builder-3/held/r11/` (`results.txt`, `race.txt`, `native/results.txt`).

**Load with the Skill tool:** `leorna` (reviewer; skip ClickUp and hand-over), `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `mutation-testing-discipline`, `privacy-compliance-guard`.
**Read first:** in `~/.hermes/plans/leorna/evidence/`: `ctxsw-after-power-cut.md` (load rule 3: 8 processors), `ctxsw-test-gaps-ruling.md`, `ctxsw-known-being-fixed.md`; `leorna/references/gates.md`, both `references/repeat-mistakes.md` files (leorna, feature-dispatch).
**The newest rule comes first:** the top of `ctxsw-test-gaps-ruling.md`: P0 to P2 only for what somebody meets in everyday use, and for privacy however rare; rare cases are P3 with scenario and cure.
**Then the approved words:** in `1k5ntzu0vj1/part2/`: `plan-approved.md`, `later-changes.md` (the fork lines of 2026-12-25 at its end); `1k5ntzu0vj1/justin-decisions.md` (17:46: private and deleted). Only after your own look at the diff: `review-10/` (`review.json`, probes, breaks), `builder-3/` (`held-for-no-reason.md`: twelve cases that are held on purpose), `follow-ups.md`.

## Look at (a very small review: about 20 minutes and one turn in the queue)
1. **F4 (privacy):** he switches a folder off while a chat is on its way (helper, "Upload now", a switch after his yes): would AC19's and AC20's tests really go red if the recheck before the next request were lost, for both tools? The new rows ask the recheck itself and send no request: does that prove it, or can the sender skip the recheck and the rows stay green? Try that break.
2. **The corrected check for random stories (seed 410529)** must be narrow: only the same one question, only Claude Code 2.1.310, only out of the fork's own summary. Try three wider leaks against it (another message, today's version, text outside the summary): each must be red.
3. No older assertion lost or weaker (compare old and new bodies line by line); the sub-tests F1 and F2 run once, not twice for minutes; the changed Windows wording compares whole lines.
4. One break per new row, against the AC's own test, control first, graded by the failing line. The touched tests once with -race and real servers, 0 skips; gofmt, vet for the three systems, lint. Native Windows: read the builder's logs, don't run. No grids, no real tools, no live server, no `make check`.
**Report everything you see. Send a P0 or P1 to "main" at once.**

**Load on the PC:** heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, at most one waiting at a time, many small jobs in one turn of about 10 minutes; what you run by hand, compiling and vet too, with `taskset -c 0-7` in front; tests under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. One test program that holds many breaks where you can. Your own databases and containers (`rp11-*`); scratch `~/.cache/rp11/` and `TMPDIR=/tmp/rp11`, deleted at the end; folder variables as `"${dir:?}"`; exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. No commit, no push, nothing changed in the worktree. Never `claude` or `codex`, no live server, no real chats, never `go clean -cache`, never `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

**Write** `~/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part2/review-11/review.json` in the format of `feature-dispatch/references/review-loop.md` (`"round": 11`, `"scope": "delta"`, `from` `3a824289faaf29cfa1ea121f4234a9bdc2865ed8`, the head; findings with `id` R11-1…, `severity`, `file_line`, `claim`, `scenario`), with `breaks/`, `probes/`, `logs/` beside it, and run `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 1d24be5aff27ed7700692cc22ecabcdb912700ac ~/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part2`; quote its last line. **If you refuse, list everything you know in one go,** with scenario and smallest cure.
**Report:** verdict, findings, each point answered, `ac_status[]` for the ACs run, breaks asked and graded, what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills yourself). Never push, post or commit. End with: `MAIN SESSION: check and save these skill_lessons now.`





