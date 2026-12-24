# Builder brief 3: READY check, homepage facts, privacy and terms with facts and proposals
Role: fresh builder and fixer, test first. Work only in `/home/justin/video-channel/site` (own local git, no remote, head `600c4f8`). Load `receiving-code-review`, `engineering-best-practices`,
`test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. First read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.
**The plan is `~/.hermes/plans/video-channel/evidence/project-page/plan-approved-3.md`; it holds all 15 criteria and wins over everything older.** Background: `review-3/review.json` (R3-1 to R3-8)
and `details-2026-12-23.md` beside it (proofs for part C; where its sentences on the upload tool differ from the plan, the plan wins).
Justin's words (2026-12-23): "Fix the ready check and update the homepage based only on verified project facts, and arrange an independent review. Keep unresolved policy and terms details clearly
marked; don't invent them or deploy yet. Don't interrupt the video work." Then: "fill in as much of the redacted privacy and terms details as you can. Use verified project facts, propose clearly
marked options for actual decisions, and list only the remaining facts or decisions you cannot determine; don't invent them. ... Prepare the clean Vercel import folder and report when ready. I will
handle hosting after review; do not deploy or interrupt the video work."
- `public/` holds the homepage only, and no draft, at every moment. `answer` fields stay empty: only Justin fills them.
- Never write an account address, a channel, a personal detail or a friend's document name on a page, in a test or in the tool.
- The evidence records `igloo-v2/owner-review.md` and `youtube-uploader/sign-in.md` are read only: the main session writes them.
- Take the two test workarounds for R3-2 out again (`tests/page.test.mjs`, `tests/legal.test.mjs`).
- Compare each new homepage sentence with its proof once more yourself before you commit; a sentence whose proof does not hold is left out and reported, not reworded into a guess.
- Nothing installed, deployed, posted or signed in; never open or name the project's private folder; no contact with outside services. No graphics card, under 2 GB, at most 2 processes: the PC is
  rendering a video. Leave the server on port 8766 running and rebuild `preview/` at the end. Long test runs in parts, side by side where they do not depend on each other.
- Look at all three pages yourself at 390 and 1440 pixels wide (screenshots into the evidence folder): the three marks (checked fact, proposed, still open) must be impossible to mix up.
Proof per criterion, one test run and one screenshot or terminal capture each, in `~/.hermes/plans/video-channel/evidence/project-page/builder-3/`. Commit in small steps on `main` of the site's own git.
Stop at `ready-for-review`. Final message: status, last commit, what changed per finding and criterion, tests, the exact last lines of `check`, the list of files in `public/`, `ac_status`, `skill_lessons`
(list of {skill, lesson, evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
