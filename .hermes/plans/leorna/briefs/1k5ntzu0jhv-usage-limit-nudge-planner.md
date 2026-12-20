# Brief: PLANNER — 1k5ntzu0jhv offer to continue in the other tool at a usage limit (Full pipeline)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Fable 5.2, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `ux-frontend-workbench`, plus `security-best-practices` and `privacy-compliance-guard`.

## The story
ClickUp card **1k5ntzu0jhv** "Leorna offers to continue in the other tool when Claude Code or Codex hits its usage limit" (Sprint 13). Read it from ClickUp. It has no ACs: write **proposed** numbered ACs (AC1, AC2…), one named test each, each with a one-line verification **and a "Live check (agent)" line** (what an agent does against Justin's own live server and what it must see; address only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, never in the plan). Tag `(live)` only steps that need Justin's own hands. Add one whole-app click-through walk task. Rule: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` ("Live agent checks").

Follow-up to "autonomous context switching". Read `~/.hermes/plans/leorna/context-autoswitch-research.md` and the approved plans `~/.hermes/plans/leorna/evidence/<id>/plan-approved.md` for 1k5ntzu0b0p (the helper that tails the chat files every 3 minutes), 1k5ntzu0b0q (`leorna switch`, its ask-before-sending rules), 1k5ntzu0b0t (the hook's terminal notes: which chat is in which terminal) and 1k5ntzu0b0u (the app, the tray/notification plans, the upload choices).

## What Justin wants (2026-12-19)
- When Claude Code or Codex hits its usage limit mid-chat, Leorna notices and offers to continue that chat in the other tool, so the user doesn't need to know the command. One click (or one answer) runs the same switch as `leorna switch <tool>` for that chat. Declining changes nothing; one offer per limit hit, no nagging.
- **Prove, don't assume, how each tool records hitting its limit.** Find what the real Claude Code and Codex write to their chat files (or hook events, e.g. a Stop/notification hook, or exit codes) when a usage/rate limit is hit: cite versions on this desktop, docs, source where available, and real file samples if any exist in fixtures. You may run the real tools only with scratch homes (every scratch Codex `config.toml` sets `check_for_update_on_startup = false`; never press Enter on an update or sandbox menu), never Justin's real homes; you can't make them hit a real limit, so say what is proven and what is not, and make an unproven detection a ⭐ question with a fallback.
- Where the offer appears is a design question for Justin with a ⭐ answer: e.g. a Windows notification from the helper ("Claude hit its limit. Continue in Codex?") that opens the switch in that terminal, and/or a line printed in the terminal (via the hook), and/or the app. Consider that the switch runs in the user's terminal today (exec in the same terminal), and what clicking a notification can and can't do there; be honest about what is possible.
- Respect the upload choices: a private or never-allowed chat isn't sent without a yes (story 3's rules).
- Claude Code and Codex only; Windows (including WSL) first.

## Repos and bases (stacking rule, Justin 2026-12-18)
Never merge or bring `main` in. **Plan now, build later (Justin 2026-12-19):** the builder starts only after stories 3–5 are accepted, on story 5's final branch with stories 3's and 4's merged in; it may also stack on card 1k5ntzu0jhu (hook switch in the app), being planned in parallel: say whether it depends on it. Read the code read-only at: client story 4 `feat/1k5ntzu0b0t-switch-exact-chat` (worktree `~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0t-switch-exact-chat`, head moving, e.g. `6097841`), story 5 `feat/1k5ntzu0b0u-choose-chats-upload` (worktree `…/1k5ntzu0b0u-choose-chats-upload`, head moving, e.g. `339aa23`), story 3 `feat/1k5ntzu0b0q-leorna-switch` (`4dd5bd4`), with `git -C <worktree> log` and `git show <ref>:<path>`; never check out or write there. Name the heads you read. Control plane is not expected to change. Branch `feat/1k5ntzu0jhv-<slug>`.

## Output
Write `~/.hermes/plans/leorna/1k5ntzu0jhv-<slug>.md`: questions for Justin at the top (⭐ recommended each), playback, current behaviour with file:line evidence, the limit-detection evidence per tool (proven / not proven), design, numbered proposed ACs each with one named test (whole on one line), a verification line and a "Live check (agent)" line, tasks in build order, security and privacy notes, OS caveats (Windows notifications, WSL, `-H windowsgui`), risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).

Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, the plan path.

## Rules
- Read-only except the plan file and your scratch. Search with `git grep`; scratch `~/.cache/jhv-planner/` (literal). Stop every process you start.
- Never touch the live server, Justin's real `~/.claude`, `~/.codex` or sign-in. If you need to see them, count lines only (`grep -c -F`), never print them.
- SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. Empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
