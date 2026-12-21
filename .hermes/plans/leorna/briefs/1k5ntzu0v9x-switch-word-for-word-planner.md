# Brief: PLANNER — 1k5ntzu0v9x Switching a chat to another tool does not copy it word for word (Full pipeline, bug)

**Role:** planner. You write a plan only: no code, branches, commits, pushes or ClickUp writes. **Model:** Opus 5.6, effort high.

**Skills, in order:** `leorna` (its Step 1 context load; as a planner record SHAs, don't fast-forward shared checkouts), `engineering-best-practices`, `implementation-planning`, `systematic-debugging` (prove each root cause with file:line evidence), `privacy-compliance-guard`.

## The bug (Justin, 2026-12-21, real desktop, client bacd80c)
ClickUp card **1k5ntzu0v9x** (Sprint 13, type Bug); read it. He ran `leorna switch codex` in Ubuntu on a long Claude Code chat (60 MB, 5 days, compacted many times). His words: "it's buggy. It's flashing and everything… It's not like this chat", "it isn't the same text as before", **"we need to fix this, it didn't copy the chat word for word"**. So the goal is: the copied chat reads the same as the one he sees, word for word.

Measured by the main session (structure only; to be re-proven by you with made-up chats):
1. Claude Code's compaction summary (JSONL `isCompactSummary`, after a `system` line with subtype `compact_boundary`) is copied as a **user message**. The newest (24,637 characters) stood last and filled his screen; 5 are in the copy. `git grep -iE 'isCompactSummary|compact_boundary' bacd80c` finds nothing in the client's Go code. Also copied: 2 "[Request interrupted…" markers, 2 slash-command lines, 1 agent-finished notice.
2. 45 of his 138 typed messages and 142 of 378 replies were copied: the first message, then everything from partway through 20 Dec. The cut looks deliberate: `toolconnector/internal/chat/switched.go:64` puts "N earlier messages … are left out here to keep this chat short; Leorna keeps all of it" in the new chat's note, and `toolconnector/pack.go:27` has `maxPackItems = 500`. He never noticed a message about it. The upload helper's log says "sent 196 messages in 1 chats" for this chat, so check whether "Leorna keeps all of it" is true.
3. Codex 0.179.0 flickers after the switch. Its `app-server` sat at 1.7–2.3 GB and about 74% of a core with no turn running. Cause unknown.

## What the plan must settle
1. **What counts as the chat he sees.** For each tool, list every kind of line in its chat file (typed, reply, tool call and result, compaction summary, system reminder, notice, slash command, interrupted marker, image, thinking, messages he queued while the tool was working), whether the tool shows it, and what the switch does with it today and should do. Take the kinds from the tools' real formats: scratch-home runs, code and existing fixtures, not from guesses.
2. **The hidden summary:** is it dropped, or kept where the new tool can use it without showing it as his message (it holds real context once older messages are cut)? ⭐ one.
3. **The cut:** why the limit exists (find the story, plan and commit that set it, and any limit of Codex or Claude Code on opening a long chat), what "word for word" costs in tokens and opening time, and whether all messages can be shown while the model gets less. Recommend ⭐, with the numbers. If anything is still cut, say exactly where he is told, before and after the switch.
4. **The same words:** line breaks, code blocks, lists, long messages, message order and duplicates, compared byte by byte on both sides.
5. **The flashing:** in a scratch home, open (a) a made-up chat of the same size and shape made by `leorna switch`, (b) the same without hidden summaries, (c) a long chat Codex made itself, (d) an empty chat. Measure CPU, memory and screen redraws for each. Say plainly whether Leorna causes it. If Codex does it by itself, say so, and propose what Leorna can still do (or nothing).
6. **Both directions**, and every route that writes a chat: `leorna switch`, the usage-limit offer, Continue my chat, Import a teammate chat. Say which share the same code and which must be fixed one by one.

The card has no ACs: write **proposed** numbered ACs, few and sharp, each with one named test, a one-line verification and a "Live check (agent)" line (`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md`, "Live agent checks"; server address only in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/server.env`, never in the plan). Include one AC that compares a whole long, compacted chat on both sides, message by message. Tag `(live)` only what needs the real app or a signed-in tool on Justin's desktop.
**Write each AC so its own named test can prove every clause** (three blind-check rounds on this batch failed on that): one case per tool and direction, message texts quoted once and read whole, lists compared whole, counts read from the raw source, the app's own collaborators in the test. Name the mutant that must fail each clause.

## Base (stacking rule, Justin 2026-12-18)
Never merge or bring `main` in. Read the code at `bacd80cc82b8d5034770bae58b9d228e05a2add4` with `git -C ~/Leorna/leorna-client show <sha>:<path>` and `git grep <pattern> <sha>`; a fixer is working in the batch worktree, so never read or write there. The build starts on the batch's final accepted head (`feat/1k5ntzu0jhu-ctxsw-batch1`), branch `feat/1k5ntzu0v9x-switch-word-for-word`. Another planner is on **1k5ntzu0v99** (Continue my chat finds WSL chats; brief `~/.hermes/plans/leorna/briefs/1k5ntzu0v99-wsl-continue-chat-planner.md`): name the files both would touch and which should be built first. Control plane: expect no change; say why.

## Output
Write `~/.hermes/plans/leorna/1k5ntzu0v9x-switch-word-for-word.md`: questions for Justin at the top (⭐ recommended each, only real choices), playback, root causes with file:line evidence, design, proposed ACs, tasks in build order, security and privacy notes, Windows/WSL caveats, risks, assumptions, follow-ups, completion contract. Plain English, short sentences (Justin is a non-native English reader).
Return a short summary: the ACs (one line each, marked proposed), any `(live)` ACs, the questions, the answer on the flashing, the plan path, and your size estimate.

## Rules
- Read-only except the plan file and your scratch `~/.cache/wfw-planner/` (literal; delete at the end). Stop every process you start, `codex app-server` and updater processes included (find yours by the scratch home in `/proc/<pid>/environ`).
- **Justin's real chats are private.** Never open, copy or print his real `~/.claude` or `~/.codex` chats; build made-up ones. Never stop his own Codex, Claude Code or Leorna app: he is using them now. Run nothing native on Windows.
- Never run `claude` or `codex` with the real HOME, not even `--version`. Scratch Codex `config.toml`: `check_for_update_on_startup = false`, and under `[features]` `plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`. Never press Enter on an update or sandbox menu.
- Cap each scratch Codex run: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`. One at a time.
- Never touch the live server.
- SIGTERM / 143 / 137 / "Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. Empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
