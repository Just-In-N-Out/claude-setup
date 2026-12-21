---
name: all-opus-high
description: From 2026-12-21 every pipeline role runs on Opus 5.6 at its role's effort (builder and auditor xhigh, the rest high); Fable is never used, in any project
metadata:
  type: feedback
---

From 2026-12-21 the pipeline never uses Fable. Every role runs on Opus 5.6 at its own effort: builder and AC auditor xhigh; planner, every reviewer, fixer, verifier, finisher and the main session high. Mini and Full both keep their full steps.

**Why:** Justin, 2026-12-21: "from now own update the skill for it never to use fable switch everuything to opus 5.6 and the respective strength". It ends the 2026-11-26 return to the role table with Fable ("use the original pipline with fabkle"), which had itself replaced 2026-11-18 "everything opus 5.5 high, no fable no xhigh; planner + builder only".

**How to apply:** `model: "opus"` on every Agent call, effort from the global role table. Related: [[review-round-cap]], [[run-without-stopping]].
