# Brief: PLANNER — 1k5ntzu0vge "Import a teammate chat" works for Ubuntu (WSL) folders on Windows (Full pipeline)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Opus 5.6, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `systematic-debugging` (prove what happens today with file:line evidence), `authorized-write-safety`, `privacy-compliance-guard`.

ClickUp card **1k5ntzu0vge** (Sprint 13); read it. Justin, 2026-12-21: "make me three cards but build them". He approves each plan with "go" before the build.

## What this is about
From the code, not yet run: `HandoffTeamTargets` and `ImportHandoffTeamChat` (`desktop/handoff.go:422-485`) use the Windows-only tool list. For an Ubuntu folder they offer only Windows tools and write into the Windows home, or say no tool is installed. 1k5ntzu0v99 fixes finding and continuing; its Q2 left Import to this card.

## What the plan must settle
1. **Prove it first** with a stand-in WSL home, as 1k5ntzu0v99's planner did (its receipts and prototype patch are in its plan).
2. **Which tools are offered** for a folder in a running WSL system: only those installed there. What the page says when none is, when the system is stopped, or when WSL doesn't answer.
3. **Writing and opening:** reuse the route 1k5ntzu0v99 chose for Continue (a terminal in that system that runs Leorna's own command there), or write through the WSL share. Compare file owner, private file mode, the chosen folder, and what he sees if it fails halfway. ⭐ one.
4. **The imported chat** must be word for word as 1k5ntzu0v9x defines it, with a teammate's old shares included.
5. **Privacy:** which command line, file or log could show the teammate's text or the share's id, and how that is avoided.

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
Write `~/.hermes/plans/leorna/1k5ntzu0vge-import-wsl-folders.md`: questions at the top, playback, what happens today with file:line evidence, design, proposed ACs, tasks in build order, security and privacy, Windows/WSL notes, risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).
Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions with your ⭐, build order and base, plan path, size estimate.

## Rules
- **This PC is close to its memory limit: stay light.** Mostly read. No builds of the whole client, no `make check`, no containers. At most one scratch tool run at a time, under `systemd-run --user --scope -p MemoryMax=2G -p MemorySwapMax=0`. Before starting one, read the last line of `/mnt/c/Users/Admin/crashlog/windows-<date>.log`; above 47.5 GB commit, wait.
- Real Claude Code (2.1.354) or Codex (0.179.0) only in a scratch home outside `/home/justin`, with the stand-in for the AI from `~/.hermes/plans/leorna/evidence/1k5ntzu0v9x/planner/tools`. Scratch Codex `config.toml`: `check_for_update_on_startup = false`; `[features]` `plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`. Never press Enter on an update or sandbox menu.
- Never open Justin's real chats, his real `~/.claude` or `~/.codex`, the live server, or anything on Windows: a live run has his real Leorna app open.
- Scratch `~/.cache/vge-p/` (literal; delete at the end). Stop every process you start.
- SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. Empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
