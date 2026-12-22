# Reviewer brief, round 2 (whole story): YouTube uploader

Role: fresh, separate reviewer, report only: change nothing in the repo. Load `requesting-code-review`, `code-review-practice`,
`security-best-practices`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and
`references/review-loop.md` beside it (format of `review.json`, severities, the real-use rule).
- Repo `/home/justin/video-channel-youtube`, branch `youtube-uploader`, base `c18e6cc`, head `3459b68`. Review the whole story `c18e6cc..3459b68`.
- Plan and ACs: `~/.hermes/plans/video-channel/evidence/youtube-uploader/plan-approved.md`. Justin's decisions: videos go out public, each one only after
  his own typed yes; no unattended posting; no installs; local build and tests only for now.
- Hard limits: never open `~/.config/video-channel/`; no sign-in, no token, no upload; nothing to Google's API or token addresses. Reading Google's
  public documentation pages is allowed and wanted.
- Look hardest at: can a secret get out (screen, error, log, file, process list, temporary file)? Can anything be sent, made public early or sent twice
  without a typed yes? Is a file or its text swapped after the yes caught? Is the sign-in return safe against another page or program on the PC? Do
  crashes at any moment leave a safe state? Can each AC's own test really fail?
- Compare what the program expects from Google with Google's public pages: field names, status codes, the resumable upload rules, the error reasons
  (the `REFUSED` list was written from memory), category 27, the time format of `publishAt`. A wrong guess here first shows on Justin's real channel.
- Look also at: the changed expectations in the AC1 test (one missing folder is now one problem; an old sign-in exits 0), and the copy command for
  Google's file (exactly one match, never overwrites, mode 600, odd file names).
- Would Justin, not a programmer, get through `docs/YOUTUBE-UPLOAD.md` alone, with either Google project (Personal mode or Testing)?
- PC short of memory (a film is rendering): cap heavy runs with `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
Write `~/.hermes/plans/video-channel/evidence/youtube-uploader/review-2/review.json`. Final message: `verdict`, findings (severity, file:line, real-use
scenario, evidence), `ac_status` for AC1 to AC16, what you could not check, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is
normal) and the line: MAIN SESSION: check and save these skill_lessons now.

## Round 2
Review the whole story again, not only the fixes. Earlier findings and evidence: `review-1/review.json`, `review-1/probe.py`, `fix-2/` in
`~/.hermes/plans/video-channel/evidence/youtube-uploader/`. Run the probes of review 1 against the new head.
- Look hardest at the fixer's own warning: one automatic fresh start after the last part remains (less than 20 minutes to the public time, and Google
  still says "not complete" after a 5 minute wait). Can it make two videos in real use? What would Justin see?
- The refusal list is now meant to equal Google's `videos.insert` error table: compare it yourself.
- Follow the guide word for word in a temporary HOME with the made-up Google, as someone who is not a programmer.
- One check in the AC10 test (slow line) and one break in AC5 depend on timing: judge whether they can fail at random and block later work.
- A new idea counts as a finding only with a concrete real-use scenario (see `review-loop.md`). Aim for 15 minutes.
