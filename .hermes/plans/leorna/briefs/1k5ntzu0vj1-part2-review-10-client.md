# Review 10 of part 2 of 1k5ntzu0vj1 (small fixes): tests only, report only

You are a fresh REVIEWER. You change nothing in the repo.
- Worktree (read only; breaks and probes in your own `git clone --shared` under `~/.cache/rp10/`): `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-part2`. **Range: `707bc632af00ecf26f20bfcb2ce212178587cfb6..<head>`.** It may change only `_test.go` files and testdata: check that first; anything else is a P1.
- Review 9 was clean on 707bc63. The range moves sentences and rules approved after the plan into the cited test of their own AC (S24; Continue and Share refuse a private chat's fork; what Claude Code keeps, AC26; two points of AC4) and adds one row for a gap (R9-2). The builder's table: `builder-3/final/707bc63/words.md`.

**Load with the Skill tool:** `leorna` (reviewer; skip ClickUp and hand-over), `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `mutation-testing-discipline`, `privacy-compliance-guard`.
**Read first:** in `~/.hermes/plans/leorna/evidence/`: `ctxsw-after-power-cut.md` (load rule 3: 8 processors), `ctxsw-test-gaps-ruling.md`, `ctxsw-known-being-fixed.md`; `leorna/references/gates.md`, both `references/repeat-mistakes.md` files (leorna, feature-dispatch).
**The newest rule comes first:** the top of `ctxsw-test-gaps-ruling.md`: P0 to P2 only for what somebody meets in everyday use, and for privacy however rare; rare cases are P3 with scenario and cure.
**Then the approved words:** in `1k5ntzu0vj1/part2/`: `plan-approved.md`, `later-changes.md` (the fork lines of 2026-12-25 at its end); `1k5ntzu0vj1/justin-decisions.md` (17:46: private and deleted). Only after your own look at the diff: `review-9/` (`review.json`, probes, breaks), `builder-3/` (`held-for-no-reason.md`: twelve cases that are held on purpose), `follow-ups.md`.

## Look at (a very small review: about 20 minutes and one turn in the queue)
1. Does each moved check still assert everything it did before (compare old body and new, line by line)? Is any assertion, row or -race run lost, or a test now run twice for minutes?
2. Can each fail: one break per moved sentence or rule, against the AC's own test alone, control first, graded by the failing line.
3. `words.md`: pick six other sentences at random and check that the named AC test really holds them word for word.
4. The touched tests once, exact names, with -race and real servers, 0 skips; gofmt, vet, lint. No grids, no real tools, no live server, no `make check`.
**Report everything you see. Send a P0 or P1 to "main" at once.**

**Load on the PC:** heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, at most one waiting at a time, many small jobs in one turn of about 10 minutes; what you run by hand, compiling and vet too, with `taskset -c 0-7` in front; tests under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. One test program that holds many breaks where you can. Your own databases and containers (`rp10-*`); scratch `~/.cache/rp10/` and `TMPDIR=/tmp/rp10`, deleted at the end; folder variables as `"${dir:?}"`; exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. No commit, no push, nothing changed in the worktree. Never `claude` or `codex`, no live server, no real chats, never `go clean -cache`, never `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

**Write** `~/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part2/review-10/review.json` in the format of `feature-dispatch/references/review-loop.md` (`"round": 10`, `"scope": "delta"`, `from` `707bc632af00ecf26f20bfcb2ce212178587cfb6`, the head; findings with `id` R10-1…, `severity`, `file_line`, `claim`, `scenario`), with `breaks/`, `probes/`, `logs/` beside it, and run `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 1d24be5aff27ed7700692cc22ecabcdb912700ac ~/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part2`; quote its last line. **If you refuse, list everything you know in one go,** with scenario and smallest cure.
**Report:** verdict, findings, each point answered, `ac_status[]` for the ACs run, breaks asked and graded, what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills yourself). Never push, post or commit. End with: `MAIN SESSION: check and save these skill_lessons now.`





## Added when the head was known (3a82428; 9 test files, +270/-128)
- `TestContinueAndShareFindTheChatAForkWasMadeFrom` was removed; its content is now in AC21's test. Compare the two row by row: every door, both tools, one and two messages, 0 requests.
- The builder names two old breaks that no AC's own test catches: `s21-noted-twice` (only `TestTheFolderBehindALink`) and `u05-switch-finds-alone` (only the large random run). Judge: would a real mistake there stay green in the normal suite, and does it touch an approved rule?
- The newest papers are in `builder-3/final/3a82428/` (use its `words.md`).
