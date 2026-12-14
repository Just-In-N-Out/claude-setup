---
name: leorna-batch-build-then-combine
description: Justin's batch method (any project) - one agent per story, combine into one branch, full gates once, review/verify/audit per story, one PR; the full procedure lives in feature-dispatch/references/batch-combine.md
metadata:
  type: feedback
---
When Justin asks to pick several stories to combine, or to put built branches on one branch, follow `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/batch-combine.md` (also named in `~/.claude/CLAUDE.md` and the `leorna` skill). He said on 2026-12-13 to save it and use it every time, for any project and any kind of item, "not only Leorna".

**Why:** fix merge conflicts once, run the full gates once, one live check and one PR per batch, while every story keeps its own reviewer, verifier and blind auditor.

**How to apply:** planners may plan while an earlier batch's PR is open (from that PR's head), but **builders start only after that PR has merged** (Justin, 2026-12-14: "Batch 4 builders: wait for batch 3 to merge then start batch 4 builders"; replaces the earlier "builders may build while an earlier PR is open"), then branch from the merged main. No combining, review, verifier, auditor, full gates or live checks until it merges. On merge, move every card to complete ([[leorna-pr-flow-per-repo-and-merge-status]]).
