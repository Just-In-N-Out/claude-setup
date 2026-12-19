# Brief: PLANNER — 1k5ntzu0b0t `leorna switch` picks the exact chat of its terminal (Full pipeline)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Fable 5.2, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, plus `security-best-practices`, `privacy-compliance-guard`, `api-contract-drift-guard` (only if the contract changes).

## The story
ClickUp card **1k5ntzu0b0t** "Leorna switch picks the exact chat of the terminal it runs in" (Sprint 13). Read it from ClickUp. It has no ACs: write **proposed** numbered ACs (AC1, AC2…), one named test each, each with a one-line verification **and a "Live check (agent)" line**: what an agent does against Justin's own live server (Scaleway project justin-context; address only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, never in the plan) and what it must see. Tag `(live)` only steps that need Justin's own hands (the Windows app window, his real sign-in, his real tool homes). Add one whole-app click-through walk task. Rule: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` ("Live agent checks").

Part 4 of 5 of "autonomous context switching". Read all of `~/.hermes/plans/leorna/context-autoswitch-research.md` (Justin's decisions, the stacking rule, the "how will it know to open this exact chat" discussion: tool hooks that record which chat each terminal is in). Read the approved plans of part 1 (`evidence/1k5ntzu0b0k/plan-approved.md`), part 2 (`evidence/1k5ntzu0b0p/plan-approved.md` plus its working copy `~/.hermes/plans/leorna/1k5ntzu0b0p-background-chat-upload.md`) and part 3 (`evidence/1k5ntzu0b0q/plan-approved.md`, `leorna switch`, approved 2026-12-19, being built now) — all under `~/.hermes/plans/leorna/`. Part 3 picks the chat by a fallback (it says how) and was planned so part 4 can plug in: design exactly that plug-in point, replacing the fallback in the normal case and keeping it as the fallback with a clear message. Don't plan part 5 (choosing which chats upload, settings UI).

## What Justin wants
- Frictionless: the user types `leorna switch codex` (or `claude`) in the terminal where they were chatting, and Leorna picks that terminal's chat, never another terminal's chat in the same folder, with no list to pick from.
- Claude Code and Codex only (Cursor is out). Windows (including WSL) first; macOS and Linux built and tested where cheap, as parts 2 and 3 did.
- Installing hooks or settings into the user's real tool homes (`~/.claude`, `~/.codex`) is a change to the user's machine: say exactly what is written, how it is undone, what happens when the user already has hooks there, and make it a question for Justin with a ⭐ answer. Tests use scratch homes only.
- Privacy: follow part 2's upload rules; a hook must not upload or leak anything by itself.

## Repos and bases (stacking rule, Justin 2026-12-18)
Never merge or bring `main` in. This story builds on part 3's client branch `feat/1k5ntzu0b0q-leorna-switch` (worktree `~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0q-leorna-switch`, started from part 2's head `55184f9`; its builder is working now, so its head moves: read it with `git -C <worktree> log` and `git show <ref>:<path>`, never check it out or write there, and re-read the head when you finish and name it in the plan). Control plane: part 2's `feat/1k5ntzu0b0p-background-chat-upload` at `249e35d` (part 3 doesn't change it). Branch `feat/1k5ntzu0b0t-<slug>` in each repo that changes. Migrations after `000041`. OpenAPI is the only link between repos.

## Output
Write `~/.hermes/plans/leorna/1k5ntzu0b0t-<slug>.md` (pick a short slug): questions for Justin at the top (⭐ recommended each), playback, current behaviour with file:line evidence (part 3's chat-picking code and fallback, how each tool stores its chats and session ids), design, numbered proposed ACs each with one named test (whole on one line), a verification line and a "Live check (agent)" line, tasks per repo in build order, contract/migration changes, security and privacy notes, OS caveats (Windows terminal, WSL, the `-H windowsgui` console issue in `~/.claude/skills/leorna/references/gates.md`), risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader). If part 3's build is not far enough to cite a file:line, cite its approved plan section and say so.

Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, the plan path.

## Rules
- Read-only except the plan file. Search with `git grep`; don't check out branches in shared checkouts or worktrees. Scratch: `~/.cache/b0t-planner/` (literal).
- Never touch the live server, Justin's real `~/.claude`, `~/.codex` or sign-in.
- **Memory (Windows desktop):** SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
