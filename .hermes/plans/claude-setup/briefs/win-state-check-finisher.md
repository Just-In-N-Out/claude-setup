# FINISHER brief (Mini): win-state-check — rebase and rebase receipt

**Role:** finisher, step 1 only. **Model/effort:** Opus 5.5, high. `ac-check.sh --reviews` printed `ALL ACCEPTED: 8 of 8 ACs on b65efb5` (`/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/ac-check-b65efb5.txt`).
Setup-repo worktree `/home/justin/.claude-setup-wt/win-state-check`, branch `win-state-check`, accepted head `b65efb5a8edfb86cff6437ae41dec2ae73a4b7fe`, base `e3b849168fbc42d87a9d2e4d03eb6988c1ccee31`. Plan: `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/plan-approved.md` ("After acceptance"). Your folder: `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/finisher/`.

## Do
1. In the worktree: `git rebase main` (local setup `main` as it is now; `git --git-dir=$HOME/.claude-setup.git rev-parse main` first and record it). gates.md and leorna SKILL.md change often (lessons, other sessions): on a conflict keep both meanings, never drop main's lines, and say exactly which hunks you resolved.
2. Per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` ("Setup-repo stories" and the rebase receipt): if the rebase resolved no conflict, rerun every AC's test (AC1–AC8, AC7 read-only on the real desktop) on the new head into `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/rebase/receipt-<head7>.log` in the format that section gives. If you resolved a conflict, stop with `needs-review` and the resolved hunks.
3. Commits plain (identity from git config, no AI attribution lines). Don't merge into main, don't run `sync.sh`, don't touch live files: the main session fast-forwards main straight after you report. Never stash, commit or discard anything in `$HOME`.

## Skills
`engineering-best-practices`, `git-commit-rules`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`. Never write Justin's Windows state; never print a real Run name whole.

## Return
`{status: rebased|needs-review|stopped, main_at_rebase, new_head, conflicts[], receipt, found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
