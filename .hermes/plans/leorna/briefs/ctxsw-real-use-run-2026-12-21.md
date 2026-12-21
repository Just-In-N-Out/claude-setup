# REAL-USE LIVE RUN: context switching, used the way Justin uses it (report only)

**Role:** live checker. You use the product and report; you change no repo, no card and no setting of Justin's. **Model:** Opus 5.6, effort high.

**Why:** Justin, 2026-12-21: "I need the context switching to work from the get-go… it was not working, because we weren't performing live checks and running it live. The agents should start doing that." Every earlier live check used short made-up chats. On his real chat (60 MB, 5 days, summarized many times) `leorna switch codex` copied 5 hidden summaries as his messages and only 51 of 146 of his messages, and he believed it was the whole chat. **Find everything else like that before he does.**

**Skills, in order:** `leorna` (VERIFIER role; read `references/live-acceptance-setup.md`, `references/evidence-capture.md`, `references/gates.md`), `adversarial-ux-test` if present, `privacy-compliance-guard`. Read "First live run" in `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`, the memory notes `~/.claude/projects/-home-justin-Leorna/memory/leorna-live-server-for-agent-checks.md` and `tool-hooks-and-terminals.md`, and how story 3 ran live: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0q/live/` (`bin/`, `ac-live.json`), brief `~/.hermes/plans/leorna/briefs/1k5ntzu0b0q-leorna-switch-live-check.md`.

## Setup
- Build the client from a detached `git clone --shared` of `~/Leorna/leorna-client` at `5b3e71a06b06aef98267827e010f364c67ec60ac` in `~/.cache/ru-l/` (literal; short `t/` for TMPDIR). Go 1.27.5 in `~/.local/leorna-toolchain/go1.27.5/bin`.
- Everything runs from a throwaway HOME with scratch tool homes, in a real terminal (tmux or the fake-terminal tricks in the memory note), with the real Claude Code and Codex 0.179.0 programs Justin has installed. Live server address only from `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, demo sign-in only, in headless Chrome.
- **The Windows app is off limits:** Justin has it open. Run nothing native on Windows; never touch the app, its files, registry entries or `~/.local/bin/leorna`. List what only the Windows route can show under `owed_windows[]`.
- **Data shaped like his.** Write `shape-twin.py`: it reads one Claude Code chat file and writes a twin with the same line kinds, order, flags, sizes, times and links, but every text (messages, tool inputs and results, paths, names, ids) swapped for made-up words of about the same length, and images for a plain made-up image. It prints counts only. The only real file you may read, and only through that script, is `~/.claude/projects/-home-justin-Leorna/091eff3e-87cd-4e96-ab85-1f1c4e3debb8.jsonl` (Justin asked us to compare it). Prove with a word check that no 5-word run of the original is in the twin, delete the twin at the end, and never upload the original. Also use chats that real tools make: a real Claude Code chat with `/compact` run twice, and a real Codex chat that Codex compacted, if a scratch tool home can be signed in the way story 3's live check did it. If not, say so; never copy his sign-in files.

## Use it like he does (each step: what a user sees, a picture, works / broken / confusing)
1. Long summarized Claude Code chat → `leorna switch codex`. Compare the two screens whole: every message, in order. What does the terminal say before Codex opens? Would a user know that part was left out?
2. Write two messages in Codex, then `leorna switch claude`. Is everything there once, in order, with the new messages? Switch back and forth twice more. Does it grow, repeat or lose anything?
3. The same with a chat that began in Codex and was compacted there.
4. Chats with images, long pasted text, big tool results, an interrupted answer, messages queued while the tool worked, sub-agents, slash commands, non-English text and emoji, code blocks and tables.
5. Switching while the tool is still answering; with two terminals open on two chats in one folder, hook on and off; from a sub-folder; in a git worktree.
6. The same chat switched three times: how many chats does the server and "What uploads" show? (On his PC each copy was uploaded as its own chat.) Would a user be confused?
7. What a user meets first: not signed in, server asleep, no network, uploads off, a private chat, a folder not allowed yet, the other tool not installed or not signed in, no chat in the folder.
8. The app's own pages (the real page in headless Chrome): Continue my chat, Share, Import a teammate chat, What uploads, Terminal, the usage-limit offer, each with the long chat. Time each wait over 2 seconds.

Run independent steps in parallel where they don't share a scratch home. If time runs short, 1 to 3 come first.

## Output
`~/.hermes/plans/leorna/evidence/ctxsw-real-use-2026-12-21/report.md`: a table of findings, worst first (what the user does, what they see, what they should see, how often, picture, cause with file:line if quick to find), then what works, then what you could not check. Mark each finding: already in card 1k5ntzu0v9x or 1k5ntzu0v99, or new. Write findings for steps 1 to 3 to the file **as soon as you have them**: the 1k5ntzu0v9x planner reads it. Pictures: no address, tenant ID, email, user name, computer name, token or real chat text; no banner or notes on the image. Plain English, short sentences.

## Rules
- No commit, push, PR, ClickUp or message to anyone. Never touch other servers. Never delete cloud resources. On the live server delete only your own test chats, through the product, and sign out your test computers.
- Never run `claude` or `codex` with the real HOME. Scratch Codex `config.toml`: `check_for_update_on_startup = false`; `[features]` `plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`. Never press Enter on an update or sandbox menu. Never stop Justin's own Codex, Claude Code or Leorna.
- Cap every tool run: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`; at most two at once. Two other agents share this desktop. Stop starting things if `/mnt/c/Users/Admin/crashlog/windows-<date>.log` shows commit above 48 GB.
- SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- Delete your scratch folder at the end and stop every process you started.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
A short summary: findings (one line each, worst first, new or known), what works, what you could not check, `owed_windows[]`, `skill_lessons[]`. End with `MAIN SESSION: check and save these skill_lessons now.`
