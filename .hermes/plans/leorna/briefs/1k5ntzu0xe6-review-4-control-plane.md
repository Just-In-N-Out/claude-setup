# REVIEWER brief, round 4 (tests only): 1k5ntzu0xe6, taking back a share deletes the copy — leorna-control-plane

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/review-4/` and your scratch `~/.cache/xe6r4/` (`TMPDIR=/tmp/xe6r4`; delete both at the end).
**Range:** **`689981526243ea5ca6265666bbd1923e49f010e9..8f732fdc8d92b4ddb59e41d927e1db57e1c1b4b0`** (one commit: README half sentence and four test files). Your own detached `git clone --shared` at HEAD.
**Contract:** `evidence/1k5ntzu0xe6/plan-approved.md` with `justin-decisions.md`. The fixer's job: `briefs/1k5ntzu0xe6-fixer-3-control-plane.md`; its evidence: `evidence/1k5ntzu0xe6/fixer-3/` (`pairings.md`, `mutants/results.tsv`, `gates/`); the findings it closes: `evidence/1k5ntzu0xe6/review-3/review.json`.
**The rules for tests, load, skills, output and safety in `briefs/1k5ntzu0xe6-review-2-control-plane.md` and `…-review-1-…` apply.** `review.json`: `"round": 4, "scope": "delta", "from": "689981526243ea5ca6265666bbd1923e49f010e9"`, HEAD, ids `R4-n`; then run `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone> --base 249e35df0cc9fa17e4ac785d1b9f403905632bdb /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6` and quote its last line.

## What to check
1. No product line changed; no case gone, no assertion weaker, no skip added (the old `< 3 s` clock line was replaced: does the new one still catch a limit that is too short AND one that is missing?).
2. R3-1, R3-2, R3-3 are closed: each with its break, red at the named line.
3. **The complete table:** `fixer-3/pairings.md` against the words of AC1 to AC5 and AC7 to AC9. Take every placeholder, "or", "each", "both" of each criterion and look whether the criterion's own test runs every pairing. The holes it says are left on purpose: is each reason true? A blind check comes next and refuses untested pairings, so what you miss here costs a round.
4. Expected values that come from the product itself count as a gap.
5. At least 10 of the fixer's 50 new breaks (picked by you) and at least 10 of your own in the new cases; the changed tests three times with `-race`, once shuffled, alone by exact name.
6. `make -k check` was green once on this head (`fixer-3/gates/`): open the log, confirm head, date and exit; don't run it again.

A P0–P2 needs a concrete real-use scenario with steps; anything else is P3. Justin wants no new cards.
**Load:** heavy steps as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh bash <script>` in a background run, one waiter at a time, at most about 10 minutes a turn, under the 4 GB cap; read and write everything first, queue last. `/tmp` is memory: small files only, never list `/tmp/*` in a loop. Folder variables as `"${dir:?}"`. Check that a fixed port is free before you start a server on it.
**Return:** verdict, last line of review-check, findings, ac_status[], breaks, gates, table_holes, found_else, skill_lessons[{skill, lesson, evidence, enforce}] (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`
