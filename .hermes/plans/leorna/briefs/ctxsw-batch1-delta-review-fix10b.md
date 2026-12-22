# REVIEWER brief (very short delta, combined batch head): the last three small test gaps — leorna-client

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. All paths under `/home/justin/.hermes/plans/leorna/`.
**Range:** `87f8c125a2877f181f0e6926eb74ca1fa01640c3..HEAD` (your prompt names HEAD) on `feat/1k5ntzu0jhu-ctxsw-batch1-fix10`, story base `3f83b0c923cb247b65cecd2138328b96e1e843a7`. Tests only: check that yourself. They close R16-3 (jhu AC1, AC4), R14-1 (jhv page) and R13-1 (jjv AC1) of the last review.
**The load, skills, rules, output and safety sections of `briefs/ctxsw-batch1-delta-review-fix10.md` apply**, with scratch `~/.cache/dr17/`, `TMPDIR=/tmp/dr17`, containers `dr17-*`, `"from": "87f8c125a2877f181f0e6926eb74ca1fa01640c3"`, and the files `evidence/1k5ntzu0jhu/review-17/` (N 17, ids R17-n), `evidence/1k5ntzu0jhv/review-15/` (N 15, R15-n), `evidence/1k5ntzu0jjv/review-14/` (N 14, R14-n).

## Look at
1. No product file changed, no assertion got weaker, nothing vanished.
2. The last review's five surviving breaks (two of R16-3, two of R14-1, one of R13-1) fail now at the named line; at least six breaks of your own in the new cases.
3. **For the three cards' criteria that changed since 908ba7d (jjv AC1, AC2, AC3, AC6, AC8; jhu AC1, AC3, AC4; jhv AC8, AC9): is any combination of tool × place × state in the criterion's words still held by no test?** Name each with the smallest test line; the blind checks that follow refuse exactly this.
4. Light gates, the changed tests alone by exact name, page tests. `make check` and the full end-to-end run with `-race` on HEAD: read the fixer's logs at the end; if they aren't there yet, name them as open. Don't run those two.
