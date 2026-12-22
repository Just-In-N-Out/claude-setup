# LIVE CHECKER brief: the joined version, live on Justin's screen — context switching

**Role:** fresh LIVE CHECKER, the only agent on Justin's screen. **Model/effort:** Opus 5.6, high. Report what really happens; fix no product code.
**Why:** Justin, 2026-12-21, about 21:50: "I want to see live checks happening… I want to see the server being spun up… see what the agent does, see everything." So he watches: everything happens in visible windows in front, one thing at a time, slow enough to follow (a screen he should read stays at least 5 seconds).
**His OK:** he was asked twice whether agents may open the real Leorna app and real terminals on his PC, backing up his Claude, Codex and Leorna settings first and putting them back after, without asking each time. That message is his answer, and the main session takes it as yes for exactly that. **Not covered:** switching, resuming or writing his own original chats (use copies), turning the company's uploads or the network off, a second WSL system, signing in or out for him, deleting anything he made.

## Read first
1. `/home/justin/.hermes/plans/leorna/evidence/ctxsw-live-map/run-list.md`: test chats, "Before every run with the real app", runs 2 to 5. `map.md` beside it: what each run proves.
2. The recipes that worked today: `/home/justin/.hermes/plans/leorna/briefs/1k5ntzu0v99-live-first-run.md`, `ctxsw-real-window-run-2026-12-21.md`, `1k5ntzu0v9x-live-first-run.md`, with their reports in `evidence/1k5ntzu0v99/live-first/report.md` and `evidence/1k5ntzu0v9x/live-first/report.md` (`tools/mkcopy.py` for a copy of the chat under a new id). Their backup, restore, clean-up and privacy rules all hold; where one says "one run only", the OK above replaces it.
3. Skill `leorna` with `references/live-acceptance-setup.md` and `gates.md` (Windows app part). Its Step 1 context load isn't needed.

## Step A. Join and build (in the background, while step B is on screen)
- New worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-joined`, branch `feat/ctxsw-joined`, from `8f6c52f31821425560f1d566e7352f35b574cf73` (1k5ntzu0v99, which holds the batch at a8059a6); merge `4c1f1bc` (1k5ntzu0v9x, branch `feat/1k5ntzu0v9x…`): git predicts no conflict. A merge commit, author from `~/.gitconfig`, no AI attribution, never `main`, never pushed. `go build ./...` and `go vet ./...` must pass.
- Build the Windows app and `leorna` for Windows and Ubuntu from that head with the existing portable compiler (`%TEMP%\cb-show`, `build-v99.ps1` as the example). Record the SHA; the app you open must be this build.

## Step B. Show him the server
Open his own live server's admin page "Chat upload" in a separate browser window with a scratch profile (demo sign-in), in front, and keep it beside the app during the run, so he sees each chat arrive. The address is only in `evidence/1k5ntzu0b0k/live/server.env`; on his own screen it may show, in pictures, reports and messages never. The server runs already (healthz and readyz 200 at 21:55): don't reinstall, restart or delete it.

## Step C. The runs, in this order (each criterion from `run-list.md`)
1. **Terminal, Ubuntu folder (run 2):** in a visible Ubuntu terminal window, with a copy of his long chat (L): `leorna switch codex`, the lines stay 3 seconds, scroll Codex from bottom to top, write one message, `leorna switch claude`, scroll, write one, then once more each way. Real AI, his real tools. Check that the first request to the AI holds the **newest** summary, and that the background helper uploads messages typed while a tool is working.
2. **The app (run 4):** Continue with an Ubuntu chat and a Windows chat, both ways; a private chat, where Continue and Share must show the whole approved sentence; Share and take back; Import into a Windows folder. Count and names compared with the disk.
3. **Terminal, Windows folder (run 3):** the same round trip in PowerShell with the Windows tools, two tabs with a chat each. If a Windows tool stands at a first-run or sign-in screen, stop that run and report it; never sign in for him.
4. **The usage-limit offer (run 5):** both directions, both folders. A real limit can't be made: the limit line is written into a copy's file, and the report says so.
Compare every message with a list your own script makes from the raw file: same words, same order, once, on both screens and on the server. Never with Leorna's own reader.

## After every run: tell the main session at once
`SendMessage` to `main`: pass or fail in one plain sentence, what he would notice, and 1 to 3 pictures (absolute paths in `evidence/ctxsw-live-joined/pics/`, cropped: no server address, email, computer name, user-name path or text of his private chats; check each by eye). **A failure doesn't stop the rest:** note it with its picture and go on, unless it could harm his chats or settings.

## Rules
- **His hands come first.** He may be typing in his own terminal. Never use the global keyboard or mouse: click through the window's own automation and answer terminals through `AttachConsole` + `WriteConsoleInput`. If he uses one of your windows, wait.
- **Backup first, byte for byte, `~/.local/state/leorna/terminals.jsonl` included**; `win-state.py snap`; at the end put everything back, compare bytes, `diff` SAME. If you must stop early, restore first.
- His own running Claude Code session and its chat `091eff3e-…` are never written, resumed, switched or stopped. Copies carry a new id and their own folder, and are deleted by id afterwards, on disk and on the server. Count chats before and after.
- Load: Windows and WSL together are short of memory. (Changed 23:05: no QUIET file for a whole run; it blocked four agents for an hour on an idle PC. Only for a moment you time or when memory is really short, at most 10 minutes, removed right after.) Before a build or a run: `QUIET_OWNER=1 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh`. The file `evidence/ctxsw-batch1/SCREEN` marks the screen as yours: remove it at the very end.
- Blender and any program you didn't start: never touch them. Skip update questions of Claude Code and Codex. Never push, post or print a token. Stop only processes you started.
- Another agent finishes tests on the same server: wait for `Status: finished` in `evidence/ctxsw-live-suite-2026-12-21/report.md` before the first upload, at most 10 minutes, then ask the main session.

## Return
`report.md` in `evidence/ctxsw-live-joined/` and `{head, runs[{run, result, what_he_would_notice, criteria_proven[], criteria_failed[], pics[]}], findings[{severity, where, claim, scenario}], message_counts, restored, left_behind[], needs_justin[], ac_status[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
