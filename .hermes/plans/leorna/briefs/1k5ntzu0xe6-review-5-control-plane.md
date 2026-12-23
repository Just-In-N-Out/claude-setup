# REVIEWER brief, round 5 (tests only, very short): 1k5ntzu0xe6 server part — leorna-control-plane

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/review-5/` and your scratch `~/.cache/xe6r5/` (`TMPDIR=/tmp/xe6r5`; delete both at the end).
**Range:** **`8f732fdc8d92b4ddb59e41d927e1db57e1c1b4b0..1dd82c02ad3415f34b7b7974a3c83b6dd9f79985`**, two test files. Your own detached `git clone --shared` of `/home/justin/Leorna/leorna-control-plane` at that head.
**Contract:** `evidence/1k5ntzu0xe6/plan-approved.md`, `justin-decisions.md`. **What was asked:** the five P3 of `review-4/review.json` and its `table_holes`; the fixer's tables and breaks are in `fixer-3/`.
**The load, skills, output and safety rules in `briefs/1k5ntzu0xe6-review-4-control-plane.md` apply**, with: folder `review-5`, ids `R5-n`, `"round": 5, "scope": "delta", "from": "8f732fdc8d92b4ddb59e41d927e1db57e1c1b4b0"`, containers and databases of your own named `xe6r5*`, `review-check.sh --repo <your clone> --base 249e35df0cc9fa17e4ac785d1b9f403905632bdb /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6`.

## Look at
1. No product line changed, no assertion weaker, no case gone.
2. The eight breaks that survived review 4 are red now at the new lines; at least six of your own in the new cases.
3. **The complete table once more** for AC1 to AC5 and AC7 to AC9: every placeholder, "or", "each", "nobody", "never" and every number × the values their own tests use. Review 4 found its five holes one by one; go through each criterion's words from left to right and write one row per word that carries a condition, also for company B and for the teammate. The verifier and the blind auditor come next and refuse exactly this. Save it as `pairings.md`.
4. The changed tests by exact name with `-race`, gofmt, vet, gitleaks. Lint, contracts-check and `make check` on this head are the fixer's: read the logs, name them if they are open.
A P0–P2 needs a concrete real-use scenario or a test that can't fail; anything else is P3.
**Return:** verdict, last line of review-check, findings, ac_status[], breaks, gates, table_holes, found_else, skill_lessons[{skill, lesson, evidence, enforce}] (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`
