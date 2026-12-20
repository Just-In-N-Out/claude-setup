# Brief: PLANNER — 1k5ntzu0jhu hook on/off switch in the Leorna app (Full pipeline)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Fable 5.2, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `ux-frontend-workbench`, plus `security-best-practices` and `privacy-compliance-guard`.

## The story
ClickUp card **1k5ntzu0jhu** "Engineers turn the terminal hook on and off in the Leorna app" (Sprint 13). Read it from ClickUp. It has no ACs: write **proposed** numbered ACs (AC1, AC2…), one named test each, each with a one-line verification **and a "Live check (agent)" line** (what an agent does against Justin's own live server and what it must see; address only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, never in the plan). Tag `(live)` only steps that need Justin's own hands (the Windows app window, his real sign-in, his real tool homes). Add one whole-app click-through walk task. Rule: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` ("Live agent checks").

Follow-up to "autonomous context switching" (5 stories). Read `~/.hermes/plans/leorna/context-autoswitch-research.md` and the approved plans under `~/.hermes/plans/leorna/evidence/<id>/plan-approved.md` for 1k5ntzu0b0k (sign-in), 1k5ntzu0b0p (helper), 1k5ntzu0b0q (`leorna switch`), **1k5ntzu0b0t (the hook: `leorna hooks on|off|status`, the first-switch question, D-rules, Codex trust)** and **1k5ntzu0b0u (the app's setup card and Chats view)**. Note: card 1k5ntzu0b0u's text listed "the hook permission from part 4" in the setup card, but its approved plan may not have built it: check, and say what is already there.

## What Justin wants (2026-12-19)
- "A button in the client which you can toggle on and off, and with that button it explains what this hook does."
- Why: today the hook question comes at the first `leorna switch` in a terminal ("[y/N]"), so the user's first switch has no note for the chat they're in (it started before the hook) and falls back to the newest chat or a short list; the question interrupts a user who just hit Claude's limit; and Codex's own "Hooks need review" trust prompt then appears in the middle of the switch. Asking in the app first fixes all three.
- The switch: in the setup card after first sign-in and in the Chats view; a plain-words explanation (what is added to Claude Code and Codex, that it runs when a chat starts, that it only notes "this terminal = this chat" on this computer and sends nothing, that off removes only Leorna's item, that Codex asks once to trust it); shows the real state (also when changed from the terminal or by hand); shows refusals (a file Leorna can't change safely); once answered in the app, `leorna switch` no longer asks. Windows (including WSL places) first.
- UX: friendly, few clicks, plain words (`ux-frontend-workbench`); same look as the Chats view.

## Repos and bases (stacking rule, Justin 2026-12-18)
Never merge or bring `main` in. **Plan now, build later (Justin 2026-12-19):** the builder starts only after stories 3–5 are accepted, on story 5's final branch `feat/1k5ntzu0b0u-choose-chats-upload` with stories 3's and 4's final branches merged in (the combine is a separate step before this build). Read the code read-only at these heads: client story 4 `feat/1k5ntzu0b0t-switch-exact-chat` (worktree `~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0t-switch-exact-chat`, head moving, e.g. `6097841`), story 5 `feat/1k5ntzu0b0u-choose-chats-upload` (worktree `…/1k5ntzu0b0u-choose-chats-upload`, head moving, e.g. `339aa23`), with `git -C <worktree> log` and `git show <ref>:<path>`; never check out or write there. Name the heads you read in the plan. Control plane is not expected to change (say so if it must). Branch `feat/1k5ntzu0jhu-<slug>`.

## Output
Write `~/.hermes/plans/leorna/1k5ntzu0jhu-<slug>.md`: questions for Justin at the top (⭐ recommended each, include a sketch of the switch's wording), playback, current behaviour with file:line evidence, design (where the switch lives, the bridge calls, how state is read, what replaces the terminal question), numbered proposed ACs each with one named test (whole on one line), a verification line and a "Live check (agent)" line, tasks in build order, security and privacy notes, OS caveats, risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).

Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, the plan path.

## Rules
- Read-only except the plan file. Search with `git grep`; scratch `~/.cache/jhu-planner/` (literal).
- Never touch the live server, Justin's real `~/.claude`, `~/.codex` or sign-in. If you need to see them, count lines only (`grep -c -F`), never print them.
- SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. Empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
