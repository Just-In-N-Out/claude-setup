# Brief: PLANNER — 1k5ntzu0vgc Switching back continues your original chat, and each chat has a clear name (Full pipeline)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Opus 5.6, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `systematic-debugging` (prove what happens today with file:line evidence), `authorized-write-safety`, `privacy-compliance-guard`.

ClickUp card **1k5ntzu0vgc** (Sprint 13); read it. Justin, 2026-12-21: "make me three cards but build them". He approves each plan with "go" before the build.

## What this is about
Today `leorna switch` always writes a new chat (`toolconnector/claudecode/switched.go`, `codex/switched.go`). Going Claude Code → Codex → Claude Code leaves three chats: the original, the Codex copy, and a new Claude Code chat. The "More than one chat changed" list (`chatupload/switch_locate.go`) then shows several chats with the same name; only the minutes differ. Findings 8 and 9 in the real-use report.

## What the plan must settle
1. **Going back:** should the original chat get the new messages added, or should something else happen that feels like "my own chat"? Compare at least: (a) add the new messages to the original file, (b) keep writing a new chat but retire the older copy from every list, (c) reopen the original and hand it the new part another way. For (a): is it safe to write into a chat file that Claude Code or Codex may have open, how do you know it is open, what happens to a half-written line, to the tool's own indexes and to its undo, and what if the original moved on since the switch (new messages on both sides)? Never lose or damage a line of the original; say how a backup or an append-only write proves that.
2. **How Leorna knows** which chat a copy came from, across restarts, three or more switches, a deleted original, another computer, and copies made by older versions.
3. **Names:** how he tells chats apart in the list, in each tool's own resume list and in What uploads (his PC uploaded each copy as its own chat). What happens to copies he already has?
4. **What he sees in the terminal** when his own chat continues, and when it can't.
5. **Uploads:** one chat or several on the server after going back and forth, with private marks and upload choices kept.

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
Write `~/.hermes/plans/leorna/1k5ntzu0vgc-switch-back-continues-chat.md`: questions at the top, playback, what happens today with file:line evidence, design, proposed ACs, tasks in build order, security and privacy, Windows/WSL notes, risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).
Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions with your ⭐, build order and base, plan path, size estimate.

## Rules
- **This PC is close to its memory limit: stay light.** Mostly read. No builds of the whole client, no `make check`, no containers. At most one scratch tool run at a time, under `systemd-run --user --scope -p MemoryMax=2G -p MemorySwapMax=0`. Before starting one, read the last line of `/mnt/c/Users/Admin/crashlog/windows-<date>.log`; above 47.5 GB commit, wait.
- Real Claude Code (2.1.354) or Codex (0.179.0) only in a scratch home outside `/home/justin`, with the stand-in for the AI from `~/.hermes/plans/leorna/evidence/1k5ntzu0v9x/planner/tools`. Scratch Codex `config.toml`: `check_for_update_on_startup = false`; `[features]` `plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`. Never press Enter on an update or sandbox menu.
- Never open Justin's real chats, his real `~/.claude` or `~/.codex`, the live server, or anything on Windows: a live run has his real Leorna app open.
- Scratch `~/.cache/vgc-p/` (literal; delete at the end). Stop every process you start.
- SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. Empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
