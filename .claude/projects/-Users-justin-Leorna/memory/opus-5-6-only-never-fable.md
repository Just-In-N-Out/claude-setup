---
name: opus-5-6-only-never-fable
description: From 2026-12-21, for all projects, every pipeline agent runs on Opus 5.6 at its role's effort; Fable is never used
metadata:
  type: feedback
---

Every pipeline agent runs on Opus 5.6 (`model: "opus"`), never Fable: every role and the main session at high, never xhigh (Justin, 2026-12-24: "switch all opus from now on to opus 5.6 high ok no more xhigh"; before that the builder and AC auditor ran at xhigh).

**Why:** Justin, 2026-12-21, after Opus 5.6 came out: "from now own update the skill for it never to use fable switch everuything to opus 5.6 and the respective strength". The all-Opus choice for the ctxsw-batch1 conversation became the standing rule.

**How to apply:** the rule text is in CLAUDE.md "Agent models" and feature-dispatch. After a model or CLI change, check what an agent really runs on with `grep -oE '"model":"[^"]*"'` on its output file (the alias `opus` gave `claude-opus-5-6` on 2026-12-21).
