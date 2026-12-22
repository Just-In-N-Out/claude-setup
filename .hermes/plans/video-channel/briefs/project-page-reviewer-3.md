# Reviewer brief, round 3: privacy and terms previews (Mini)

Role: fresh, separate reviewer, report only. Load `requesting-code-review`, `code-review-practice`, `privacy-compliance-guard`. Read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `references/review-loop.md` beside it.
- Repo `/home/justin/video-channel/site`; review `d12283a..7417a77` in full (all new, nobody has reviewed it) and what it touches. Work on your own
  copy. Plan: `~/.hermes/plans/video-channel/evidence/project-page/plan-approved-2.md` (amendment 1 first). The builder's proof: `builder-2/`.
- Justin asked: "turn the existing privacy and terms drafts into linked local preview pages. Avoid inventing facts or promises; mark genuinely
  unresolved details clearly. Check the public import folder for private data and report when ready." And: "Keep drafts unpublished until resolved."
- Truth first: compare every sentence of both pages with `docs/policy-drafts/`. Is anything stated as settled that nobody settled? Is anything a
  promise the owner never made? Is every marker impossible to mistake for an answer, also for a screen reader and on a phone?
- Try to get a draft, an unresolved detail or private data into `public/`: stopped half way, a strange answer, an answer taken back, a wrong folder,
  a symlink, a file added by hand, `publish` run twice. Can `check` say READY when it should not, or never say READY when all is settled?
- `answers.json` as someone who is not a programmer: what happens with a typing mistake, quotes, `<`, `&`, an accent, a line break?
- List every file in `public/` with its size, and scan texts, picture metadata, names and paths for private data yourself.
- Known: one "up to date" check is red because the igloo film moved on (`final-3.mp4`, review 3). That is right, and the homepage gets its last
  update when the film is final.
- No installs, no deploy, no sign-in, never open `~/.config/video-channel/`, no graphics card, under 2 GB, stop your own servers and browsers. Leave
  the servers on ports 8765 and 8766 alone. Other agents are busy with the film and the uploader.
Write `.../evidence/project-page/review-3/review.json` (reviewed head 7417a77). Aim for 12 minutes. Final message: `verdict`, findings with severity
and scenario, `ac_status` for AC1 to AC15, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.
