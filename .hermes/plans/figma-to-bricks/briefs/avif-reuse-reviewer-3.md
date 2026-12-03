# Role: reviewer round 3 (Opus 5.5, high): avif-reuse, delta after the rebase (Mini; report only)
Read and follow `/home/justin/.hermes/plans/figma-to-bricks/briefs/_reviewer-common-2026-11-15.md` (ignore its deadline line). Also read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md`. TMPDIR `~/.cache/avr-rv3` (create it; it must not exist yet). Short job: about 20 minutes.

## Why
Review 2 (the fix), verifier 2 and the blind auditor accepted head `19ddb083` (branch `avif-reuse-fix1`, base `20c32ed9`). A finisher then added one docs-only commit (the ledger moved to `docs/plans/2026-12-03-avif-reuse-ledger.md` with a Fixer 1 note and a Merged line) and rebased onto local main `80acd1dd` (Builds 2026-12-03.1, .2 and .3), with one conflict in `docs/HANDOFF.md` only. New head `42922b7fd8f2cfaef8d48e4b00654acbd64170a7` (branch `avif-reuse-fin`). Justin's rule (notes-only rebase): a short delta review proving code identity and whole notes, plus the receipt of every AC test re-run on the new head; no new verifier or auditor.

## Do
1. In your own worktree: `git checkout --detach 42922b7fd8f2cfaef8d48e4b00654acbd64170a7`.
2. Prove code identity yourself: `git diff 20c32ed9 19ddb083 -- . ':!docs' ':!.superpowers'` against `git diff 80acd1dd 42922b7f -- . ':!docs'` with `^index ` and `^@@ ` lines removed (the finisher's copy is `evidence/avif-reuse/rebase/code-identity.txt`; redo it).
3. Review what changed since 19ddb083: the docs commit and the HANDOFF conflict resolution (`git range-diff 20c32ed9..19ddb083 80acd1dd..42922b7f`; `diff3 -m` of old head / old base / new base and each conflict's two orders, one `cmp`-equal to the new HANDOFF): every job's section whole and word for word, newest first; 3gf, 3ge, 3gd, 3gc, 3gb each once; fixer 1's HANDOFF line kept.
4. Check the receipt `/home/justin/.hermes/plans/figma-to-bricks/evidence/avif-reuse/rebase/receipt-42922b7.log` (HEAD= first, EXIT=0 last, AC1–AC10 each ok) and rerun AC1 yourself on the new head as a spot check (no `F2B_*` exported, 4G scope).
5. Write `/home/justin/.hermes/plans/figma-to-bricks/evidence/avif-reuse/review-3/review.json` (scope: the commits since 19ddb083) and self-check with `review-check.sh --repo <your worktree> --base 80acd1dd /home/justin/.hermes/plans/figma-to-bricks/evidence/avif-reuse`; quote its last line. Return `verdict` and `ac_status` (the receipt's AC results).
Report only; change no source. Offline; never load a live site; never read `site-passwords.json` or `alttext-key`.
