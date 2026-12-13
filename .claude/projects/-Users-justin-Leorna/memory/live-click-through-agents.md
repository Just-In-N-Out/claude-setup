---
name: live-click-through-agents
description: Justin wants agents to click through the live site after a deploy (per story plus a whole-app walk), not only run scripted live checks; any project with a live site
metadata:
  type: feedback
---
After a live deploy, Justin wants one or more agents to live-click through the live site in a real browser and double-check everything works, on top of the scripted per-AC live checks ("I would like the agent, or multiple agents, to live-click through the live site if there is one and to double-check everything works and all", 2026-12-13).

**Why:** scripted checks prove the ACs; a user-style walk catches what nobody scripted (broken links, a page another story changed, errors on screen).

**How to apply:** one click-through agent per story on its pages plus one whole-app walk, taking turns under the live lock, read-mostly (put back anything changed, never delete, demo sign-in only, address masked in pictures). Procedure step 7 of `feature-dispatch/references/batch-combine.md`; also do it for single stories with a live site. Related: [[leorna-live-server-for-agent-checks]], [[leorna-batch-build-then-combine]].
