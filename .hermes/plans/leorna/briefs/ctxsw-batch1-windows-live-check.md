# WINDOWS LIVE CHECK brief: the six owed (live) ACs on the real Windows app, scratch setup — leorna-client

**Role:** live checker on the real Windows app (a verifier; read-only toward both repos, no commits). **Model/effort:** Opus 5.5, high.

## Justin's decision (2026-12-21; recorded in each story's `evidence/<id>/justin-decisions.md`)
He wants the agent to click and verify these checks itself and chose **Scratch setup**: "It runs the real app on your PC, but with test folders, a test sign-in to your live server, and test copies of the Claude Code and Codex settings. Your real sign-in, settings, startup list and saved passwords stay untouched. We count this run as the proof." Justin is at the PC: windows will appear on his screen; never type into, close or move a window you didn't open.

## The six ACs (read each AC and its plan's "Live checklist" section in full)
| Story | AC | Plan (approved copy) |
|---|---|---|
| 1k5ntzu0b0k (stay signed in) | AC11 | `evidence/1k5ntzu0b0k/plan-approved.md` |
| 1k5ntzu0b0q (switch command) | AC11 | `evidence/1k5ntzu0b0q/plan-approved.md` |
| 1k5ntzu0b0t (switch picks this terminal's chat) | AC13 | `evidence/1k5ntzu0b0t/plan-approved.md` |
| 1k5ntzu0b0u (choose which chats upload) | AC16 | `evidence/1k5ntzu0b0u/plan-approved.md` |
| 1k5ntzu0jhu (hook switch in the app) | AC9 | `evidence/1k5ntzu0jhu/plan-approved.md` |
| 1k5ntzu0jhv (usage-limit offer) | AC13 | `evidence/1k5ntzu0jhv/plan-approved.md` |
(All under `/home/justin/.hermes/plans/leorna/`.) Each story's earlier live folder (`evidence/<id>/live/`) shows how the agent checks were run; story 5's and ctxsw-batch1's live scripts (`evidence/ctxsw-batch1/live/bin/`) are the model for the sign-in agent and the admin pages.

## The app
The Windows build agent's exe from head `9c4a53b12e7e86dda50d907245e08365fe3b651b` (path, SHA-256 and proof in `evidence/ctxsw-batch1/winbuild/build.txt`); check its SHA-256 before use. The live server address only from `evidence/1k5ntzu0b0k/live/server.env` (mode 600; never print, log or screenshot it).

## Phase 1 — map the write set, before running anything (`leorna` → `references/live-acceptance-setup.md` "Resolve the client's independent storage boundaries" and "Review the proposed write set before application")
From the code at 9c4a53b, list every place the real exe (window, helper, link opener, `leorna.exe`, the WSL `leorna`) reads or writes for these six ACs: settings and data folders (which env var or API decides each: `%APPDATA%`, `%LOCALAPPDATA%`, `%USERPROFILE%`, WebView2 data folder), the sign-in store (Credential Manager target names), the start-at-login Run value, `HKCU\Software\Classes` (`leorna-offer`) and AppUserModelId/Notifications keys, the `leorna.exe`/user PATH install, the Claude Code/Codex settings and hook files (Windows and inside WSL), the WSL side's `leorna` install and login shell (`/home/justin` is the real WSL home), and the server. For each: how you keep it scratch (env override, scratch HOME, a separate WSL HOME, scratch names), or **"cannot be kept scratch"**. Count existing real entries only (never print values). Write `evidence/ctxsw-batch1/winlive/write-set.md`.
**If any place cannot be kept scratch** (for example a fixed Credential Manager target or Run value name that the real exe always writes, or the helper installing `leorna` into the real WSL `~/.local/bin`), **stop after phase 1** and return the map with, per blocked place, the smallest option (e.g. a test-only env override that would need a story change, or Justin's OK for that one place with backup and restore). Do not work around it.

## Phase 2 — run the six checks (only if phase 1 found every place scratch)
- Run the exe with the scratch env from phase 1, in a scratch Windows folder `%TEMP%\cb1-wl\` (and scratch Linux `~/.cache/cb1-wl/`). Drive the app's real window through WebView2's debugging port (`WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port=<port>` with a scratch `WEBVIEW2_USER_DATA_FOLDER`), by a driver you run on Windows or reach from WSL; Windows notifications, terminal windows and their text by UI Automation/screen captures of **that window or toast only** (never the full screen: other windows are Justin's).
- Sign in to the live server with the demo sign-in in a headless browser (approve the device code after checking it matches), as the earlier live checks did. Sample chats only in scratch tool folders; real Claude Code/Codex only with scratch HOMEs (Codex `config.toml`: `check_for_update_on_startup = false`, `[features] plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`; never press Enter on an update or sandbox menu). Never run `claude`/`codex` with the real HOME, not even `--version`.
- A step that needs time to pass (story 1 AC11 "the next day") or Justin's own hands: say what you did instead (e.g. the sign-in's real expiry rule, proven by its code and a shortened clock only if the product offers one) and mark the clause `not_run` with the reason; never fake time.
- Per AC: one screenshot per clause it proves, of the app window, toast or terminal only, with no address, tenant id, token, email, computer name or Linux/Windows user name visible (crop or retake), saved as `evidence/<id>/live/win-ac<N>-*.png`, plus `evidence/<id>/live/win-ac<N>.json` (`{ac, accepted, clauses[{text, proven, screenshot, log}], not_run[]}`) and logs. Count "Chats stored" on the admin page before and after where the AC names it.
- Clean up: sign out every test computer you signed in (admin "Signed-in computers" back to what it was), delete only your own sample chats through the product, stop every process you started (helper included), remove every scratch key and folder, and `python3 ~/.claude/skills/leorna/scripts/win-state.py snap`/`diff` around the whole run: **SAME**, plus 0 scratch keys left and the real Leorna keys/Credential Manager count unchanged.

## Rules
Never push, post, open a PR or change either repo or worktree. Never write into Justin's real Leorna sign-in, Run key, Startup folder, user PATH, Credential Manager, Notifications settings, real `~/.claude`/`~/.codex` (count only) or his real WSL home's dotfiles. Agents never delete cloud resources. Load: blind auditors may run in parallel; Windows memory is near 43 of 51 GB committed (the PC froze at 51.5): watch `C:\Users\Admin\crashlog\windows-<date>.log` and stop starting things above 48 GB; heavy Linux runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Don't delete the build agent's `%TEMP%\cb1-win\` (the main session does that).

## Skills
`leorna` (VERIFIER; `references/live-acceptance-setup.md`, `references/evidence-capture.md`, `references/gates.md`), `webapp-testing`, `frontend-testing-workflow`, `engineering-best-practices`.

## Return
`{verdict: clean|stopped-at-phase-1|not-clean, write_set_path, per_story[{id, ac, accepted, not_run[], screenshots[]}], windows_state, server_state, cleanup, found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
