# Reviewer brief, round 2: the homepage update (Mini, delta)

Role: fresh, separate reviewer, report only. Load `requesting-code-review`, `code-review-practice`. Read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `references/review-loop.md` beside it.
- Repo `/home/justin/video-channel/site`, base `398acb3`; review the commit `614f006..d12283a` and what it touches. Another agent is building on top in
  that folder right now: work only on your own copy (`git -C /home/justin/video-channel/site archive d12283a | tar -x -C <your folder>`; the tests take
  `PROJECT_DIR=/home/justin/video-channel`).
- Approved plan: `~/.hermes/plans/video-channel/evidence/project-page/plan-approved-2.md` (amendment 1 first). Earlier review: `review-1/`.
- Truth is the main point: is each new sentence true today, against its proof file? Judge this one yourself: "It has never been connected to a real
  account, is still in review and has uploaded nothing" (look at the uploader's repo, its evidence folder and briefs; never open
  `~/.config/video-channel/`). Is anything too strong ("in a clean animated look", "it works from start to end")?
- Are the new "up to date" tests sound, or will they block normal work or pass when the page is wrong?
- Is anything private in `public/` (files, picture metadata, paths, names)? List every file in it with its size.
- Look at the page at 390 and 1440 px. No installs, no deploy, no graphics card, under 2 GB, stop your own servers and browsers.
Write `.../evidence/project-page/review-2/review.json` (reviewed head d12283a). Aim for 8 minutes. Final message: `verdict`, findings with severity and
scenario, `ac_status` for AC1 to AC8, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.
