# Brief: PLANNER — 1k5ntzu0b0q `leorna switch` one command (Full pipeline)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Fable 5.2, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, plus `security-best-practices`, `privacy-compliance-guard`, `api-contract-drift-guard` (if the contract changes).

## The story
ClickUp card **1k5ntzu0b0q** "Engineers switch a chat to another coding tool with one terminal command" (Sprint 13). Read it from ClickUp. It has no ACs: write **proposed** numbered ACs (AC1, AC2…), one named test each, each with a one-line verification **and a "Live check (agent)" line**: what an agent does against Justin's own live server (Scaleway project justin-context; address only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, never in the plan) and what it must see. Tag `(live)` only steps that need Justin's own hands (the Windows app window, his real sign-in, his real tool homes). Add one whole-app click-through walk task. Rule: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` ("Live agent checks").

Part 3 of 5 of "autonomous context switching". Read all of `~/.hermes/plans/leorna/context-autoswitch-research.md` (Justin's decisions, the stacking rule, the large-chat note: chats over 32 MiB are normal and today's hand-off readers refuse them). Read the approved plans of part 1 (`~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md`, persistent sign-in) and part 2 (`~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md`, background chat upload, being finished now: helper, scrubber, incremental upload, deletes, company switch) plus part 2's working copy (its pipeline state and fixes at the end). Design on top of them: reuse the shared sign-in, the helper's upload and the scrubber; don't redo them. Don't plan part 4 (hooks that pick the exact chat per terminal) or part 5 (upload settings UI), but make part 3 work without part 4 (a fallback way to pick the chat, e.g. the newest chat for the current folder, said clearly) and easy for part 4 to plug into.

## What Justin wants (from the research and his messages)
- One command in the terminal, e.g. `leorna switch codex` / `leorna switch claude`: takes the chat the user was in, makes sure the newest messages are on the server (through Leorna, always via the server, even on one computer), downloads the latest copy, writes it into the other tool and opens it, so the user carries on. Must work when Claude has hit its usage limit.
- Frictionless: no picking from lists in the normal case, no browser, sign-in persists (part 1).
- Cursor is out of scope. Claude Code and Codex only, Windows (including WSL) first; macOS and Linux built and tested where cheap (follow part 2's Q6 answer).
- Large chats: read from a position, never the whole file into memory; decide how much context the target tool gets and say it.
- Privacy: only chats the user allowed upload (part 2 rules); a switch of a private chat or one in a folder that is off must not upload it silently: decide and propose the behaviour as a question.

## Repos and bases (stacking rule, Justin 2026-12-18)
Never merge or bring `main` in; this story builds on part 2's branches: client `feat/1k5ntzu0b0p-background-chat-upload` (worktree `~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`; head moving while its fixer runs: read it again at hand-off) and control plane `feat/1k5ntzu0b0p-background-chat-upload` (head `249e35d…`). Branch `feat/1k5ntzu0b0q-leorna-switch` in each repo that changes. Migrations after `000041`. OpenAPI is the only link between repos.

## Output
Write `~/.hermes/plans/leorna/1k5ntzu0b0q-leorna-switch.md`: questions for Justin at the top (⭐ recommended each), playback, current behaviour with file:line evidence (today's hand-off `desktop/handoff.go`, `handoff.Send`, tool injectors), design, numbered proposed ACs each with one named test (whole on one line), a verification line and a "Live check (agent)" line, tasks per repo in build order, contract/migration changes, security and privacy notes, OS caveats (Windows terminal, WSL, the `-H windowsgui` console issue: the client's commands print nothing unless a console is attached; see `~/.claude/skills/leorna/references/gates.md`), risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).

Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, the plan path.

## Rules
- Read-only except the plan file. Search with `git grep`; read branches with `git show <ref>:<path>`; don't check out branches in shared checkouts or worktrees (a fixer is working in part 2's client worktree). Scratch: `~/.cache/b0q-planner/` (literal).
- Never touch the live server, Justin's real `~/.claude`, `~/.codex` or sign-in.
- **Memory (Windows desktop):** SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
