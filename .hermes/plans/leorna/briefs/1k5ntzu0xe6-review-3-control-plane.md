# REVIEWER brief, round 3 (fix commits only): 1k5ntzu0xe6, taking back a share deletes the copy — leorna-control-plane

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/review-3/` and your scratch `~/.cache/xe6r3/` (`TMPDIR=/tmp/xe6r3`; delete both at the end).
**Range:** **`1232f409ec2a6ba6dac7483de03b53fcbd2cc4ad..HEAD`** (your prompt names HEAD; fixer 2's commits for R2-1, R2-3 and R2-2) and what they touch. Your own detached `git clone --shared` at HEAD.
**Contract:** `evidence/1k5ntzu0xe6/plan-approved.md` with `justin-decisions.md`. The fixer's job: `briefs/1k5ntzu0xe6-fixer-2-control-plane.md`; its evidence: `evidence/1k5ntzu0xe6/fixer-2/`; the findings with probes: `evidence/1k5ntzu0xe6/review-2/`.
**The rules for tests, load, skills, output and safety in `briefs/1k5ntzu0xe6-review-2-control-plane.md` and `…-review-1-…` apply.** `review.json`: `"round": 3, "scope": "delta", "from": "1232f409ec2a6ba6dac7483de03b53fcbd2cc4ad"`, your HEAD, ids `R3-n`; then run `review-check.sh --repo <your clone> --base 249e35df0cc9fa17e4ac785d1b9f403905632bdb evidence/1k5ntzu0xe6` and quote its last line.
This code deletes people's data on a real server that is updated next.

## What to look at hardest
1. **The time limit of an upload:** it now starts when the text has been read, with a cap so that the answer comes before the app gives up at 15 s. Slow body, trickling body (one byte a second), body that stops, no body; with a store that hangs, with both; sign-in slow before it. Can a slow sender hold a connection or a database connection longer than before (many at once)? Do share and take-back still answer in time?
2. **0 rows marked means roll back and 404:** the reviewer's exact order; the same order with the first request in each other gap; pressing Share again after a lost answer still gives the one share; two people sharing the same chat; an upload that the nightly clean-up deletes in the same second; old clients (`249e35d`'s app) and the new one that sends the messages again (`9df598d` in leorna-client).
3. **Nothing left behind and nothing too much deleted** after every order, in PostgreSQL, ClickHouse and MongoDB.
4. **The Makefile and the tests that now run side by side:** can they disturb each other (one shared database, names, counts over all rows)? Run the package three times. `-timeout 20m` in the right target, nothing under `.github/`.
Rerun at least 8 of the fixer's breaks and at least 8 of your own. A P0–P2 needs a concrete real-use scenario with steps; anything else is P3. R2-4 to R2-6 are follow-ups already. Justin wants no new cards.
