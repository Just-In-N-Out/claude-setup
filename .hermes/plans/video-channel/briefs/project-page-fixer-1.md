# Fixer brief 1: bring the FallForge 3D page up to today's state (Mini)

Role: fresh fixer, test first. Work only in `/home/justin/video-channel/site` (own local git, no remote, head `614f006`).
Load `engineering-best-practices`, `test-driven-development`, `git-commit-rules`. Read first: the approved plan and `follow-ups.md` in
`~/.hermes/plans/video-channel/evidence/project-page/`, and the limits and truth rules in `~/.hermes/plans/video-channel/briefs/project-page-planner.md`.
Justin (2026-12-21): "It still says only a 75-second rough igloo exists ... update the local page to the verified current state."

## Facts, to be checked by you in the files before you use them
- Igloo: a complete version exists, 1080x1920, about 70 seconds (69.8 s), in a clean animated look. Small picture fixes are still being made. Not
  posted. Do not call it finished.
- Take new frames only from `/home/justin/video-channel/videos/001-igloo/out/final-2.mp4` (a kept copy). `final.mp4` is being replaced, so never read it.
  Avoid 42 to 44, 49 to 51 and 54 to 60 s, which are being changed. Choose moments whose burned-in caption is not cut off in a silly way.
- YouTube upload tool: works from start to end against a made-up YouTube on this computer; never connected to a real account; still in review. Its
  code is on the branch `youtube-uploader`. Label "Being built". It has uploaded nothing.
- No TikTok connection, nothing is posted automatically: still true.
- The video uses no Poly Haven picture in the moments its maker tested (`videos/001-igloo/licences.md`). Check it for the frames you use and drop
  the texture credit if it no longer applies. Font credits stay.
- AI: the project's files give the script, 3D scenes and sound to AI agents. Say it plainly: "AI agents make the script, the 3D scenes and the sound.
  The owner decides what gets made."
- The date line: today, 21 December 2026.
## Work
- Do every point of `follow-ups.md`. The tests must fail when the page is out of date: tie the length, the frames and the state to their proof
  files (for example the length read from the film the frames come from), so that this cannot happen again unnoticed.
- `claims.json`: every sentence with the right proof. No privacy, terms or approval claims, no link to the drafts, nothing invented.
- Other agents are working on the film and the uploader: read only there, no graphics card, under 2 GB, never open `~/.config/video-channel/`.
- A preview server on port 8765 serves `site/public`; leave it running. Nothing is installed, deployed or posted.
- Proof (screenshots at 390 and 1440 px, all checks, each new check seen failing first) in `.../evidence/project-page/fix-1/`. Commit named files with
  git's own identity, no lines naming an AI. Aim for 12 minutes.
Stop at `ready-for-next-review`. Final message: status, last commit, old and new sentences side by side with their proof, tests, `ac_status`,
`skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
