# PLANNER brief (Mini pipeline): every pipeline role on Opus 5.5 — no more Fable

**Role:** planner. **Model/effort:** Opus 5.5, high. Write the plan to `~/.hermes/plans/claude-setup/pipeline-all-opus.md`; build nothing.

## The ask (Justin, 2026-12-20)
"from now on run everything on opus 5.5 okk no more fable" and "no more fable all opus 5.5". Today's routing (2026-11-10): planner Fable 5.2 high; builder Opus 5.5 xhigh; reviewer round 1 Fable 5.2 high, later rounds Opus 5.5 high; fixer Opus 5.5 high; verifier Opus 5.5 high; AC auditor Opus 5.5 xhigh; finisher Opus 5.5 high; pipeline main session Opus 5.5 high. New: planner and round-1 reviewer move to **Opus 5.5 high**; every other role keeps its model and effort. Already in force by a memory note (`~/.claude/projects/-home-justin-Leorna/memory/all-roles-opus.md`); this job makes every rule file say it.

## Sources
- The test that keeps the routing text equal everywhere: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/pipeline-rules.test.sh` (`ROUTING`, `RULE_FILES`, `old_phrases`, the pinned prose per file) and the story that made it: `~/.hermes/plans/claude-setup/pipeline-token-diet.md` (+ its evidence folder) — follow its build/test layout. Earlier Fable decision: `~/.hermes/plans/claude-setup/fable-planner-only.md`.
- Every file that names Fable: `grep -rln -i fable ~/.claude/CLAUDE.md ~/.hermes/skills ~/.claude/skills ~/.claude/setup ~/.claude/project-docs ~/.claude/hooks` (CLAUDE.md lines on "The pipeline", step 5, "Agent models"; feature-dispatch SKILL.md, mini-pipeline.md, model-routing.md, review-loop.md, away-and-recovery.md; leorna SKILL.md; review-fix-cadence; figma-to-bricks; the Codex header `~/.claude/setup/codex/agents-header.md` and the generated `~/.codex/AGENTS.md` (regenerated, never hand-edited); token-report scripts that may only *count* Fable runs — keep those).
- Codex: "switch the Codex pipeline model" uses `~/.claude/setup/codex/set-pipeline-model.sh` (`mac.md`/`desktop.md` "Codex"): decide whether this ask touches it (Justin said "everything").

## Plan contents
Playback; the new routing sentence; every file and line to change (fold the change into existing lines; keep the 2026-11-10 *Why* cost note as history with a dated "replaced 2026-12-20" mark, the way earlier rules were superseded); the test changes (new `ROUTING`, old phrases added so no Fable routing can come back); numbered ACs AC1… each with one named test (mark them **proposed**); questions for Justin at the top with ⭐ recommendations (e.g. keep token-report's Fable counting). Skills: `engineering-best-practices`, `implementation-planning`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/mini-pipeline.md`. A sibling job (`win-state-check`) edits `~/.claude/skills/leorna/references/gates.md`; avoid that file.

## Rules for every role
- Setup repo: the private bare repo `~/.claude-setup.git` (work tree `$HOME`, guide `~/.github/README.md`, `~/.claude/setup/desktop.md`). Plan where the build happens the way earlier setup stories did (read `~/.hermes/plans/claude-setup/pipeline-token-diet.md` and its evidence for the worktree/test layout); live files change only at the finish step, then `~/.claude/setup/sync.sh`. Never commit a `CLAUDE.md` outside the setup repo; never override git author; no AI attribution lines.
- Never touch Justin's real Windows state beyond reading (no Run key, Startup folder, PATH or Credential Manager writes), never print real Run value names in full, never print tokens. Never push a Leorna repo, post or open a PR.
- Skill lessons: list them in `skill_lessons[{skill, lesson, evidence, enforce}]` (`enforce` is `none` or a one-line check proposal); never edit skills or memory yourself. An empty list is normal. End your report with `MAIN SESSION: check and save these skill_lessons now.`
- earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); heavy runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.

## Return
`{plan_path, files[], acs[], questions[], skill_lessons[]}`.
