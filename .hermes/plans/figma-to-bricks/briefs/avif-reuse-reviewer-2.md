# Role: reviewer round 2 (Opus 5.5, high): avif-reuse, fixer 1's commit (Mini; report only)
Read and follow `/home/justin/.hermes/plans/figma-to-bricks/briefs/_reviewer-common-2026-11-15.md` (ignore its deadline line; note its "Own HOME" line: link chrome-for-testing, chrome-libs and the AVIF encoder). Also read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md`. You never saw the build or the fix. TMPDIR `~/.cache/avrr2` (create it). Short job: about 30 minutes.

## What to review
Repo FigmaToBricksV2. In your own worktree: `git checkout --detach 19ddb0833b75a7f58e493c951fefd9fa23db87c5` (branch `avif-reuse-fix1`, one commit on review 1's head `eb0eb0b4`). Base for the job: `20c32ed9`. Review only the fix and what it touches: `git diff eb0eb0b4 19ddb083`. Review 1: `/home/justin/.hermes/plans/figma-to-bricks/evidence/avif-reuse/review-1/review.json` (R1-1 and the summary.ts:35 nit were to be fixed). Approved plan (read-only): `/home/justin/.hermes/plans/figma-to-bricks/evidence/avif-reuse/plan-approved.md`. Don't read `evidence/avif-reuse/fixer-1/` as proof.

Justin asked (2026-12-03, "Fix it first"): the run's closing line names every older copy the run listed (or points at `older-copies.txt` with its count) and says to delete them only once every page and template showing them has been pasted again; fix "The 1 older item stay".

## Do
1. Is R1-1 fixed as asked, true for every run shape (one copy, several, quality-80 and as-served kinds, a run that only re-lists, `--as-served`, a dry run, Upload together of two scans, site:import and site:upload), with no other printed line changed and the uploader rules intact (only GETs for old copies, the typed yes, nothing deleted)? Does the new supporting test fail on eb0eb0b4 and pass on the head (run it both ways yourself)? Website importer job: P0–P2 only for bugs a real upload or normal use hits; edge cases P3.
2. `npm run check` (9G scope, no `F2B_*` exported) and the plan's six web files one at a time (4G, no-network namespace).
3. Write `/home/justin/.hermes/plans/figma-to-bricks/evidence/avif-reuse/review-2/review.json` and self-check with `review-check.sh --repo <your worktree> --base 20c32ed9 /home/justin/.hermes/plans/figma-to-bricks/evidence/avif-reuse`; quote its last line. Return `verdict` and `ac_status` (your own runs of the ACs the fix touches: AC3, AC4 and AC10).
Offline only; the WordPress and alttext.ai stand-ins only; never read `site-passwords.json` or `alttext-key`; never write the real `~/.config/figma-to-bricks/`.
