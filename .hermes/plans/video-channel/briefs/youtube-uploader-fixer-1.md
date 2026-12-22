# Fixer brief 1: YouTube uploader, findings of the first live run

Role: fresh fixer, test first. Work only in `/home/justin/video-channel-youtube` (branch `youtube-uploader`, head `95b5443`, base `c18e6cc`).
Load `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.
- Findings: `~/.hermes/plans/video-channel/evidence/youtube-uploader/live-run-1/report.md`. Check each one, then fix all eight, since each is a
  message or a guide line that would leave Justin stuck:
  1. A lost sign-in return (Windows to Ubuntu link): say in the waiting text and in the time-out message to reload the page (F5) if it does not load.
  2. Getting Google's file from Windows' Downloads into Ubuntu: one safe command in the guide and in the `check` message, with mode 600, that does not
     print the file and does not silently overwrite an existing one (he may later replace it with a file from a Personal mode project: give those steps).
  3. `check` must say how old the sign-in is and that in Testing it ends after 7 days; never call an old one simply "ready".
  4. A missing `final.mp4` or `post.md` gets a next step. 5. A lower-case word: say that capitals are needed. 6. Ctrl-C in `login`: right advice.
  7. One missing folder counts as one problem. 8. A film given instead of its folder: say so.
- Also: `README.md` still says that no niche is chosen: correct it from `docs/`.
- The approved plan is `~/.hermes/plans/video-channel/evidence/youtube-uploader/plan-approved.md`; its limits hold: no installs, no Google contact, no
  sign-in, no upload, never open `~/.config/video-channel/`, videos public only after his typed word, no unattended posting.
- Extend the ACs' own named tests (names unchanged), show each new check failing first, then run all 13, also without network as in the plan.
- PC short of memory (a film is rendering): `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; 137 or 143 may be a memory kill.
- Small commits with named files, git's own identity, no lines naming an AI. Proof in `.../evidence/youtube-uploader/fix-1/`. Aim for 15 minutes.
Stop at `ready-for-next-review`. Final message: status, last commit, what changed per finding, findings you reject with evidence, tests with results,
`ac_status`, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.
