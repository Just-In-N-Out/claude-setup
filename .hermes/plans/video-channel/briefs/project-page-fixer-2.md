# Fixer brief 2: the READY check (Mini). Start only after Justin said "fix" (review-3/justin.json)

Role: fresh fixer, test first. Work only in `/home/justin/video-channel/site` (own local git, no remote, head `600c4f8`). Load
`receiving-code-review`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first, then
`~/.hermes/plans/video-channel/evidence/project-page/review-3/review.json` and `~/.hermes/plans/video-channel/project-page-amendment-2.md` (both parts; it wins over `plan-approved-2.md`).
- R3-1: an undecided or half answer ("to be decided", "not sure", "yes please", "remove it") must never be printed on a page or count as settled.
  `check` prints every accepted answer as it will appear, so that Justin can read it.
- R3-2: READY must be possible once the film and the uploader are finished and the homepage says so: compare each state with what the homepage says.
- The homepage update `600c4f8` worked around R3-2 in two tests (`tests/page.test.mjs` ignores one exact sentence of the tool; `tests/legal.test.mjs`
  uses a made-up review). Take both workarounds out again. Justin has not said yes to the film: do not write `owner-yes.md`.
- P3 only when it is a few lines with a test: R3-3 to R3-8. Leave the rest in `follow-ups.md`.
- Fill in none of the open details. `public/` never holds a draft. Nothing installed, deployed, posted or signed in; never open
  `~/.config/video-channel/`; no graphics card, under 2 GB. Leave the servers on ports 8765 and 8766 running, and rebuild `preview/` at the end.
- Long test runs in parts side by side where they do not depend on each other. Proof in `.../evidence/project-page/fix-2/`.
Stop at `ready-for-next-review`. Final message: status, last commit, what changed per finding, tests, `ac_status`, `skill_lessons` (list of {skill,
lesson, evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
