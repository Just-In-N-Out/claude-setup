# REAL-WINDOW LIVE RUN: the real Leorna app on Windows with Justin's real chat (report only)

**Role:** live checker. You use the product and report; you change no repo and no card. **Model:** Opus 5.6, effort high.

**Justin's OK, 2026-12-21:** "done and make sure an agent uses the real chat" and "and real client window". So this run uses his real desktop setup: the real app window, his real `~/.claude` and `~/.codex`, his real sign-in to his own live server, and the one real chat below. It covers this one run only. Earlier rules against the real HOME don't apply to what is listed here; everything else in them does.

**Why:** his first real switch failed (hidden summaries shown as his messages, 51 of 146 of his messages copied, no clear warning), while every earlier check with short made-up chats passed. Find everything else he would hit. A sibling did the Linux side: read its report first, `~/.hermes/plans/leorna/evidence/ctxsw-real-use-2026-12-21/report.md`, and don't repeat what it settled.

**Skills, in order:** `leorna` (VERIFIER role; `references/live-acceptance-setup.md`, `evidence-capture.md`), `adversarial-ux-test` if present, `privacy-compliance-guard`. Then "First live run" in `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`, the memory notes `leorna-windows-live-checks-by-agent.md` and `leorna-live-server-for-agent-checks.md` in `~/.claude/projects/-home-justin-Leorna/memory/`, and `~/.hermes/plans/leorna/evidence/ctxsw-batch1/winlive/write-set.md` (every place the app writes).

## Setup
- **The app:** `C:\Users\Admin\AppData\Local\Temp\cb-show\out\leorna-client.exe` (built from bacd80c; later commits are tests only). It is closed now. His setup is still in place: sign-in, `%APPDATA%\Leorna`, upload choice "Ask me for each new folder" with `~/Leorna` on, terminal hook on, `~/.local/bin/leorna`. Start it with `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port=<port>` and click in the real window through that port; take pictures of the app window or the terminal only, never the whole screen.
- **Before anything:** a private backup in `~/.hermes/plans/leorna/evidence/ctxsw-real-window-2026-12-21/private/backup/` (mode 700): `~/.claude/settings.json`, `~/.codex/hooks.json`, `~/.codex/config.toml`, `%APPDATA%\Leorna`, `win-state.py snap`, the list of files with sizes in `~/.codex/sessions` and `~/.claude/projects/-home-justin-Leorna` (names and sizes only), and the server's chat and signed-in-computer counts.
- **The real chat:** `~/.claude/projects/-home-justin-Leorna/091eff3e-87cd-4e96-ab85-1f1c4e3debb8.jsonl`. Justin is typing in it now, so **never write to it, resume it or stop the Claude Code that has it open**. Switching it to Codex only reads it: that is allowed. For the way back, switch the new Codex copy, never the original.
- Justin may be using the PC. Open your own terminal windows, close only those, and never type into his.

## Do (each step: what he sees, a picture, works / broken / confusing)
1. **The switch he did:** a new Ubuntu terminal in `~/Leorna`, `leorna switch codex`. Which chat does it pick and what does it say before Codex opens? Compare the whole Codex screen and file with the original, message by message, with a script that prints counts only.
2. **And back:** one short message in that Codex copy ("live check, please answer OK"), then `leorna switch claude`. Is everything there once, in order, with the new message? Then to Codex once more. At most three short messages in each tool, to spare his usage.
3. **The real window:** open every page. Chats > Continue my chat, Share, Import, What uploads (does each folder and chat show the right name and count?), Terminal (hook off and on again: exactly one line leaves and returns in both tools), the usage-limit offer and its toast. Follow each page the way a new user would, and note every wait over 2 seconds.
4. **What a user meets:** close the window and open it again; is he still signed in? Does the helper come back? Switch with the app closed. Switch while the helper is uploading. Pause uploads, then switch.
5. **Copies:** each switch leaves another chat. How many now show in What uploads, on the server and in each tool's own list? Would he know which is which?
Independent steps may run at the same time only when they don't share the app window or a chat.

## Clean up (part of the job; prove each with a check)
- Delete only the chats this run created: first through the product where it can, then the files, by the ids you wrote down. His own three Codex copies from 16:05, 16:14 and 16:24 stay, and so does everything that was there before.
- Put back every switch and choice you changed. Compare with your backup: the settings files byte for byte, or name each line that differs and why.
- **Leave the app closed, but don't uninstall it:** the main session does the final clean-up from its own older backup.

## Output
`~/.hermes/plans/leorna/evidence/ctxsw-real-window-2026-12-21/report.md`: findings, worst first (what he does, what he sees, what he should see, picture, cause if quick), each marked known (card 1k5ntzu0v9x or 1k5ntzu0v99) or new; then what works; then what you couldn't check. Plain English, short sentences. **Private:** pictures or logs with real chat text, names, addresses, tenant IDs, emails or the computer name go to `private/` and are never uploaded; never print chat text in the report or summary.

## Rules
- No commit, push, PR, ClickUp or message to anyone. Only his own live server (address from `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, never printed). Never delete cloud resources. No other real chat is opened, copied or switched. If a page would upload another folder's chats, don't confirm it.
- Never press Enter on an update or sandbox menu; tell Codex or Claude to skip updates. If Codex asks to trust the hook, note it and answer only for Leorna's own hook.
- Stop starting things if `/mnt/c/Users/Admin/crashlog/windows-<date>.log` shows commit above 48 GB. SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- Stop at once and report if anything of his looks changed or lost.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
A short summary: findings (one line each, worst first, new or known), what works, what you couldn't check, the clean-up proof, `skill_lessons[]`. End with `MAIN SESSION: check and save these skill_lessons now.`
