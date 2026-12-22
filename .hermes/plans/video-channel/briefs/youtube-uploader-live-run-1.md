# First live run brief: YouTube uploader (before review 1)

Role: a fresh agent that uses the program the way Justin will. Report only: change nothing in the repo. Read "First live run" in
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`, then `docs/YOUTUBE-UPLOAD.md` in the repo as if you were
Justin: not a programmer, in an Ubuntu window under Windows, Chrome on Windows.
- Repo `/home/justin/video-channel-youtube`, branch `youtube-uploader`, head `95b5443`, base `c18e6cc`.
- Hard limits: only the made-up Google of `tests/test_youtube.py` (its `--drive` mode) and a made-up credential in a temporary HOME. Never open
  `~/.config/video-channel/`, never contact Google, never upload anything, install nothing, open no window on Justin's screen.
- Use data like his: a copy of `/home/justin/video-channel/videos/001-igloo/out/preview.mp4` (84 MB, vertical, 75 s) with a real-looking `post.md`
  (long caption, several lines, emoji, hashtags), in a temporary folder.
- Go through the whole flow in a real terminal (a pseudo terminal is fine): `check` with things missing, `login`, `preview`, `upload` with a wrong word,
  then the right word, a broken line in the middle and going on, running it again after it is done, an ended sign-in, `forget`.
- The sign-in return from Windows: the builder's very first try got no answer and `login` kept waiting; the cause was not found. Try it at least 10 times
  with a fresh port each time, the return sent from Windows PowerShell right after the link appears (no browser window), and find out how often it
  fails, why, and what Justin would see. Windows is slow at times: tell a slow PowerShell start apart from a lost return.
- Judge every message on screen: would Justin know what to do next? Is the word PUBLIC and the time clear? Is anything secret on the screen?
- The PC is short of memory (a film is rendering): stay under 3 GB, no graphics card. Exit 137 or 143 may be a memory kill: check `journalctl -u earlyoom`.
Write `~/.hermes/plans/video-channel/evidence/youtube-uploader/live-run-1/report.md` with terminal captures. Aim for 12 minutes.
Final message: what works, what does not (worst first, with the exact steps and what Justin would see), `skill_lessons` (list of {skill, lesson,
evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
