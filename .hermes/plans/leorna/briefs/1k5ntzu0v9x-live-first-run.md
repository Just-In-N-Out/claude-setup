# FIRST LIVE RUN: 1k5ntzu0v9x, is a switched chat now word for word? (report only)

**Role:** live checker, fresh: you didn't build this. You use the product and report; you change no repo, no card and no setting. **Model:** Opus 5.6, effort high.
**Why:** Justin switched his real, long chat and it was not the same chat: "that is like the main thing and it isn't working". The visible fix is built. Find out whether the copy now reads the same, before he tries it himself.

**Read first:** the approved plan `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/plan-approved.md` (above all the two tables of line kinds, D6 and AC1 to AC5), `…/1k5ntzu0v9x/builder/visible-fix-ready.txt` (what this commit does and does not do), the earlier run on the old code `/home/justin/.hermes/plans/leorna/evidence/ctxsw-real-use-2026-12-21/report.md` (your "before"), and its brief `/home/justin/.hermes/plans/leorna/briefs/ctxsw-real-use-run-2026-12-21.md`: **its Setup and Rules apply here too**, except where this brief differs.
**Skills, in order:** `leorna` (VERIFIER role; `references/live-acceptance-setup.md`, `evidence-capture.md`), `privacy-compliance-guard`. Also "First live run" in `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` and the memory notes `leorna-live-server-for-agent-checks.md`, `codex-cli-offline-checks.md`, `claude-code-headless-agent-runs.md` in `~/.claude/projects/-home-justin-Leorna/memory/`.

## What differs from the earlier brief
- **Code:** commit `c8c5f7b2ddd77649f6f1275da352555121feb842`, from a detached `git clone --shared` of `~/Leorna/leorna-client` in `~/.cache/lf-x/` (short `t/` for TMPDIR). Never write in the builder's worktree.
- **His real chat, by his own request** ("make sure an agent uses the real chat"): take ONE snapshot copy of `~/.claude/projects/-home-justin-Leorna/091eff3e-87cd-4e96-ab85-1f1c4e3debb8.jsonl` into your scratch home. The original is open and growing: only read it, never resume or change it. Give the copy a **new session id** (top-level `sessionId`/`session_id`/`cwd` only), or your upload would overwrite his stored chat. It may go only to his own live server, and you delete it and every copy of it at the end.
- **Memory is tight** (Blender runs in another session of his: never touch it). Start every heavy step only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh && <command>`; when it is closed, do light work (the raw list, the report) and try again. One tool screen at a time.

## Steps, in this order
1. **Your own list of what he saw.** From the raw snapshot, with a small script of your own (never the product's reader), write the ordered list of messages Claude Code shows: typed ones, ones typed while the tool worked, and replies; no hidden summaries, notices, commands or interrupted markers. Check it on the real Claude Code screen: scroll the snapshot from top to bottom (`/tui default`, transcript view) and compare. Where screen and list differ, the screen is right.
2. **Switch it to Codex** with `leorna switch codex`. Then compare, message by message, your list with (a) the raw lines of the new Codex file and (b) the Codex screen scrolled from the first message to the last. Every message once, same text byte for byte, same order, nothing extra, no "previous messages" fold. Give the numbers: in the list, in the copy, missing, extra, changed.
3. **What the terminal said** before Codex opened: the exact lines, whether the numbers are true, and how long they stay on screen. Would he see them?
4. **What the AI gets:** the first request must hold the newest messages plus the last summary, at most 256 KiB, and no older message (the stand-in AI shows it).
5. **There and back:** two messages in Codex, `leorna switch claude`, two more, `leorna switch codex`. Same comparison each time: nothing lost, doubled or reordered.
6. **The other way:** a chat begun in real Codex, compacted there, at least 40 messages, with a queued message, a long paste, a table, code, emoji and an interruption, switched to Claude Code. Same comparison, on both screens.
7. If time is left: the twin of step 1's chat grown to three times its size, and a chat whose first message is a paste (its name in the terminal).

Write each step's result to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/live-first/report.md` as soon as you have it, with `Status:` on the first line. Steps 1 to 3 matter most.

## Output
The report: first one plain sentence that answers "is it word for word now?", then the number table (before → now), findings worst first (what he does, what he sees, what he should see, picture, cause with file:line if quick), what works, what you couldn't check. Mark each finding: breaks an AC (which), known and in a later task of this card (tasks 6 to 8), another card's, or new. Pictures of made-up chats go in `pics/`; anything showing real chat text goes in `private/` (mode 700). Never quote his messages in the report: positions, kinds and lengths only.

## Clean-up
Delete through the product every test chat you stored, and prove the server's chat count is back; sign out your test computer; delete your scratch folder and every copy of the real chat; stop every process you started, and only those.
**skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
The one-sentence answer, the number table, findings (one line each, worst first), what works, what you couldn't check, clean-up proof, `skill_lessons[]`. End with `MAIN SESSION: check and save these skill_lessons now.`
