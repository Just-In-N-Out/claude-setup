---
name: update-videos-short
description: Justin's team update videos are short (30-60 s, important parts only, no script review); architecture explainers are one connected story at a middle technical level, 2-2.5 min
metadata:
  type: feedback
---

When Justin asks for videos explaining what we changed (2026-12-15, Sprint 12), he wants **3–4 short landscape videos, each cut to the important parts** (about 30–60 s, one sentence per change), not 2–4 minute walkthroughs: "i do not need a youtube video… cut them as much as possible to show the important parts". He also said "no need to show the script. Just keep building": plan with defaults and build without a script-approval stop.

**Why:** he corrected my 2–4 min plan right away; the audience is the team, not YouTube.
**How to apply:** default to short cuts and drop invisible changes; show him finished drafts, not scripts. Method and taste from his Mac: [[demo-video-toolchain-mac]], [[leorna-shorts-structure]] (in the -Users-justin memory folder).

**Architecture explainers are different (Justin, 2026-12-19):** v1 of the context-switching architecture video (92 s, one card per story) was "clunky and chunky". He wants one connected story: an overview first, each part following from the one before and saying *why* it's built that way, smooth pans with no hard cuts, and a recap. 2–2.5 min is fine. The audience is Christian (CTO) plus the team, so pitch it at a middle level: plain words aloud, technical detail (method + path, PKCE, storage roles) on the on-screen cards.

**Feature showcase for the team (Justin, 2026-12-23):** 2–2.5 min: what you couldn't do before, the features at a glance, live demo, sharing, why it helps the team. He asked for it as a skill: `team-video` (`~/.hermes/skills/software-development/team-video/SKILL.md`), which holds all video rules now; add new ones there.
