# MACBOOK RUN brief: 1k5ntzu13x7, switching chats from the terminal works on Mac

**STATUS: NOT READY. The branch was taken off GitHub again on 2026-12-23. If this line is still here, tell Justin "the PC is not ready yet" and stop.**

You are the Claude Code session on Justin's MacBook. For this job **you are the live checker, not the orchestrator**: you do the steps and the clicking yourself, because only this session is sure to have screen control. A fix in the code goes to a fixer agent (Opus 5.6, effort high) you start here. Ask for `/model opus` and `/effort high` if this session runs on something else. Talk to Justin in short, plain English.

**Read first:** the plan `~/.hermes/plans/leorna/1k5ntzu13x7-switch-on-mac.md` (approved 2026-12-23 with every ⭐ A), above all "The run on the MacBook" and "Design"; skills `leorna`, `systematic-debugging`; `leorna/references/live-acceptance-setup.md`.
**Branch:** `feat/1k5ntzu13x7-switch-on-mac`, head `4aaaa6ae033f1049198b56480fe89011415993c2`. Get it with a fetch into a new worktree `~/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-switch-on-mac` (method: `leorna` skill, step 7.1); `main` stays as it is. The old code for comparisons: `4477ecf73b679ccca569c6220a41bdc9d0351c1c` in a second worktree.

## This run is M0, the first look
Do the plan's section "M0, in this order", points 1 to 7. Nothing else is judged yet. For each point: **works, broken or confusing**, with the measured facts.
The builder's list of 18 facts only a Mac can answer (file, line, what changes for each answer): `~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/open-for-the-mac.md`. Answer each one you can; row 17 first (does macOS ask about Documents because the helper looks at the project folder?).
Write down in any case, because the PC waits for these answers:
1. How long `leorna version` takes through the link (20 times, the middle one). Over 0.5 s: stop there and report.
2. The probe's output in two tabs each of Terminal, iTerm2 if it is there, VS Code and tmux; from the hook of the real Claude Code; from the hook of two real Codex screens. Does Codex run its hooks inside the screen's own process or in a background program?
3. The access time of `/dev/ttys<nnn>`: does it move when something is typed there?
4. Which spelling of the folder each tool writes down after `cd` with the wrong letter case.
5. The names and forms of the fields in Claude Code's note of a running chat (no values); whether `flock` sees Codex's lock.
6. The read-only check: what an app started from a disk image and from Downloads reports.
7. Every question macOS asked, by picture.
8. The main use at the top of the plan, once, like a person: a made-up chat of 20 MB or more, several days old, summarized; two tabs; the older chat is the one that must be taken. A picture of each step.

## What this head has and hasn't
- Build with `scripts/build-mac-app.sh` (makes `build/bin/Leorna.app`). Starting the app writes `~/.local/bin/leorna`, `~/Library/LaunchAgents` and, only when a new tab doesn't find the folder, three lines at the end of the shell's start file. **So always start it with the scratch home**, by its program file in a terminal, never by a double click or `open` (those use his real home). Undo in that scratch home: `<app>/Contents/MacOS/leorna-client --chat-upload-helper remove`. The start-at-login entry isn't loaded with `launchctl`.
- The terminal hook, folders in every spelling and all Mac tests (`TestMacAC1` to `TestMacAC10`) are in; on Linux they are green, on a Mac nothing has run yet. AC9's part about the app file needs `LEORNA_MAC_APP`. Stop and report if row 8 or row 14 of the builder's list is wrong.
- `go test ./chatupload/command ./chatupload/terminals ./chatupload/startup` also runs the tests only a Mac can run: do that first, with a scratch home.
- Never built or run on a Mac before today: a build error is a finding, not your mistake.

## Before anything starts: his own things stay untouched
- Everything runs in a scratch home (`HOME=<scratch>`, folder outside his own home's tool folders), with made-up chats and stand-ins for the AI. His real `~/.claude`, `~/.codex`, `~/.zshrc`, chats and Leorna settings: never written, never copied, never printed. Record their SHA-256 (settings and start files) and the number of chat files before and after; they must be the same.
- Never run `claude` or `codex` with his real HOME, not even `--version`; this session itself is the only exception. Don't update his tools.
- A test tool never gets a way to the real AI services: base addresses to the stand-in, `check_for_update_on_startup = false` for Codex, and look at the connections once (`lsof -i -a -p <pid>`). If one goes out: stop that program and say so.
- **Keychain:** as the plan says. First note `security list-keychains` and `security default-keychain`; make one inside the scratch home; compare after. **If they differ: put them back and stop.** If sign-in still doesn't work, stop and ask Justin.
- Stop only programs you started, by number. No restart, no sleep, no change in System Settings; Justin does those himself.
- No admin password, no `sudo`. If `tmux` is missing, ask Justin before `brew install tmux`.

## What Justin does
1. `/mcp` → `computer-use` → Enable, and allow the two permissions macOS asks for. Restart Claude Code if it says so.
2. Only when you get to the app's sign-in: he types the address of his own test server and presses "Approve" in the browser. You never write the address down, never picture it, and use only made-up chats there. Made-up chats you upload: note each exact id and take back or delete only those.
3. At the end he takes the permission away again. The restart and lid check (AC11) comes in a later run.

## Give the results back
- Evidence stays on the MacBook: `~/.hermes/plans/leorna/evidence/1k5ntzu13x7/mac-m0/`.
- For the PC: `~/.hermes/plans/leorna/1k5ntzu13x7-mac-results/m0.md` (the eight answers, versions of macOS, Claude Code, Codex and Go, what is broken, what is confusing) and a few small pictures, each looked at first: no address, email, computer name, user name or id in them. Then `~/.claude/setup/sync.sh`.
- Fixes: a small fault that stops M0 may be repaired by a fixer here (test first, commit `fix(1k5ntzu13x7): …`, no author override, no AI lines) and pushed to **this one branch only**, fast-forward only. Everything else goes into `m0.md`; the PC's session decides. Never a pull request, a merge or a post.
- At the end tell Justin in three sentences: what works, what doesn't, and "tell the session on your PC that the Mac results are there".
