---
name: all-roles-opus
description: From 2026-12-20 every pipeline role runs on Opus 5.5 — no more Fable (planner and round-1 reviewer included)
metadata:
  type: feedback
---
Every pipeline agent runs on Opus 5.5: planner and round-1 reviewer move from Fable 5.2 high to Opus 5.5 high; builder and AC auditor stay Opus 5.5 xhigh; everyone else Opus 5.5 high. Justin, 2026-12-20: "from now on run everything on opus 5.5 okk no more fable", then "no more fable all opus 5.5".

**Why:** his call; it replaces the 2026-11-10 routing in CLAUDE.md "Agent models" until the rule files are updated (job `pipeline-all-opus`).

**How to apply:** pass `model: "opus"` to every Agent call, whatever an older brief, skill or CLAUDE.md line says; keep the role's effort. Related: [[medium-findings-get-fixed]]
