# Brief: PLANNER — 1k5ntzu0jjv Codex's background helper threads are not treated as chats (Full pipeline, bug)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Fable 5.2, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `systematic-debugging` (a bug: prove the root cause with file:line evidence), plus `privacy-compliance-guard`.

## The bug
ClickUp card **1k5ntzu0jjv** (Sprint 13, type Bug). Read it from ClickUp. Codex writes a rollout file for each background helper thread (sub-agent), marked in its first record (`"source":{"subagent"…`). On Justin's desktop 168 of 191 Codex files are helper threads (counted by the 1k5ntzu0jhv planner; see its plan `~/.hermes/plans/leorna/1k5ntzu0jhv-usage-limit-nudge.md`, "Other things found"). The context-switching stories seem not to tell them apart:
- 1k5ntzu0b0p (background upload): helper threads upload as chats?
- 1k5ntzu0b0q / 1k5ntzu0b0t (`leorna switch`): could a helper thread be picked as "the newest chat of this folder", or matched to a terminal?
- 1k5ntzu0b0u (choose which chats upload): helper threads listed or counted as chats, in folder counts, "Add older chats", "Keep private"?
Prove each with evidence (code paths, and real-shaped fixtures; you may run real Codex only in a scratch home to make a real helper thread — every scratch Codex `config.toml` sets `check_for_update_on_startup = false`; never press Enter on an update or sandbox menu; kill leftover `codex app-server`/updater processes found by the scratch home in `/proc/<pid>/environ`). Also check whether Claude Code's sub-agent files (sidechains / `subagents/` folders, `isSidechain`) are already handled, and whether 1k5ntzu0jhv's plan already filters sub-agent lines, so the rule is the same everywhere.

The card has no ACs: write **proposed** numbered ACs (AC1, AC2…), one named test each, each with a one-line verification and a "Live check (agent)" line (what an agent does against Justin's own live server and must see; address only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, never in the plan). Tag `(live)` only steps that need Justin's own hands. Rule: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` ("Live agent checks").

Design questions for Justin with a ⭐ answer each, at least: do a helper thread's messages upload at all (dropped, uploaded on their own but hidden, or folded into the parent chat's pack so a switch carries the helper's work)? What happens to helper threads already uploaded (left, or deleted from Leorna)? Is a helper thread ever a switch target (e.g. `--chat <id>` given explicitly)?

## Repos and bases (stacking rule, Justin 2026-12-18)
Never merge or bring `main` in. **Plan now, build later (Justin 2026-12-20):** the builder starts only after stories 3–5 are accepted, on story 5's final branch with stories 3's and 4's merged in. Say how it relates to cards 1k5ntzu0jhu and 1k5ntzu0jhv (both approved, built after 3–5): order, shared files, merge risk. Read the code read-only at: story 3 `feat/1k5ntzu0b0q-leorna-switch` (worktree `~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0q-leorna-switch`, `14c64ae`), story 4 `feat/1k5ntzu0b0t-switch-exact-chat` (`…/1k5ntzu0b0t-switch-exact-chat`, head moving), story 5 `feat/1k5ntzu0b0u-choose-chats-upload` (`…/1k5ntzu0b0u-choose-chats-upload`, `ad28b36`), with `git -C <worktree> log` and `git show <ref>:<path>`; never check out or write there. Name the heads you read. Control plane: say whether it must change (e.g. deleting uploaded helper threads); prefer not. Branch `feat/1k5ntzu0jjv-<slug>`.

## Output
Write `~/.hermes/plans/leorna/1k5ntzu0jjv-<slug>.md`: questions for Justin at the top (⭐ recommended each), playback, root cause with file:line evidence per story, design, numbered proposed ACs each with one named test (whole on one line), a verification line and a "Live check (agent)" line, tasks in build order, security and privacy notes, OS caveats (Windows, WSL), risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).

Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, the plan path.

## Rules
- Read-only except the plan file and your scratch. Search with `git grep`; scratch `~/.cache/jjv-planner/` (literal). Stop every process you start.
- Never touch the live server, Justin's real `~/.claude`, `~/.codex` or sign-in. If you need to see them, count only (`/usr/bin/grep -a -c -F`), never print lines.
- SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. Empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
