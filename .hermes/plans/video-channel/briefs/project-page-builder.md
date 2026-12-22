# Builder brief: FallForge 3D project page (Mini, local draft)

Role: builder, test first. Plan: `~/.hermes/plans/video-channel/evidence/project-page/plan-approved.md`. Read it in full first; use its words exactly.
Work only in `/home/justin/video-channel/site/`, with its own local git repo and no remote (the project's own repo already ignores `site/`).
Load `engineering-best-practices`, `test-driven-development`, `frontend-design:frontend-design`, `frontend-accessibility-audit`, `git-commit-rules`. Read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` before you start.
- All limits and truth rules of `~/.hermes/plans/video-channel/briefs/project-page-planner.md` apply: nothing installed, deployed, posted or signed in,
  nothing invented, no policy, no private data, `~/.config/video-channel/` never opened, `videos/` read only.
- Two facts changed since the plan. The uploader is being built now in `/home/justin/video-channel-youtube` (branch `youtube-uploader`): its label may be
  "Being built", with "It cannot upload anything today" kept. And the igloo video is getting a less realistic look, so keep the four pictures easy to
  swap (same file names and sizes) and their captions true for the rough version.
- Chrome without a window is fine; no graphics card. Exit 137 or 143 may be a memory kill: check `journalctl -u earlyoom`.
- Proof in `~/.hermes/plans/video-channel/evidence/project-page/builder/`: full-page screenshots at 390 and 1440 px, one capture and log per AC.
- Commit in `site/` only, named files, git's own identity, no lines naming an AI. Leave no server running.
Stop at `ready-for-review`. Final message: status, last commit, files, tests with results, one line per AC with its proof, differences from the plan,
`found_else`, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.
