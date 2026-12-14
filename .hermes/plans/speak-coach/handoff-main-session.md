# speak-coach-v1: main-session handoff (2026-12-13 ~21:00)

Pipeline: Full. Plan approved ("go" + free partner), plan-approved.md in evidence/speak-coach-v1/. Built in slices F1, F2, A, B, C, D, E, joined by I on `speak-coach-v1-i` (worktree /home/justin/speak-coach-wt/i, head 4d71fd0; base ec1c749 = main).
- Review round 1: split across 6 Fable reviewers (parts in evidence/speak-coach-v1/review-1/parts/, merged into review-1/review.json). review-check.sh: REVIEW AGAIN, 18 P0–P2 (1 P1: R1-301), 31 P3.
- Next: two fixers in parallel (briefs briefs/speak-coach-v1-fix1x-fixer.md and -fix1y-fixer.md; worktrees speak-coach-wt/fix1x, fix1y off 4d71fd0), then a merge agent (fixer role, Opus high) merges both into speak-coach-v1-i and runs the full suite, then review round 2 (full from ec1c749, Opus high; give it review-1/review.json and both fixers' answers), until MOVE ON; then verifier → blind auditor → ac-check.sh; then finisher (rebase on local main, ff merge into main per CLAUDE.md "Worktrees from claude -w"). 4 live ACs (AC23–AC26) owed to Justin.
- Commands: review-check.sh --repo /home/justin/speak-coach-wt/i --base ec1c7497742660f5a58e058af3d5beca6fd3c26f /home/justin/.hermes/plans/speak-coach/evidence/speak-coach-v1
- Machine: the desktop hung once (16:03) under 4 parallel builders; test runs use CPUQuota caps and an IO-pressure gate. The 1.1 GB partner model and all test models are in ~/.cache/speak-coach/models/.
- Follow-ups so far: notes-for-slices.md "Found elsewhere"/Low items + round-1 P3s (to go into evidence/.../follow-ups.md at MOVE ON).
- Offered (not started) enforce checks: ~/.hermes/plans/claude-setup/enforce-backlog.md (speak-coach-v1 lines).
