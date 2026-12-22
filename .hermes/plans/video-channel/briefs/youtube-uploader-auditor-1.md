# AC auditor brief 1: YouTube uploader (blind)

Role: fresh AC auditor. You prove every acceptance criterion yourself. You get only these things:
- Approved plan: `~/.hermes/plans/video-channel/evidence/youtube-uploader/plan-approved.md`
- Repo: `/home/justin/video-channel-youtube`, head `3459b68`, base `c18e6cc`. Work on your own copy; change nothing in the repo.
- Your own folder: `~/.hermes/plans/video-channel/evidence/youtube-uploader/auditor/`
Do not open any other folder or report under `evidence/youtube-uploader/`, nor the other briefs: this check is blind.
Method and the format of `ac.json`: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (the auditor's part). Load
`engineering-best-practices` and `adversarial-verification-loop`.
- Prove each AC by running the real program in a terminal of its own, with a temporary HOME, against a made-up Google on 127.0.0.1, with a film and
  `post.md` like the real ones (a copy of `/home/justin/video-channel/videos/001-igloo/out/final-4.mp4` and its `post.md`; only read that folder).
  The project's own tests count as support, not as the proof. The base has no upload tool, so also break the new code where that proves more.
- ACs marked `(live)` are owed to Justin: report them as not run.
- One screenshot or terminal capture per AC.
## Limits from Justin
Install nothing, no sign-in, nothing uploaded or published, no unattended posting. Never open the private folder of this project under `~/.config`, and
do not name it in any command, also not to list it. Send nothing to Google's API or sign-in addresses, also not to test the network: cut the network
except 127.0.0.1, and use 192.0.2.1 if you need an address that must fail. Never print a credential. Other agents are working on the film and the
site: do not touch them, no graphics card. Run tests under the 4 GB cap (`systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`), in
parts side by side where they do not depend on each other, at most three at once. Exit 137 or 143 may be an earlyoom kill: check
`journalctl -u earlyoom` first. Stop everything you start.
Final message: `verdict`, `ac_status` for AC1 to AC16, what was proven live, what could not be checked, `skill_lessons` (list of {skill, lesson,
evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
