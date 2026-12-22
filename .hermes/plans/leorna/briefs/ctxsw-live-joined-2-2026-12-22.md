# LIVE CHECKER brief: the joined version af143fa, live — context switching

**Role:** fresh LIVE CHECKER. **Model/effort:** Opus 5.6, high. Report what really happens; fix no product code.
**Why:** Justin, 2026-12-21: "from now on I want everything to be tested on a live server with live terminals and everything." The switch he uses must be proven on the version that holds all fixes.
**Head:** `af143fa2b4878af3a30419de8a819345a9561519` (branch `feat/1k5ntzu0v9x-switch-word-for-word`: batch, Ubuntu chats and word-for-word switch in one). Work in your own detached `git clone --shared`; the story's worktree stays untouched (test runs are queued there).
**Your evidence:** L = `/home/justin/.hermes/plans/leorna/evidence/ctxsw-live-joined-2/` (`report.md`, `story.md`, `pics/`, `tools/`, `private/`).

## Two parts. Part A now, without his screen. Part B only after the main session's word
**End part A by returning** with `status: ready-for-screen`. The main session asks Justin for his screen and resumes you. **Open no window on his screen before that.**

### Read first
1. `evidence/1k5ntzu0v9x/builder-join/live-steps.md`: the 12 steps and the chats they need. `evidence/1k5ntzu0v9x/builder/live-steps.md`, "Before starting" and what it says about comparing. Review 2 of 1k5ntzu0v99 (`evidence/1k5ntzu0v99/review-2/`) names three more looks: a Windows tool's chat in an Ubuntu folder with Ubuntu stopped (**not on this PC: Ubuntu must never be stopped; write "not live"**), at most 20 chats per tool from both places, a late answer of Continue that shows only on Continue.
2. The recipes and tools that worked last night: `briefs/ctxsw-live-joined-2026-12-21.md`, `briefs/ctxsw-live-codex-hook-windows-2026-12-22.md`, with `evidence/ctxsw-live-joined/report.md` and `tools/`, `evidence/ctxsw-live-codex-hook/report.md` and `tools/`. All their backup, restore, clean-up and privacy rules hold.
3. Skill `leorna` with `references/live-acceptance-setup.md` and `gates.md` (Windows app part). Its Step 1 context load isn't needed.

### Part A
1. **The tests that need the real server and the real tools:** all ~50 `TestLive…` (`LEORNA_LIVE_SERVER_FILE`, his own live server) and the `LEORNA_REAL_TOOLS=1` tests, on this head, by the recipe of `evidence/ctxsw-live-suite-2026-12-21/report.md`. Every one runs or is named with the reason. Read what the "real tools" stand on: a scratch home, never his. `/var/tmp/v9x-old-claude/2.1.310` holds the old Claude Code for AC8.
2. **Build** the Windows app and `leorna` for Windows and Ubuntu from this head with the portable compiler, as last night. Record the SHA inside the programs.
3. **Make the chats** of the table (LU, LW, BU, BC, RU, RW, CW, KW, N1 to N4) as far as no window is needed: copies under new ids, `mkcopy.py`, the 60 to 70 MB files. Copies of his long chat only from a copy, never by writing to the original.
4. **Your own list** of the messages each chat should show, from the raw file, never with Leorna's reader. Check it against last night's known spots (two pasted messages with one space).
5. **A script of part B:** the clicks and what each must show, in the order that keeps his screen busy for the shortest time, and an honest number of minutes for it. Last night's run took about two and a half hours.

### Part B, on his screen, after the main session's word
The 12 steps, plus the two extra looks. Everything in visible windows in front, one thing at a time, a screen he should read stays 5 seconds. After every step `SendMessage` to `main`: pass or fail in one plain sentence, with 1 to 3 pictures. A failure doesn't stop the rest, unless it could harm his chats or settings.
- **Backup first, byte for byte** (his Claude, Codex and Leorna settings, `~/.local/state/leorna/terminals.jsonl`, both `settings.json.leorna.bak` files); `win-state.py snap`; at the end put everything back, compare bytes, `diff` SAME. The file `evidence/ctxsw-batch1/SCREEN` marks the screen as yours: remove it at the very end.
- **Read the screen before every Enter.** Last night a blind Enter updated his Windows Codex. Skip update questions of both tools with their own "skip" choice.

## Rules
- **His hands come first.** Never the global keyboard or mouse: UI Automation for the app's window, `AttachConsole` + `WriteConsoleInput` for terminals. If he uses one of your windows, wait.
- **His OK covers** the real app, real terminals, his tools with settings backed up and restored. **Not covered:** switching, resuming or writing his own original chats (copies only; this session's chat `091eff3e-…` is never written, resumed or stopped), turning uploads or the network off, a second WSL system, `wsl --shutdown` or `--terminate`, signing in or out for him, deleting anything he made, updating or downgrading his tools.
- **The live server:** his own only. Its address is only in `evidence/1k5ntzu0b0k/live/server.env` (mode 600): never in a report, message or picture; never print a token. Don't reinstall, restart, update or delete it; another agent updates it later for card 1k5ntzu0xe6. Delete your own copies and revoke your own shares by id at the end.
- **Load:** heavy steps of part A only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, at most about 15 minutes a turn; `TMPDIR=/tmp/lj2`, `GOTMPDIR=~/.cache/lj2`. No QUIET file, except for a moment you time (step 3), at most 10 minutes, removed right after.
- **Pictures** in `pics/`: the result only, cropped: no server address, email, computer name, user-name path, no text of his private chats, no banner. Check each by eye. Raw ones stay in `private/`.
- Never push, post or commit. Stop only what you start; Blender and a python job belong to other sessions. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.

## Return
After part A: `{status: ready-for-screen, head, suite{run, passed, failed[], skipped[{name, why}]}, build, chats[], minutes_for_part_b, needs_justin[], findings[], ac_status[], skill_lessons[]}`. After part B: `{status: finished, steps[{n, result, what_he_would_notice, criteria_proven[], criteria_failed[], pics[]}], findings[{severity, where, claim, scenario}], message_counts, not_live[{what, why}], restored, left_behind[], needs_justin[], ac_status[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
