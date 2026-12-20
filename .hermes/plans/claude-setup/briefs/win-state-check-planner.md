# PLANNER brief (Mini pipeline): a shared Windows-state check that names a changed startup entry

**Role:** planner. **Model/effort:** Opus 5.5, high. Write the plan to `~/.hermes/plans/claude-setup/win-state-check.md`; build nothing.

## The ask (Justin, 2026-12-20: "yeah build it", to this offer)
Agents that run native Windows test programs (Leorna stories, through WSL interop) record Justin's Windows state before and after each run: `cmdkey /list`, HKCU Run values, the Startup folder, the user PATH, `HKCU\Software\Leorna\Test` keys. Each agent writes its own `win-state.sh` and records Run values only as a **count and hash**, so when the Run list went 17 → 16 during story 3's AC9 Windows test (twice, reviews 7 and 8 of 1k5ntzu0b0u; the same two hashes alternate across a day of runs, and it rose 16→17 once when no test ran), nobody could name which entry. Build **one shared script** that every agent uses: it records each Run value as a masked name (first 3 characters + length, e.g. `Ste***(5)`) plus the other state, and a diff mode that prints the masked names that appeared or vanished between a before and an after file and exits non-zero on any change. Then point every place that tells agents how to record Windows state at it.

## Sources
- Enforce backlog lines (`~/.hermes/plans/claude-setup/enforce-backlog.md`, 2026-12-20, "win-state.sh prints masked HKCU Run value names … winrun.sh diffs them").
- Agents' existing scripts to learn from: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0t/review-9/scripts/win-state.sh` (has masked Run names), `~/.hermes/plans/leorna/evidence/1k5ntzu0b0t/auditor-2/bin/`, `~/.hermes/plans/leorna/evidence/1k5ntzu0b0t/live/bin/` (win-state, run-names), `~/.hermes/plans/leorna/evidence/1k5ntzu0b0u/review-7/ac-alone-71cfe0d/windows/run-masked-names-after.txt`.
- Where Windows-state recording is described: `~/.claude/skills/leorna/references/gates.md` (search "Windows state", "HKCU Run", "Startup folder"), `~/.claude/skills/leorna/SKILL.md`, other leorna references; shared scripts live in `~/.claude/skills/leorna/scripts/` (`proofs.sh`, `union.py`, `nolinux.py` — that folder is `~/.hermes/skills/software-development/leorna/scripts/`).
- Gotchas already known (gates.md): call `/mnt/c/Windows/system32/cmd.exe` by absolute path and keep `rc=$?`; Startup folder via `%APPDATA%` + `wslpath` + `ls -A`; reread an empty `cmdkey` result; WSL interop can time out under load.

## Plan contents
Playback; the design (script name and place, modes, exact output format, exit codes, what it never prints: full value names, values' data, credential names beyond the masked start); numbered ACs AC1… each with one named test (mark them **proposed**), tagged `(live)` only if it needs Justin himself; tests must run against fakes (a fake `reg.exe`/`cmdkey` on PATH or recorded outputs), plus at most one read-only real run on this desktop; the doc lines to change (one line each, folded into existing lines); questions for Justin at the top with ⭐ recommendations. Skills: `engineering-best-practices`, `implementation-planning`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/mini-pipeline.md`.

## Rules for every role
- Setup repo: the private bare repo `~/.claude-setup.git` (work tree `$HOME`, guide `~/.github/README.md`, `~/.claude/setup/desktop.md`). Plan where the build happens the way earlier setup stories did (read `~/.hermes/plans/claude-setup/pipeline-token-diet.md` and its evidence for the worktree/test layout); live files change only at the finish step, then `~/.claude/setup/sync.sh`. Never commit a `CLAUDE.md` outside the setup repo; never override git author; no AI attribution lines.
- Never touch Justin's real Windows state beyond reading (no Run key, Startup folder, PATH or Credential Manager writes), never print real Run value names in full, never print tokens. Never push a Leorna repo, post or open a PR.
- Skill lessons: list them in `skill_lessons[{skill, lesson, evidence, enforce}]` (`enforce` is `none` or a one-line check proposal); never edit skills or memory yourself. An empty list is normal. End your report with `MAIN SESSION: check and save these skill_lessons now.`
- earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); heavy runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.

## Return
`{plan_path, acs[], questions[], skill_lessons[]}`.
