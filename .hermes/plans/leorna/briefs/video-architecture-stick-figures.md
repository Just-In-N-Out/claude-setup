# Brief: stick figure animation of the architecture (video maker)

**Justin's words (2026-12-23, 11:2x):** "create a stick figure animation on the architecture so I can show my CTO, Chris, how it's all being translated and done. Is it through HTTPS? What are the hooks? I'll again give a basic overview on everything. Explain it slowly."

**Role:** you make the whole video: facts, script, drawing, voice, music, checks. Skills: `team-video` (kind: Architecture), `leorna` (rules on privacy; skip its context load). Reuse the toolchain in memory notes `desktop-video-toolchain` and the scripts in `~/.hermes/plans/leorna/videos-context-switching/progress-2026-12-23/scripts/` and `videos-s12/scripts/` (copy, don't change them). Work and output: `~/.hermes/plans/leorna/videos-context-switching/architecture-2026-12-23/`; big files in `~/.cache/varch/`.

## What it must be
- Drawn stick figures and simple boxes only. No screen recording, no real app, no control of his screen.
- For a CTO: correct and concrete, but explained slowly and in plain words. One idea per scene, voice slower than the showcase (try 0.9 to 0.95), a short pause after each idea. As long as that needs, about 3 to 4 minutes; not longer than 4:30.
- 1920x1080, calm music under the voice from our own script, one transition style, captions or short labels readable on a projector.
- Address nobody by name. No server address, email, real name, user folder, id or card number in any frame.

## Story (change the order if it explains better)
1. The people and places: a person with two tools (Claude Code, Codex) on one computer, the Leorna helper beside them, the company's own Leorna server, a teammate with their own computer.
2. **Overview** of the whole path in one picture, then zoom into each part.
3. **The chat file:** each tool keeps its chats in its own file format on the computer. Leorna reads it into one common form.
4. **Before it leaves:** the person decides what uploads (private, folder settings); secrets are removed first.
5. **The trip:** is it HTTPS? Who is signed in and how, where the sign-in is kept, in what steps a long chat goes, what happens on a slow or broken line.
6. **The server:** what it keeps and in which databases, whose company it belongs to, who may read it.
7. **The switch:** read back from the server, written word for word in the other tool's format, opened there. Show the "translation" clearly: this is what he asked for.
8. **The hooks:** what a hook is (a small command the tool itself runs at a moment, such as when a chat starts), which one Leorna adds, what it notes, what it never does, that it is optional; and why: so `leorna switch` knows which chat is in this terminal. Show three terminals in one folder and the right chat being picked, and the short list when it can't be sure.
9. **Sharing:** a teammate imports the shared chat into their own tool.
10. The whole picture again, in one slow walk-through.

## Facts: proven, never remembered
Before the script, write `facts.md`: each claim of the voice or a label, with file:line in the code. Client: worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vgc-switch-back-continues-chat` and, for how a terminal's chat is picked, `…/1k5ntzu0vj1-codex-settings` (`chatupload/switch.go` `pick`, `terminal_pick.go`, `terminals/`, `toolhooks/`). Server: `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0xe6-revoke-deletes-copy`. Read only, change nothing; run no tests there.
- Check HTTPS in the code itself: which schemes a server address may have, any exception (loopback), certificate checking. Say only what the code enforces; what the hosting does (encryption at rest, TLS ending at a load balancer) is said only with proof in the repo.
- Don't say "end-to-end encrypted", "nobody can read it" or "all secrets are removed": say what is done.
- What is still being built (for example switching back continuing the same chat, taking back a share deleting the copy) is marked "being built". The word-for-word switch and terminal pick are on a branch in testing, not released: mark once, calmly.
- Anything you can't prove is left out and listed in your report.

## Load and safety
Other agents run heavy tests: `nice -n 15`, at most 4 render threads, one render at a time, memory cap `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Nothing big in /tmp (it is memory). Stop only programs you started. No uploads, no posting, no installs from the internet without need.

## Check before the report
Watch it whole as frames (at least one every 2 s, plus every transition): text not cut, nothing overlapping, voice and picture on the same thing, private things in no frame, sound to the end, colours right. Measure the loudness and that the voice stands above the music. You can't hear it: say so.
Copy the finished MP4 to `C:\Users\Admin\Videos\Leorna-Context-Switching\leorna-architecture-2026-12-23.mp4`. Don't open it on his screen.

## Report
File, length, sha256; the script text; the facts you could not prove; short answers in plain words to: is it HTTPS, what are the hooks. `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal), never edit skills or memory. End with: MAIN SESSION: check and save these skill_lessons now.
