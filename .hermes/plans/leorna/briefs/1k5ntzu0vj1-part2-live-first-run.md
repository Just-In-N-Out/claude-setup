# FIRST LIVE RUN: part 2 of 1k5ntzu0vj1, the small fixes in real use (report only)

**Role:** live checker, fresh: you didn't build this. You use the product as Justin would and report; you change no repo, no card, no setting. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~` or `/`.
**Why:** short made-up chats passed every test before, and the first real use failed. So: long chats, several days old, summarized many times, many folders.
**Read first:** `evidence/1k5ntzu0vj1/part2/plan-approved.md`, `later-changes.md`, `justin-decisions.md` (one folder up); **`evidence/1k5ntzu0vj1/part2/builder-3/live-all.md`** (your step list, by criterion); the top of `evidence/ctxsw-test-gaps-ruling.md` (Justin's newest rule); `evidence/ctxsw-after-power-cut.md` (load, ClickHouse note); for method and tools `evidence/1k5ntzu0vgc/live-first/report.md` with its tools, `leorna/references/gates.md`, `leorna/references/live-acceptance-setup.md`; "First live run" in `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`.

## What you use
- **Code:** the head your prompt names, from your own detached `git clone --shared` of `~/Leorna/leorna-client` in `~/.cache/lp2/`.
- **Server: a real one of your own on this computer**, not Justin's. The control plane at `b712447c65b95ba4453e70b873df1e1ebad1c762` (your own clone, clean stamp) with real Postgres (your own database), ClickHouse and MongoDB (`lp2-*`, `CREATE DATABASE` first).
- **Tools: real Codex 0.179.0 and real Claude Code (the installed version) in real terminals (tmux), scratch homes, a stand-in for the AI, and no way out to the internet:** `nonet.sh start|run|check|stop <folder>`, `nonet-codex.sh`, `nonet-claude.sh` in `evidence/1k5ntzu0vgc/planner/tools/` (your server must be reached through the relay it offers; read its head comment). A copied Codex chat follows the provider named in its own first line: `nonet.sh check` before the first start of a tool. Codex settings as in `gates.md`. Never press Enter on an update or trust menu you didn't expect. If any request goes out, tell the main session the same minute.
- **No window on Justin's screen and nothing native on Windows** (he is using his PC). "What uploads": the real desktop code behind the page in hidden Chrome; say so.


## Steps
0. **One long story first, as he lives it:** a made-up Claude Code chat of about 60 MB, several days, 13 summaries, begun in a folder that uploads, with parts in a subfolder and a git worktree. Switch to Codex, write, back, write, three rounds; read the screens top to bottom and compare: missing, extra, doubled, order. Then "What uploads", `leorna status`, Continue and Share of the same chat.
1. **Folders and privacy, the riskiest:** he moves with `cd` into a switched-off folder in the middle of that chat, in both tools: look on the server itself (its tables), not only on the screen: nothing written there after that moment arrives, by any way. Switch the folder off that lies above; switch one below on; back again.
2. Then `live-all.md`, criterion by criterion, in the order: AC18 to AC21, AC26, AC28, AC25, AC1, AC2, AC7, AC4, AC5, AC6, AC22 to AC24, AC27, AC8, AC9, AC11, AC17. What needs a real Windows terminal or his real window is owed: list it for the big run.
3. **An update:** a settings folder made by the joined head `a5dfb8fdfb847ee8d7b3480ec8c1b05fbb53247a` with twenty uploaded chats, then this program: how many messages does the server get again?
4. What a person does wrong, one ordinary thing at a time: network cut in the middle, window closed, power cut once (kill -9), Ctrl+C.
Write each result to `evidence/1k5ntzu0vj1/part2/live-first/report.md` as soon as you have it, `Status:` on the first line. **A private or switched-off message on the server, a lost, doubled or wrong message, or a switch that stops: tell "main" at once** with the steps to see it again.

## Output
The report: first one plain sentence (does it work, is it safe?), a table criterion × seen, not seen, failed; the number table of step 0; findings worst first (what he does, sees, should see; picture; cause with file:line if quick; everyday, privacy or rare); times with the big chat; what is owed on Justin's server and in the Windows app. Pictures of made-up chats in `pics/` (no user, computer or server name; look at each).

## Load
`TMPDIR=/tmp/lp2`, `GOTMPDIR=~/.cache/lp2/t`. Heavy steps (builds) only as `TURN_WAIT=10800 evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; servers and tools in terminals don't need a turn but stay under about 2 GB together. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Never `go clean -cache`, never a search over `/` or `/mnt/c`.

Processors: `taskset -c 0-7` in front of what you build or run by hand (load rule 3).

## Rules
Never Justin's live server, his Leorna app, his real `~/.claude`/`~/.codex` ; never run `claude`/`codex` with the real HOME, not even `--version`; never resume, change or stop one of his chats. No push, no post. No `set -x` with passwords. Small finds go to `evidence/1k5ntzu0vj1/part2/follow-ups.md` (Justin wants no new cards). Clean up: your servers, containers (`docker rm -fv`), databases, scratch homes, every copy, password files; stop only what you started. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
**Skills (load, say so):** `leorna` (VERIFIER role), `privacy-compliance-guard`, `systematic-debugging` when something fails.

## Return
The one sentence, the number table, `ac_status[]` (live, per AC: seen, not seen, failed), findings, what works, owed live, clean-up proof, `skill_lessons[{skill, lesson, evidence, enforce}]` (never edit skills or memory; empty is normal). End with `MAIN SESSION: check and save these skill_lessons now.`
