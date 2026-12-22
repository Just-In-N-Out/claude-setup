# Verifier brief 1: YouTube uploader (Full)

Role: fresh, read-only verifier; you never saw the build. Load `engineering-best-practices`, `adversarial-verification-loop`. Read and follow
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (method, live proof, format of `ac.json`), and
`references/repeat-mistakes.md` beside it.
- Repo `/home/justin/video-channel-youtube`, branch `youtube-uploader`, head `3459b68`, base `c18e6cc`. Approved plan:
  `~/.hermes/plans/video-channel/evidence/youtube-uploader/plan-approved.md`. Work on your own copy; change nothing in the repo.
- Rerun the gates, then prove every AC on the new code and on the old code. The base has no upload tool, so "old" fails only because the file is
  missing: for each AC also break the new code once in a copy and see its test fail for the right reason.
- Live proof here means the real program in a real terminal, with a temporary HOME, against the tests' made-up Google on 127.0.0.1. Use a film and
  `post.md` like the real ones (a copy of `/home/justin/video-channel/videos/001-igloo/out/final-2.mp4` and its `post.md`; only read that folder).
  Say per AC what was proven that way and what was not. AC14, AC15 and AC16 are `(live)` and owed to Justin: do not try them.
- One screenshot or terminal capture per AC.
- Known and accepted as P3: `follow-ups.md` in the evidence folder.
## Limits from Justin
Install nothing, no sign-in, nothing uploaded or published, no unattended posting. Never open `~/.config/video-channel/` and never print a credential.
Nothing goes to Google's API or sign-in addresses; its public documentation may be read. Other agents are working on the film and the site: do not
touch them, no graphics card. Run tests under the 4 GB cap (`systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`). Exit 137 or 143
may be an earlyoom kill: check `journalctl -u earlyoom` first. Stop everything you start.
Write `.../evidence/youtube-uploader/verifier/ac.json` and the captures beside it. Final message: `verdict`, `ac_status` for AC1 to AC16, what was
proven live, what could not be checked, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.
