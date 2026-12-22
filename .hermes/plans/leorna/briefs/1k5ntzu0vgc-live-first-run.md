# FIRST LIVE RUN: 1k5ntzu0vgc, does switching back continue your own chat? (report only)

**Role:** live checker, fresh: you didn't build this. You use the product and report; you change no repo, no card, no setting. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/` unless they start with `~` or `/`.
**Why:** this story WRITES INTO a person's existing Claude Code chat. It is the riskiest part of context switching: a chat must never be damaged, and nothing may be lost, doubled or put in the wrong place. Short made-up chats passed every test before and the first real use failed.
**Read first:** `evidence/1k5ntzu0vgc/plan-approved.md` (line "Real use", AC1 to AC8, D7's table), `justin-decisions.md`, **`evidence/1k5ntzu0vgc/builder-2/live-steps.md`** (your step list; the parts that need Windows are owed), `follow-ups.md`; for method and tools: `evidence/1k5ntzu0vgd/live-first/report.md` with its `tools/`, `evidence/1k5ntzu0v9x/live-first/`, `leorna/references/live-acceptance-setup.md` (reading a reopened Codex chat; changing a chat while the helper sends); "First live run" in `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`.

## What you use
- **Code:** the head your prompt names, from your own detached `git clone --shared` of `~/Leorna/leorna-client` in `~/.cache/lgc/`.
- **Server: a real one of your own on this computer**, not Justin's. The control plane at `249e35df0cc9fa17e4ac785d1b9f403905632bdb` (your own clone, clean stamp) with real Postgres (your own database), ClickHouse and MongoDB (`lgc-*`, `CREATE DATABASE` first).
- **Tools: real Codex 0.179.0 and real Claude Code (the installed version, and once 2.1.310 from `/var/tmp/v9x-old-claude/`) in real terminals (tmux), scratch homes, a stand-in for the AI, and no way out to the internet:** `nonet.sh start|run|check|stop <folder>`, `nonet-codex.sh`, `nonet-claude.sh` in `evidence/1k5ntzu0vgc/planner/tools/` (your server must be reached through the relay it offers; read its head comment). A copied Codex chat follows the provider named in its own first line: `nonet.sh check` before the first start of a tool. Codex settings as in `gates.md`. Never press Enter on an update or trust menu you didn't expect. If any request goes out, tell the main session the same minute.
- **No window on Justin's screen and nothing native on Windows** (he is using his PC). "What uploads": the real desktop code behind the page in hidden Chrome; say so.

## Steps
0. Before each switch: a byte copy and a sha256 of every chat file of both tools. After each: which files changed, and are the old bytes of the changed file the same up to the old end? **This table is the heart of the report.**
1. **The "Real use" line with the big one:** a made-up Claude Code chat of about 62 MB, several days, summarized 13 times, 1,200 messages or more, plans, words beside a "yes", pastes, tool steps, messages typed while the tool worked. `leorna switch codex`, write two messages, `leorna switch claude`, write two, three rounds. After each switch read the reopened chat top to bottom in the tool itself and compare it with the list so far: missing, extra, doubled, changed, order. **Also one round with a scrambled copy of a real long chat's shape** (letters scrambled by a script that keeps lengths, line kinds and ids consistent; never print a line of the original).
2. The same starting in Codex (first way back makes one new Codex chat, the first one never changes).
3. **What a person does wrong:** the Claude Code window is still open (answer n; close it and press Enter; close it and don't press; open it again while Leorna writes); the PC goes off in the middle (kill -9 of `leorna` at five places while it adds); Ctrl+C at three places; the disk is full; he writes in both chats; he goes back (`/rewind`, Esc Esc) in the one or the other; he compacts in Codex; he renames or moves the folder; two terminals switch the same chat at the same moment; he resumes the old Codex chat by hand later and switches back again.
4. After each of these: does Claude Code still open the chat, is every message there, does the next answer of the AI get the added messages (the stand-in's log), and does the terminal line say what really happened (D7's table)?
5. Private: his Codex chat marked private, then a switch back with yes to "this one time": no request holds the new text under his own chat's id.
6. "What uploads" and the `leorna switch` list: how many lines for this one chat, can he tell them apart. The server: exactly two chats, each list once, after three rounds.
7. Times: each switch with the big chat, and the first list with 195 Codex files.
Write each result to `evidence/1k5ntzu0vgc/live-first/report.md` as soon as you have it, `Status:` on the first line. **A damaged chat, a lost, doubled or wrong message, or a switch that stops: tell the main session at once** with the steps to see it again.

## Output
The report: first one plain sentence (does it work, is it safe?), the table of step 0, the number table (list so far, screen, missing, extra), findings worst first (what the person does, sees, should see; picture; cause with file:line if quick), what works, times, what is still owed on Justin's server and in the Windows app. Pictures of made-up chats in `pics/` (no user, computer or server name; look at each); anything from the scrambled real chat in `private/` (mode 700).

## Load
`TMPDIR=/tmp/lgc`, `GOTMPDIR=~/.cache/lgc/t`. Heavy steps (builds) only as `TURN_WAIT=10800 evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; servers and tools in terminals don't need a turn but stay under about 2 GB together. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Never `go clean -cache`, never a search over `/` or `/mnt/c`.

## Rules
Never Justin's live server, his Leorna app, his real `~/.claude`/`~/.codex` beyond that one counting-and-scrambling read; never run `claude`/`codex` with the real HOME, not even `--version`; never resume, change or stop one of his chats. No push, no post. No `set -x` with passwords. Small finds go to `evidence/1k5ntzu0vgc/follow-ups.md` (Justin wants no new cards). Clean up: your servers, containers (`docker rm -fv`), databases, scratch homes, every copy, password files; stop only what you started. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
**Skills (load, say so):** `leorna` (VERIFIER role), `privacy-compliance-guard`, `systematic-debugging` when something fails.

## Return
The one sentence, the number table, `ac_status[]` (live, per AC: seen, not seen, failed), findings, what works, owed live, clean-up proof, `skill_lessons[{skill, lesson, evidence, enforce}]` (never edit skills or memory; empty is normal). End with `MAIN SESSION: check and save these skill_lessons now.`
