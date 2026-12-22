# Reviewer brief, round 1: FallForge 3D project page (Mini)

Role: fresh, separate reviewer. Report only: change nothing in the repo. You also do the verifier's work on the acceptance criteria.
Load `requesting-code-review`, `code-review-practice`, `frontend-accessibility-audit`. Read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`, `references/review-loop.md` and `references/ac-verification.md`
beside it: they set the formats of `review.json` and `ac.json`.
- Repo `/home/justin/video-channel/site` (own local git, no remote), base `398acb3`, head `614f006`. Review the whole story.
- Approved plan: `~/.hermes/plans/video-channel/evidence/project-page/plan-approved.md`. Limits and truth rules:
  `~/.hermes/plans/video-channel/briefs/project-page-planner.md`.
- Known and allowed: the upload tool is labelled "Being built" instead of "Planned", since its first code was committed on 2026-12-21 (branch
  `youtube-uploader`, local only). Judge whether the words are true today.
- Look hardest at truth: is every sentence backed by a real file, is anything invented, does anything suggest TikTok, Google or YouTube approval,
  users, or a service? Any private data in files or picture metadata? Look at the page yourself at 390 and 1440 px and judge the design as well.
- Hard limits: nothing installed, deployed, posted or signed in; never open `~/.config/video-channel/`; `videos/` read only; stop any server you start.
- Shared PC: exit 137 or 143 may be a memory kill, check `journalctl -u earlyoom`.
Write `~/.hermes/plans/video-channel/evidence/project-page/review-1/review.json` and `.../verifier/ac.json` with their logs and one screenshot per AC.
Final message: `verdict`, findings with severity and a real-use scenario, `ac_status` per AC, `skill_lessons` (list of {skill, lesson, evidence,
enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
