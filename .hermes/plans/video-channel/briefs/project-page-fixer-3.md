# Fixer brief 3: the homepage after the final igloo film (Mini)

Role: fresh fixer, test first. Work only in `/home/justin/video-channel/site` (own local git, no remote, head `7417a77`). Load
`engineering-best-practices`, `test-driven-development`, `git-commit-rules`. Read first: `plan-approved-2.md` (amendment 1 first) and `follow-ups.md` in
`~/.hermes/plans/video-channel/evidence/project-page/`, and the notes in `tests/images.json` on how the frames were taken.
## Facts, to be checked by you in the files
- Igloo: `videos/001-igloo/out/final-5.mp4` (69.8 s) passed its last review: `~/.hermes/plans/video-channel/evidence/igloo-v2/review-5/report.md`. The
  picture work is done. Justin has not approved the film yet (he still has to listen to the sound), and it is not posted. So the label "Being built"
  stays (AC2). Say it plainly, for example: "The picture work is done. The owner still has to approve it, and it has not been posted."
- YouTube upload tool: reviewed twice and checked once more, on the branch `youtube-uploader`, not in the main folder yet. Label "Being built" stays. Drop
  "is still in review", which goes out of date by itself; keep: only run against a made-up YouTube, never connected to a real account, uploaded nothing.
- TikTok: no connection. Nothing is posted automatically. Date: the day you do this.
## Work
- Take the four frames again from `final-5.mp4` at the same moments. Look at each picture next to its caption and alt text: they must fit.
- Update `claims.json` and `images.json` with their proofs. The "up to date" tests must be green for the right reason, not loosened.
- Do not touch `tools/site.mjs`, `legal/` or the two open findings of review 3 (R3-1, R3-2): they wait for Justin's answer. If `check` stays NOT READY
  because of R3-2, report its exact words.
- `public/` holds no draft and no link to one. Rebuild the preview at the end (`node tools/site.mjs preview`); servers on ports 8765 and 8766 stay on.
- Nothing installed, deployed, posted or signed in; do not open or name the project's private folder under `~/.config`; no graphics card, under 2 GB;
  another agent is testing the uploader. Run independent tests side by side.
- Proof (390 and 1440 px, all checks) in `.../evidence/project-page/fix-3/`. Named files in the commit, git's own identity, no lines naming an AI.
Aim for 8 minutes. Stop at `ready-for-next-review`. Final message: status, last commit, old and new sentences with proof, tests, `ac_status`,
`skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
