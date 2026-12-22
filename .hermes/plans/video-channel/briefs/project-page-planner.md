# Planner brief: FallForge 3D project page (local draft)

Role: planner (Mini mode: only the parts this touches, about 15 steps, short plan). You write a plan and change nothing else.
Project: `/home/justin/video-channel`. Load `engineering-best-practices`, `implementation-planning` and `frontend-design:frontend-design`. Read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

## What Justin asked (2026-12-21)
A FallForge 3D project page that he wants on Vercel later. For now: "In parallel with the existing YouTube work, inspect the actual project and
prepare a small local site for review using existing tools only. Describe only real, verified functionality and intended use; do not invent users,
capabilities, privacy practices, policies, or a demo. This is an own-account project, so do not imply it meets TikTok Direct Post eligibility. Do not
install software, deploy, sign in, authorize accounts, upload, publish, display or transmit credentials, or interrupt the YouTube work. Show the local
files and a preview when ready."

## Hard limits, for you and every later role
- No installs, no Vercel command or login, no deploy, no upload, no accounts, nothing published, no hosted preview link.
- Never open anything in `~/.config/video-channel/`. No name, email, account address, file path of this PC or key on the page or in its files.
- `videos/001-igloo` and everything for the YouTube uploader are read-only: other agents work there. Do not use the graphics card.
- Do not touch the project's root for git: the uploader job is planning that.

## Truth rules for the page
- Every sentence on the page is backed by a file in the project that you name in the plan (a claim list: sentence, proof, state). Three states only:
  works today, being built, planned. Being built and planned are labelled as such on the page.
- State on 2026-12-21: one video (the igloo) exists as a rough version, nothing has been posted; the voice, music, effects, script with sources and 3D
  scene are made on this PC; the YouTube uploader is only being planned; there is no TikTok integration and no automatic posting.
- It is for the owner's own channel. Say so plainly. Not a service, no sign-up, no users, no numbers, no quotes, no "coming soon" promises.
- TikTok: say nothing that suggests Direct Post, approval, partnership or eligibility. The same for Google and YouTube: no approval, no logos.
- No privacy policy, terms or statement about data handling. If a later step needs one (Google branding may), list that as an open point for
  Justin in the plan, not on the page.
- No fake demo. Real frames from our own video may be shown, labelled as frames from a work in progress. Nothing from `references/viral/`.
- Say honestly that the narration is a computer voice and that AI tools help make the videos, if the files support it.
- Link to a TikTok or YouTube account only if a plain public page load shows that it exists and is ours; otherwise no link.

## What to plan
- A small static site in `/home/justin/video-channel/site/`: plain HTML and CSS, no framework, no build step, no scripts from elsewhere, no trackers,
  fonts and pictures kept locally with their licences. Ready for Vercel later without changes. It gets its own small local git repo inside `site/`
  with no remote, so that only the page's files can ever be deployed.
- Look: the channel's own (plum to deep blue dusk, warm glow, the block tower picture in `brand/`). Good on a phone and on a computer, readable,
  accessible, small pictures.
- All the page's words, written out in full in the plan.
- Checks with what is already on the PC (python's http.server, node, the Chrome that earlier jobs used, see the memory note "Desktop test browser
  libs"): screenshots for phone and computer, no outside requests, no broken links, no private data, every sentence on the claim list.

## Write
`~/.hermes/plans/video-channel/project-page.md`: questions at the top (only real decisions), playback, claim list, the full text of the page, design,
numbered acceptance criteria marked **proposed** with one named test each, tasks, files, open points for Vercel and Google branding.
Final message: the ACs one line each, the questions, the open points, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and
the line: MAIN SESSION: check and save these skill_lessons now.

## Justin's choice (2026-12-21)
Mini, straight to a draft: the page is built from the plan and reviewed by a separate agent without a stop for "go". He reviews the page itself, with
the acceptance criteria beside it. Deploying to Vercel is a separate step that needs his own yes.
