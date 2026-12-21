# Brief: PLANNER — 1k5ntzu0vgd Codex chats where you went back to an earlier message can be switched (Full pipeline)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Opus 5.6, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `systematic-debugging` (prove what happens today with file:line evidence), `authorized-write-safety`, `privacy-compliance-guard`.

ClickUp card **1k5ntzu0vgd** (Sprint 13); read it. Justin, 2026-12-21: "make me three cards but build them". He approves each plan with "go" before the build.

## What this is about
When he goes back to an earlier message in Codex 0.179.0, Codex starts a second rollout file, `rollout-…<id>_<new id>.jsonl`, whose first line has `history_base`. Leorna reads one of the two. Card 1k5ntzu0v9x makes the switch stop with a clear sentence for such a chat (its AC4, its task 2). This card joins the files instead. Start from that planner's receipts in `~/.hermes/plans/leorna/evidence/1k5ntzu0v9x/planner/`.

## What the plan must settle
1. **The real format:** go back once, twice, to the first message, and go back inside an already rewound chat; resume after it; compaction before and after. Which files appear, what `history_base` points to, and what Codex itself shows on screen in each case. Is anything different in older Codex versions?
2. **Joining:** the rule that gives exactly the messages Codex shows, once each and in order. What happens when the first file is missing, moved to the archive or changed.
3. **Background upload:** how the uploader (`chatupload/`) treats the two files today (two chats, one, or part of one), and what the server must hold afterwards, also for chats already uploaded wrongly. Taken-back messages must not stay (1k5ntzu0v9x AC6).
4. **Every place that reads or lists Codex chats:** the switch, the usage-limit offer, Continue, Share, What uploads, the terminal hook's chat id. Which share the reader and which need their own fix.
5. **Does Claude Code have the same case** (going back, forking a chat)? If 1k5ntzu0v9x already covers it, say so in one line.

## Base and order (stacking rule: never merge or bring `main` in)
Read code at `d0266371f0e55a5b0b87474860375864b61dadf9` with `git -C ~/Leorna/leorna-client show <sha>:<path>` and `git grep <pattern> <sha>`. Never read or write in any worktree: builders are working there. Approved plans this one must fit with:
- `~/.hermes/plans/leorna/evidence/1k5ntzu0v9x/plan-approved.md` (a switched chat is word for word; being built from d026637)
- `~/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` (Continue and Share find WSL chats; being built from 5b3e71a)
- Two more planners run beside you: 1k5ntzu0vgc (switching back continues the original chat), 1k5ntzu0vgd (rewound Codex chats), 1k5ntzu0vge (Import for WSL folders). Name the files you would share and the best build order.
Say on which branch the build starts, what can be built before its base is accepted, and what must wait. Control plane: expect no change; say why.

## The plan
- A line "Real use: <who does what, with which data>" near the top, and the first task after the build is a first live run that follows it (`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`, "First live run"). Read what real use already showed: `~/.hermes/plans/leorna/evidence/ctxsw-real-use-2026-12-21/report.md` and, when it exists, `…/ctxsw-real-window-2026-12-21/report.md`.
- The card has no ACs: write **proposed** numbered ACs, few and sharp, each with one named test, a one-line verification and a "Live check (agent)" line. Tag `(live)` only what needs the real Windows app or Justin.
- Each AC's own named test must prove every clause: one case per tool and direction, texts written out once and read whole, lists compared whole and in order, "nothing changes" as a before/after of every file. Never compare with the product's own reader on both sides. Name the mutant that must fail each clause.
- Only real choices go to Justin, with a ⭐ each. Small is better: say what you leave out.

## Output
Write `~/.hermes/plans/leorna/1k5ntzu0vgd-rewound-codex-chats.md`: questions at the top, playback, what happens today with file:line evidence, design, proposed ACs, tasks in build order, security and privacy, Windows/WSL notes, risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).
Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions with your ⭐, build order and base, plan path, size estimate.

## Rules
- **This PC is close to its memory limit: stay light.** Mostly read. No builds of the whole client, no `make check`, no containers. At most one scratch tool run at a time, under `systemd-run --user --scope -p MemoryMax=2G -p MemorySwapMax=0`. Before starting one, read the last line of `/mnt/c/Users/Admin/crashlog/windows-<date>.log`; above 47.5 GB commit, wait.
- Real Claude Code (2.1.354) or Codex (0.179.0) only in a scratch home outside `/home/justin`, with the stand-in for the AI from `~/.hermes/plans/leorna/evidence/1k5ntzu0v9x/planner/tools`. Scratch Codex `config.toml`: `check_for_update_on_startup = false`; `[features]` `plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`. Never press Enter on an update or sandbox menu.
- Never open Justin's real chats, his real `~/.claude` or `~/.codex`, the live server, or anything on Windows: a live run has his real Leorna app open.
- Scratch `~/.cache/vgd-p/` (literal; delete at the end). Stop every process you start.
- SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. Empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
