# Brief: PLANNER — 1k5ntzu0v99 "Continue my chat" and "Share with teammates" find Ubuntu (WSL) chats on Windows (Full pipeline, bug)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Opus 5.6, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `systematic-debugging` (prove the root cause with file:line evidence), `privacy-compliance-guard`.

## The bug (Justin, 2026-12-21, in the real Windows app at bacd80c)
ClickUp card **1k5ntzu0v99** (Sprint 13, type Bug); read it. On Windows he chose his Ubuntu folder through the picker (`\\wsl.localhost\Ubuntu\home\<user>\Leorna`) in **Chats > Continue my chat** and got "No Claude Code or Codex chats were found in this folder". **What uploads** shows 6 chats for that folder (3 Claude Code, 3 Codex), which matches the files on disk. His words: "why isn't it finding all my leorna chats", "well fix that ubuntu bug".
Known so far, to be proven by you: `toolconnector/available/registry.go` `DefaultProjectRegistry` uses only `os.UserHomeDir()`, the Windows home; `desktop/handoff.go` (Continue) and the Share page use it; `chatupload/sources/wsl_windows.go` reads the WSL homes for What uploads. Older than this batch.

## What the plan must settle
1. **Find:** which chats the two pages list for a folder inside WSL, picked as `\\wsl.localhost\<system>\…` or `\\wsl$\…`; a stopped system; two systems; the picker opened on a Windows folder that a WSL chat used as `/mnt/c/…`, and a Windows-tool chat started in a `\\wsl.localhost` folder (What uploads shows one). Private chats stay refused (1k5ntzu0b0u AC15) and helper threads stay out (1k5ntzu0jjv AC5).
2. **Continue:** the chat must open **inside that WSL system**, in the tool installed there. Compare at least: (a) reuse the route `leorna switch` and the usage-limit offer already have (a terminal in that WSL system runs the switch for that exact chat), (b) teach the handoff registry to read and write WSL homes from Windows and show a WSL command to copy. Say what each does to upload consent, private marks, the "already allowed?" question, file ownership and modes in WSL, and the two pages' texts. Recommend one with ⭐.
3. **Share and Import:** Share reads a chat (needs Find); Import writes one into a tool for a chosen folder. Say whether Import has the same gap for a WSL folder, prove it, and propose whether it belongs here (⭐).
4. **When nothing is found:** what the page says (for example a stopped WSL system), in plain words.
5. **The design review** (`~/.hermes/plans/leorna/evidence/ux-review-2026-12-21/report.md`, proposal 3) suggests one chat list later. Build nothing of it here, but choose the route that it could reuse, and say so in one line.

The card has no ACs: write **proposed** numbered ACs, few and sharp, each with one named test, a one-line verification and a "Live check (agent)" line (`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`, "Live agent checks"; server address only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, never in the plan). Tag `(live)` only what needs the real Windows app; an agent may run that one with Justin's OK for the run (memory `leorna-windows-live-checks-by-agent.md`).
**Write each AC so its own named test can prove every clause** (three blind-check rounds on this batch failed on that): one case per tool, button and message texts quoted once and read whole, "nothing changes" as a before/after of every file, lists compared whole, counts read from the raw source, the app's own collaborators (view, registry, starters) in the test. Name the mutant that must fail each clause.

## Base (stacking rule, Justin 2026-12-18)
Never merge or bring `main` in. Read the code at `bacd80cc82b8d5034770bae58b9d228e05a2add4` with `git -C ~/Leorna/leorna-client show <sha>:<path>` and `git grep <pattern> <sha>`; a fixer is changing test files in the batch worktree, so never read or write there. The build starts on the batch's final accepted head (`feat/1k5ntzu0jhu-ctxsw-batch1`), branch `feat/1k5ntzu0v99-wsl-continue-chat`. Name the files both touch and the merge risk. Control plane: expect no change; say why.

## Output
Write `~/.hermes/plans/leorna/1k5ntzu0v99-wsl-continue-chat.md`: questions for Justin at the top (⭐ recommended each, only real choices), playback, root cause with file:line evidence, design, proposed ACs, tasks in build order, security and privacy notes, Windows/WSL caveats, risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).
Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, the plan path, and your size estimate.

## Rules
- Read-only except the plan file and your scratch `~/.cache/wsl-planner/` (literal; delete at the end). Stop every process you start. Run nothing native on Windows: Justin is using the real Leorna app there; never stop or touch it, its files or its registry entries.
- Never touch the live server, Justin's real `~/.claude`, `~/.codex` or sign-in; count only, never print chat text. Never run `claude` or `codex` with the real HOME.
- SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. Empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
