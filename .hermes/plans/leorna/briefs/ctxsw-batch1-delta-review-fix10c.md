# REVIEWER brief (very short delta, combined batch head): the last test holes of three cards — leorna-client

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. All paths under `/home/justin/.hermes/plans/leorna/`.
**Range:** `96b92672ed567e7c09a37801aa0590d3fdb33f51..5ee720009d79e338d5d0bf753adb2315cd25cc4c` on `feat/1k5ntzu0jhu-ctxsw-batch1-fix10`, story base `3f83b0c923cb247b65cecd2138328b96e1e843a7`. 12 files, tests only: check that yourself. They close the eight P3 of the last review (jhu review-17, jhv review-15, jjv review-14), the hook test of 1k5ntzu0b0t and the time limit in `toolhooks/lock_test.go`.
**The load, skills, rules, output and safety sections of `briefs/ctxsw-batch1-delta-review-fix10.md` apply**, with scratch `~/.cache/dr18/`, `TMPDIR=/tmp/dr18`, containers `dr18-*`, `"from": "96b92672ed567e7c09a37801aa0590d3fdb33f51"`, and the files `evidence/1k5ntzu0jhu/review-18/` (N 18, ids R18-n), `evidence/1k5ntzu0jhv/review-16/` (N 16, R16-n), `evidence/1k5ntzu0jjv/review-15/` (N 15, R15-n). Every test program gets an empty HOME: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`; scripts through `turn.sh bash <script>`; folder variables as `"${dir:?}"`.

## Look at
1. No product file changed, no assertion got weaker, no case vanished: 288 lines went, so read each removed line and find where its assertion lives now (loops over places and tools). A loop must fail when its list is empty or shorter than the criterion's words.
2. A subtest that uses the outer test's `t`, a loop variable caught wrongly, a `t.Skip`, an early `return` in a loop: each hides later failures.
3. The breaks behind the eight findings (exact lines in the last reviews' files) fail now at the named line; rerun at least 12 of the fixer's 61 (`evidence/ctxsw-batch1/fixer-10/mutants/new3.txt`, `new3-answers.txt`) and at least 10 of your own in the new loops.
4. **Is any combination of tool × place × state in the words of jhu AC1 to AC4, jhv AC1 to AC10, jjv AC1 to AC8 still held by no test?** Name each with the smallest line. The blind checks follow and refuse exactly this.
5. Time: jhu AC1 and AC3 now take about 55 s each. Fine under the 600 s limit of the package also with `-race` on a busy PC?
6. Light gates, the changed tests alone by exact name, page tests. `make check` and the whole end-to-end run with `-race` on this head are the fixer's: read the logs at the end; if they aren't there yet, name them as open.
Say on the last line of each card's verdict what `review-check.sh` prints for its folder.
