# Builder brief 2: privacy and terms preview pages (Mini)

Role: builder, test first. Plan: `~/.hermes/plans/video-channel/evidence/project-page/plan-approved-2.md` (amendment 1 first; it wins over the older part).
Build AC9 to AC15 and the changes to AC2, AC3, AC7 and AC8 it names.
Work only in `/home/justin/video-channel/site` (own local git, no remote), on top of the homepage update; start only from a clean tree with that commit.
Load `engineering-best-practices`, `test-driven-development`, `frontend-accessibility-audit`, `git-commit-rules`. Read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.
- Justin (2026-12-21): "turn the existing privacy and terms drafts into linked local preview pages. Avoid inventing facts or promises; mark genuinely
  unresolved details clearly. Check the public import folder for private data and report when ready. Do not deploy, sign in, or interrupt the uploader
  or video work." Earlier: "Keep drafts unpublished until resolved."
- Fill in none of the open details, also not the two that look settled. Read `docs/policy-drafts/` only; do not change it.
- `site/public/` must hold no draft and no link to one at any moment, also if a command is stopped half way.
- Tests with made-up answers use a temporary copy; no made-up name, email or place may stay in the repo's `answers.json`.
- Nothing installed, deployed, posted or signed in; never open `~/.config/video-channel/`; no graphics card, under 2 GB; other agents are busy.
- The server on port 8765 serves `site/public`: leave it. Do not leave a server of your own running; the main session starts the preview.
- Proof in `.../evidence/project-page/builder-2/`: screenshots of both drafts and the linked homepage at 390 and 1440 px, one capture and log per AC,
  and the output of `check` as Justin will see it. Named files in commits, git's own identity, no lines naming an AI. Aim for 20 minutes.
Stop at `ready-for-review`. Final message: status, last commit, files, tests, one line per AC with its proof, differences from the plan, the exact
commands for Justin, `ac_status`, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.
