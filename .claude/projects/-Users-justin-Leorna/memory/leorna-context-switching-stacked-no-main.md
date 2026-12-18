---
name: leorna-context-switching-stacked-no-main
description: "The five autonomous context-switching stories (1k5ntzu0b0k, b0p, b0q, b0t, b0u) stack on each other and never merge or bring in main"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 091eff3e-87cd-4e96-ab85-1f1c4e3debb8
  modified: 2026-12-18T23:07:28.255Z
---

Justin, 2026-12-18: "you never merge with `main` with these user stories and you build on top of each other." Story 1 (1k5ntzu0b0k) sits on Yan's draft PR #55 in the client and on `main` 0494fca in the control plane; story 2 (1k5ntzu0b0p) branches from story 1's branches, story 3 from story 2's, and so on. No role brings `main` in, merges into `main`, or rebases onto `main` for these stories.

**Why:** he wants the five parts as one stacked line of work built on each other, not each one re-based on a moving `main`.

**How to apply:** every planner, builder, fixer and finisher brief for these cards names the previous story's branch as the base and says "never merge or bring in main". This overrides the leorna skill's "bring main in before a PR" step for these stories; control-plane branch protection refuses to merge a branch behind `main`, so every hand-over lists, as Justin's decision for PR time, "bring `main` in once (then a fresh review, verifier and auditor) or hold the PR until the stack is ready", with what GitHub `main` changed since the base (1k5ntzu0b0k finisher: control-plane main moved 31 commits, overlapping `cmd/control-plane/main.go`, `internal/web/handler.go`, `delivery/stories.json`). Card list and decisions: `~/.hermes/plans/leorna/context-autoswitch-research.md`; see [[leorna-context-switching-design-sources]].
