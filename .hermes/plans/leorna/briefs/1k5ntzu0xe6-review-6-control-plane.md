# REVIEWER brief, round 6 (tests only, very short): 1k5ntzu0xe6 server part — leorna-control-plane

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/review-6/` and your scratch `~/.cache/xe6r6/` (`TMPDIR=/tmp/xe6r6`; delete both at the end).
**Range:** **`1dd82c02ad3415f34b7b7974a3c83b6dd9f79985..b712447c65b95ba4453e70b873df1e1ebad1c762`**, two test files. Your own detached `git clone --shared` of `/home/justin/Leorna/leorna-control-plane` at that head.
**Contract:** `evidence/1k5ntzu0xe6/plan-approved.md`, `justin-decisions.md`. **What was asked:** R5-1 to R5-6 of `review-5/review.json` and its `table_holes`; the fixer's tables and breaks are in `fixer-3/`.
**The load, skills, output and safety rules in `briefs/1k5ntzu0xe6-review-4-control-plane.md` apply**, with: folder `review-6`, ids `R6-n`, `"round": 6, "scope": "delta", "from": "1dd82c02ad3415f34b7b7974a3c83b6dd9f79985"`, containers and databases of your own named `xe6r6*`, `review-check.sh --repo <your clone> --base 249e35df0cc9fa17e4ac785d1b9f403905632bdb /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6`.

## Look at
1. No product line changed, no assertion weaker, no case gone.
2. The 22 breaks that survived review 5 are red now at the new lines; at least six of your own in the new cases.
3. **The complete table once more** for AC1 to AC5 and AC7 to AC9: every placeholder, "or", "each", "nobody", "never" and every number × the values their own tests use. Reviews 4 and 5 found their holes one by one; start from `review-5/pairings.md` and check that every open cell is closed; go through each criterion's words from left to right and write one row per word that carries a condition, also for company B and for the teammate. The verifier and the blind auditor come next and refuse exactly this. Save it as `pairings.md`.
4. The changed tests by exact name with `-race`, gofmt, vet, gitleaks. Lint, contracts-check and `make check` on this head are the fixer's: read the logs, name them if they are open.
A P0–P2 needs a concrete real-use scenario or a test that can't fail; anything else is P3.
A break for "every company or person but the first this process asked about" counts only with one test per process. If what is left is only cells that no realistic mistake would hit, say so plainly: this is the last short round before the verifier.
**Return:** verdict, last line of review-check, findings, ac_status[], breaks, gates, table_holes, found_else, skill_lessons[{skill, lesson, evidence, enforce}] (empty is normal), ending with `MAIN SESSION: check and save these skill_lessons now.`
