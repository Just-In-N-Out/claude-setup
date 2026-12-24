# Fixer 16: 1k5ntzu0jhv, the complete list of review 19 (R19-1 to R19-5, plus the cheap P3s; tests only)

**STATUS: waits for Justin's answer** (review 19 has no fewer P2 than review 18, so `review-check.sh` asks him). Dispatch only once `evidence/1k5ntzu0jhv/review-19/justin.json` holds his words; if he chose "one more round per card, then the follow-up list", say so in the dispatch.

You are a fresh FIXER. Card 1k5ntzu0jhv (usage-limit offer), leorna-client. Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1-fix12`, branch `feat/1k5ntzu0jhv-ctxsw-batch1-fix12`, head `d50c80c07db5002c0b95333550b4b54a92668da9`. The program is right: change test files only.

**Load with the Skill tool:** `leorna` (fixer), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`.
**Read:** `leorna/references/gates.md`, both `references/repeat-mistakes.md` files (leorna, feature-dispatch); in `~/.hermes/plans/leorna/evidence/1k5ntzu0jhv/`: `plan-approved.md`, `justin-decisions.md`, `follow-ups.md`, `review-19/` (`review.json`, `pairings.md` = the complete table, `cure.diff`, `breaks.txt`, `bin/`), `review-18/review.json`, `fixer-14/histories.md`.

## Do
1. **R19-1 to R19-5:** `cure.diff` closes all five on the reviewer's copy. Check each line against the plan's words before you take it; don't take it blindly. AC5 gets the two real distances too (the weekly limit after a 5-hour one, the 5-hour limit inside a weekly period).
2. **Every other hole in `pairings.md`** that a person can meet, with its smallest line; and the cheap P3s R19-6, R19-7, R19-9, R19-11. What you leave: named with the reason.
3. **Nothing weaker:** every break that 94a0ea8's tests or d50c80c's tests killed is killed now. Run the whole list (fixer 12's 42, review 18's 21, fixer 14's 45, review 19's 26) on the new tests; whatever an older test killed and yours doesn't is a mistake of this fix.
4. **Breaks of your own:** at least ten, limited to one tool and one place where that matters.
5. **Tests:** AC1 to AC9 by exact name with -race (AC3 and AC7 three times, shuffled); `./chatupload/limits` whole with -race; page tests; gofmt, lint, vet for Linux, Windows and darwin, gitleaks on the commit, authors, no `.github/` or `CLAUDE.md`. No `make check`. AC10 to AC12: not touched, say so.
6. One commit, message `test(1k5ntzu0jhv): …`, plain git (no author override, no AI lines), from a shell with the normal HOME. No push.

**Load on the PC:** heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, at most two waiting at a time, many small jobs in one turn of about 10 minutes; tests run by hand under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. One test program that holds many breaks where you can. Your own databases and containers (`jf16-*`); scratch `~/.cache/jf16/` and `TMPDIR=/tmp/jf16`, deleted at the end; folder variables as `"${dir:?}"`; exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. Never `claude` or `codex`, no live server, no real chats, never `go clean -cache`, never `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

**Evidence:** `~/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-16/`.
**Report:** `status: ready-for-review`, commit, each finding with red and green, what stays open and why, breaks with the line that caught them, `ac_status[]`, gates with exit codes, what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills yourself). End with: `MAIN SESSION: check and save these skill_lessons now.`
