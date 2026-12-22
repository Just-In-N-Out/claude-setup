# Fixer brief 2: YouTube uploader, findings of review 1

Role: fresh fixer, test first. Work only in `/home/justin/video-channel-youtube` (branch `youtube-uploader`, head `4ae0168`, base `c18e6cc`).
Load `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.
- Findings: `~/.hermes/plans/video-channel/evidence/youtube-uploader/review-1/review.json`, with `probe.py` beside it. Reproduce each one first.
- Fix the four P2:
  - R1-1: a refusal that answers the status question after the last part has gone out must never mean "no video exists". Go through every path that can
    end in `failed` or a fresh start and prove that none is reachable once the last part may have arrived.
  - R1-2: in that state, every stop message (Ctrl-C, closed window at the next run, 8 failures) says that the video may be on YouTube, when it goes
    public, and to look in YouTube Studio now to stop it.
  - R1-3: bring the list of refusals in line with Google's public `videos.insert` error table, with the right advice for each (`forbidden` is about the
    account, not about `post.md`), and a way out that names `forget` where it is needed.
  - R1-4: the guide gives full commands to copy, with the full folder path, for `check`, `login`, `preview`, `upload` and the private test clip
    (its own folder, its own `post.md`, step by step). A folder that does not exist gets a next step.
- P3 R1-5 (the made-up Google answers 201 as documented, and the five surviving breaks get a test) and R1-6: do them too, since they guard the same
  code. R1-7 to R1-9: only if they are a line or two; otherwise leave them and say so.
- The approved plan (`.../evidence/youtube-uploader/plan-approved.md`) and its limits hold: no installs, no sign-in, no token, no upload, nothing to
  Google's API; reading Google's public documentation is allowed; never open `~/.config/video-channel/`; public only after the typed word.
- Extend the ACs' own named tests (names unchanged), each new check seen failing first; then all 13, also without network, and one-line breaks for the
  new guards, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. A film is rendering: 137 or 143 may be a memory kill.
- Small commits with named files, git's own identity, no lines naming an AI. Proof in `.../evidence/youtube-uploader/fix-2/`. Aim for 20 minutes.
Stop at `ready-for-next-review`. Final message: status, last commit, what changed per finding, findings you reject with evidence, tests with results,
`ac_status`, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.
