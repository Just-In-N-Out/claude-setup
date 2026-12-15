---
name: speak-coach-v1-status
description: speak-coach v1 (stammer/public-speaking practice app) merged into local main 2026-12-14; live checks AC23–AC26 owed to Justin; follow-ups listed
metadata:
  type: project
---
speak-coach v1 was merged into local `main` of `~/speak-coach` at `33fa7cc` on 2026-12-14 (ac-check: READY FOR THE USER, 22 of 26 ACs proven by verifier and blind auditor). `main` pushed 2026-12-15 to private repo `Just-In-N-Out/speak-coach` (remote `origin`, SSH as personal account) so Justin can pull it on his MacBook; the story branches stayed local.

**Why:** Justin's own practice app for his stammer and filler words; everything runs locally and free (no API key).

**How to apply:** the live ACs AC23–AC26 (real camera/mic/headphones session, own voice filler check, read-along through headphones, five partner replies) are owed to Justin; record his results before calling the story done. Start: Ubuntu terminal, `cd ~/speak-coach && npm start`, open http://localhost:4173 in Chrome. Known limits Justin accepted (R4-2, R5-1: cards ending in a word the Vosk model can't hear, like "Leorna") plus all P3s are in `~/.hermes/plans/speak-coach/evidence/speak-coach-v1/follow-ups.md`; the suggested next story is teaching the app his own words (custom vocabulary). Old worktrees under `~/speak-coach-wt/` and stale branch `speak-coach-v1` can be cleaned up once he's happy. Related: [[desktop-freezes-under-agent-load]].
