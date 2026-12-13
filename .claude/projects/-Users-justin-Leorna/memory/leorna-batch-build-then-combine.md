---
name: leorna-batch-build-then-combine
description: Justin's batch flow for Leorna stories - pick several combinable cards, one planner/builder each, combine into one branch, then review/verify/audit per story; tests and audits wait for the in-flight PR to merge
metadata:
  type: feedback
---
Justin (2026-12-13) wants stories done in batches: pick ~5 combinable ClickUp stories (same repo, one page or area each, so they combine with few conflicts), one planner and one builder per story in parallel, then combine all branches into one branch, then run review, verifier and blind auditor **per story** (separate agents) on the combined head, and open **one PR**. He also asked the same for already-built branches ("combine them all into one main branch so that we just do the fix once").

**Why:** fix merge conflicts once instead of per PR, and get one PR per batch.

**How to apply:** builders may build (test-first, touched packages only) while an earlier PR is still open, branching from that PR's head so they never conflict with it; no review, verifier, auditor, full `make check` or live check until that earlier PR merges and the batch is combined onto the new main. One live redeploy per batch. On merge, move every card to complete ([[leorna-pr-flow-per-repo-and-merge-status]]). Improvement Ideas list has no "in progress"/"complete" statuses (Bugs list does).
