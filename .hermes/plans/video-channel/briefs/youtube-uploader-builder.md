# Builder brief: YouTube uploader (Full pipeline)

Role: builder, test first. Plan: `~/.hermes/plans/video-channel/evidence/youtube-uploader/plan-approved.md`, tasks 1 to 8. Read it in full first.
Work only in `/home/justin/video-channel-youtube` (branch `youtube-uploader`, base commit c18e6cc). Task 0 (git) is done; there is no remote.
Load `engineering-best-practices`, `test-driven-development`, `security-best-practices`, `mutation-testing-discipline`, `git-commit-rules`. Before you
start, read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `references/ac-verification.md` beside it (how
your ACs will be proven).

## Justin's go (2026-12-21)
Local build and tests only. Not allowed for anyone: installing anything, signing in to Google, asking Google for a token, uploading, publishing,
unattended posting, opening or printing the real credential in `~/.config/video-channel/`. His videos go out public, each one after his own typed yes.
The plan's questions use the recommended answers: a public time one hour later, not made for kids. Both sign-in routes (a Personal mode project, or
the present project in Testing) must work with the same program, since he has not chosen yet.

## Work
- ACs 1 to 13, one named test each, as written in the plan. AC14 to AC16 are live and belong to Justin: prepare them, never try them.
- The PC is shared with a 3D render. Run anything heavy, and every mutation run, under
  `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`. Do not use the graphics card. Exit 137 or 143 may be a memory kill: check
  `journalctl -u earlyoom` before reading it as a result, and say so in the report.
- Do not touch `/home/justin/video-channel` (other agents work there) or `CLAUDE.md`.
- Small commits with named files, git's own identity, no lines naming an AI.
- Proof: one terminal capture per AC as a picture plus its log in `~/.hermes/plans/video-channel/evidence/youtube-uploader/builder/`, all with made-up
  data. Search that folder for secrets before you hand it over.
- Justin wants this as soon as possible: build exactly the plan, no extras.

## Stop at `ready-for-review`
Final message: status, branch and last commit, tests run with their result, one line per AC with its test and proof, what differs from the plan,
what is not proven, `found_else`, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.
