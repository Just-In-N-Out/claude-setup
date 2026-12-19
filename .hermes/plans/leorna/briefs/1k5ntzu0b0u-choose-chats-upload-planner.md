# Brief: PLANNER — 1k5ntzu0b0u engineers choose which chats upload (Full pipeline)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Fable 5.2, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `ux-frontend-workbench` (the client settings page), plus `security-best-practices`, `privacy-compliance-guard`, `api-contract-drift-guard` and `backend-data-migrations` (only if the server or contract changes).

## The story
ClickUp card **1k5ntzu0b0u** "Engineers choose which chats upload to Leorna" (Sprint 13). Read it from ClickUp. It has no ACs: write **proposed** numbered ACs (AC1, AC2…), one named test each, each with a one-line verification **and a "Live check (agent)" line**: what an agent does against Justin's own live server (Scaleway project justin-context; address only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, never in the plan) and what it must see. Tag `(live)` only steps that need Justin's own hands (the Windows app window, his real sign-in, his real tool homes). Every client screen AC gets a screenshot. Add one whole-app click-through walk task. Rule: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` ("Live agent checks").

Part 5 of 5 of "autonomous context switching". Read all of `~/.hermes/plans/leorna/context-autoswitch-research.md`: Justin's decisions on choosing chats (not only projects in one folder upload; past chats don't upload unless the user picks them; the user picks the options in the client and can change all of it later). Read the approved plans of part 1 (`evidence/1k5ntzu0b0k/plan-approved.md`), part 2 (`evidence/1k5ntzu0b0p/plan-approved.md` plus its working copy `~/.hermes/plans/leorna/1k5ntzu0b0p-background-chat-upload.md`: what upload rules, folder on/off, private chats and defaults part 2 already built, and what it left to part 5) and part 3 (`evidence/1k5ntzu0b0q/plan-approved.md`) — all under `~/.hermes/plans/leorna/`. Part 4 (`1k5ntzu0b0t`, the exact chat per terminal) is being planned in parallel: don't plan it, don't depend on it. Design the settings on top of part 2's rules and storage: don't redo them, add the choosing UI and whatever part 2 left out.

## What Justin wants
- The user chooses which chats upload, in the client, and can change it later. Past chats don't upload until the user picks them. Friendly, few clicks, plain words.
- What stopping does to chats already on the server (part 2's delete rules) must be said clearly; make any open choice a question with a ⭐ answer.
- Claude Code and Codex only (Cursor is out). Windows first; macOS and Linux where cheap.

## Repos and bases (stacking rule, Justin 2026-12-18)
Never merge or bring `main` in. Stories stack: this one will be built on part 4's branch once it exists, which sits on part 3's `feat/1k5ntzu0b0q-leorna-switch` (worktree `~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0q-leorna-switch`, from part 2's head `55184f9`; its builder is working now). Read code from part 2's head `55184f9` and part 3's worktree with `git show <ref>:<path>`, never check out or write there; name the heads you read in the plan. Control plane: part 2's `feat/1k5ntzu0b0p-background-chat-upload` at `249e35d`. Branch `feat/1k5ntzu0b0u-<slug>` in each repo that changes. Migrations after `000041` (part 4 might add one: say how you'd renumber). OpenAPI is the only link between repos.

## Output
Write `~/.hermes/plans/leorna/1k5ntzu0b0u-<slug>.md` (pick a short slug): questions for Justin at the top (⭐ recommended each), playback, current behaviour with file:line evidence (part 2's upload rules, settings storage, the client's "Chat upload" page and the admin "Chat upload" page), design with a simple sketch of the screen, numbered proposed ACs each with one named test (whole on one line), a verification line and a "Live check (agent)" line, tasks per repo in build order, contract/migration changes, security and privacy notes, OS caveats, risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).

Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, the plan path.

## Rules
- Read-only except the plan file. Search with `git grep`; don't check out branches in shared checkouts or worktrees. Scratch: `~/.cache/b0u-planner/` (literal).
- Never touch the live server, Justin's real `~/.claude`, `~/.codex` or sign-in.
- **Memory (Windows desktop):** SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
