---
name: leorna-pi3-cards-planner-writes-acs
description: "PI-3 Polish cards and Bugs/Improvement Ideas items have no ACs or verification; the planner writes proposed ACs plus how each is verified, live where it can be"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f787f966-0a4a-44d1-9c65-c94c3179caa5
  modified: 2026-12-09T20:51:16.849Z
---

Leorna PI-3 work items (the Sprint 12+ "Polish: <workflow>" cards and the items in the Bugs list `901423340470` / Improvement Ideas list `901423340471`) mostly have no acceptance criteria and no verification steps. Justin (2026-12-09): the **planner agent creates them**. For each item the planner writes proposed ACs (marked **proposed**), and under each one the **verification**: what is checked, where (test, screenshot, live server), and the expected result. An AC that can be checked on the live server ([[leorna-live-server-for-agent-checks]]) says so and names the page and the clicks.

**Why:** the cards only say "implement the accepted improvements" and "bugs fixed pass CI and the delivery gate", which gives the verifier and auditor nothing to prove.

**How to apply:** in every planner brief for these items, require proposed ACs plus a verification line per AC. Don't write the ACs in the main session; list them to Justin when showing the plan, since "go" approves them. Never write them back into ClickUp unless he says to.
