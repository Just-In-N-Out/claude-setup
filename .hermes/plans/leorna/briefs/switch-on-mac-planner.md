# Brief: PLANNER, "Switching chats from the terminal works on Mac" (Full pipeline)

Card id: in your prompt. Read the card in ClickUp first (read only). Justin, 2026-12-23: "Yes create a card for mac and what I need you to do is start it if possible we will test it on mac."

**Role:** planner. You write one plan, no code. Skills: `leorna` (Step 1 context load is yours), `engineering-best-practices`, `implementation-planning`, `systematic-debugging` for what is missing today. Read `leorna/references/live-acceptance-setup.md`, `gates.md`, `evidence-capture.md`.
**Output:** `~/.hermes/plans/leorna/<card id>-switch-on-mac.md`. Structure as in `evidence/1k5ntzu0vgc/plan-approved.md`: playback, what is there today with file:line, questions for Justin at the top (few, plain words, each with a recommended answer), numbered acceptance criteria AC1… marked **(proposed)**, one named test each, `(live)` right after the id only where nobody but Justin can check, tasks, risks, assumptions.

## Base
It stacks on the context switching cards; `main` is never merged in. Read the code in `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vgc-switch-back-continues-chat` and, for how a terminal's chat is picked, `…/1k5ntzu0vj1-codex-settings` (head daefacf). Read only: other agents build there. Say which head the builder starts from (the newest one that is stable then) and which files other cards still change (`terminal_pick.go`, `switch.go`), so the Mac work stays in files of its own where it can.

## Known so far (verify each, don't trust it)
- `chatupload/terminals/key_other.go`: on a Mac this terminal is "unknown", the hook notes nothing.
- `chatupload/command/installer_other.go`, `place_other.go`: the app puts the `leorna` command on the PATH only on Windows; elsewhere `cmd/leorna` is the command, built by hand.
- Written for the Mac already: start at login (LaunchAgent), Keychain, `terminal_darwin.go`, `startup/entries_darwin.go`, self-update, hiding console: check what the packaged app really holds.
- Why was macOS left out (plan D11 of the terminal card, `evidence/1k5ntzu0b0t` or its plan)? Name the reason.

## What the plan must settle
1. **The command:** where the app puts `leorna` on a Mac without an administrator password, how it gets on the PATH of zsh (his default), bash and fish if cheap; what is written into his shell files, how it is taken out again byte for byte; what happens when the app is moved, updated or deleted; Apple silicon and Intel; signing, notarization and quarantine as the app is delivered today.
2. **Which terminal:** the counterpart of `key_linux.go`: controlling terminal, session, process start time and boot time on macOS without cgo surprises (sysctl `kern.proc`, `kern.boottime`); Terminal.app, iTerm2, VS Code's terminal, tmux; a tty name that is used again; Claude Code's hook running with no terminal of its own; Codex's background program. When it can't be sure it asks, never the wrong chat silently (privacy: `leorna private` uses the same rule).
3. **Every place with a rule per system:** list all files with `windows`/`linux` build tags or `runtime.GOOS` in chatupload, handoff, desktop, toolconnector, and say for each what a Mac does today and what it should do: opening the other tool (Terminal window for Continue), finding Claude Code and Codex when the app was started from the Dock with a short PATH, letter case of folders, `/tmp` and `/private/tmp`, Unicode form of folder names, file locks, permission questions of macOS for Documents/Desktop/Downloads, sleep and the background helper.
4. **Tests:** what can be proven on this Linux PC (type check, vet and logic for darwin with fakes; cross-compile without cgo) and what only a Mac can. No change to `.github/`.
5. **How it is tested on a real Mac, since "we will test it on mac":** Justin has a MacBook. This session runs on his Windows PC and can't reach it. Describe the simplest way step by step: for example Claude Code on the MacBook, started by him in the client folder, gets the setup through `sync.sh pull` and a ready brief, builds the app there and runs every live check itself with scratch homes and made-up chats, evidence stays there. Say exactly what Justin does by hand (few steps), what must be installed on the Mac (Go version, Xcode tools, Wails; check `~/.claude/setup/mac.md` and memory notes for what is there), how the branch gets to the Mac (it isn't pushed; pushing needs his word), and which server is used (his own test server; never named). Put the Mac run EARLY: a first live look right after the first working build, not only at the end.
6. **What is too big for this card** goes to a list of follow-ups, no new cards.

## Rules
- Never run `claude` or `codex` with his real home, never print chat text, tokens or server addresses. Nothing pushed, posted or committed. No heavy test runs; the PC is busy (a compile or vet for darwin is fine, `nice`, one at a time).
- Prove claims with file:line or a command's output; what only a Mac can tell is marked "to be measured on the Mac", with the measuring script described.
- If you learn something reusable, list it in `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal); never edit skills or memory. End with: MAIN SESSION: check and save these skill_lessons now.
