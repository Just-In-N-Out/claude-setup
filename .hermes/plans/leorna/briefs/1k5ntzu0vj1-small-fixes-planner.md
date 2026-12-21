# Brief: PLANNER — 1k5ntzu0vj1 "Context switching: small fixes from the first real-use test"

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Opus 5.6, effort high.
**Skills, in order:** `leorna` (its Step 1 context load; record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `systematic-debugging`, `privacy-compliance-guard`.
**Card:** 1k5ntzu0vj1 (Sprint 13, 13 items); read it. Receipts: `/home/justin/.hermes/plans/leorna/evidence/ctxsw-batch1/follow-ups.md` (items a to n, with file:line), `/home/justin/.hermes/plans/leorna/evidence/ctxsw-real-use-2026-12-21/report.md` and `/home/justin/.hermes/plans/leorna/evidence/ctxsw-real-window-2026-12-21/report.md`.

## What the plan must settle
1. **Root cause per item,** with file:line at `d0266371f0e55a5b0b87474860375864b61dadf9`. Card item 2 (the Codex copy opens on another model setting than a new Codex chat) has no known cause: find it with real Codex 0.179.0 in a scratch home, and say whether the AI answers differently or only the label does. Item 12 was seen once: reproduce it or say you couldn't.
2. **Item 1 first:** "What uploads" says "Not uploaded" with no Delete button while the whole chat is on the server. Say what is wrong about his private data today, and what fixes chats already in that state.
3. **Drop or merge** what a running card already fixes. Check the approved plans: `/home/justin/.hermes/plans/leorna/evidence/<id>/plan-approved.md` for 1k5ntzu0v9x, 1k5ntzu0v99, 1k5ntzu0vgc, 1k5ntzu0vgd, 1k5ntzu0vge, and `/home/justin/.hermes/plans/leorna/briefs/ctxsw-batch1-fixer-8-combined.md` (a fixer is changing the "trust the hook" text now).
4. **Item 7:** propose the exact new sentence for the Terminal page. It replaces an approved one, so it is a question for Justin.
5. **Size:** recommend Full or Mini with a reason, and say which items, if any, are worth leaving out.

## Base and order (stacking rule: never merge or bring `main` in)
Read code at `d0266371f0e55a5b0b87474860375864b61dadf9` with `git -C /home/justin/Leorna/leorna-client show <sha>:<path>` and `git grep <pattern> <sha>`. Never read or write in any worktree: builders are working there. Name the files shared with the cards above, the branch the build starts on, and what can start before those cards are accepted.

## The plan
- A line "Real use: <who does what, with which data>" near the top; the first task after the build is a first live run that follows it.
- The card has no ACs: write **proposed** numbered ACs, few and sharp (group items), each with one named test, a one-line verification and a "Live check (agent)" line. Tag `(live)` only what needs the real Windows app or Justin. Each AC's own test proves every clause; name the mutant that must fail each clause.
- Only real choices go to Justin, with a ⭐ each. Plain English, short sentences (Justin is a non-native English reader).

## Output
`/home/justin/.hermes/plans/leorna/1k5ntzu0vj1-small-fixes.md`: questions at the top, playback, what happens today, design, proposed ACs, tasks in build order, security and privacy, Windows/WSL notes, risks, assumptions, follow-ups, completion contract. Receipts in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/planner/`. Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions with your ⭐, Full or Mini, base and order, size.

## Rules
- **Stay light: this PC is near its memory limit.** Mostly read. No whole-client builds, no `make check`, no containers. One scratch tool at a time under `systemd-run --user --scope -p MemoryMax=2G -p MemorySwapMax=0`, and only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh && <command>`, so a closed gate stops the command.
- Real Codex or Claude Code only in a scratch home outside `/home/justin`, with the stand-in for the AI from `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/planner/tools`. Scratch Codex `config.toml`: `check_for_update_on_startup = false`; `[features]` `plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`. Never press Enter on an update or sandbox menu.
- Never open Justin's real chats, his real `~/.claude` or `~/.codex`, the live server, or anything on Windows. For item 2, the labels he saw are in the real-window report; rebuild the setting in the scratch home, and don't open his real config.
- Scratch `~/.cache/vj1-p/` (delete at the end). Stop every process you start, and only those.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. Empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
