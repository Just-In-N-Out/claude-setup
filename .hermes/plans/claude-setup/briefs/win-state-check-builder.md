# BUILDER brief (Mini): win-state-check — shared Windows-state check

**Role:** builder. **Model/effort:** Opus 5.5, xhigh. Approved plan (the contract, with Justin's ⭐ answers): `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/plan-approved.md`. Evidence: `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/builder/`. The planner's prototype and fakes: `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/planner/`.

## Do
Follow the plan's tasks from task 0 (the setup-repo worktree `~/.claude-setup-wt/win-state-check`, branch `win-state-check` from setup `main`; record the real base), test-first: one test per AC (AC1–AC8) in `win-state.test.sh`, RED run saved, then the script, then GREEN; mutants the plan names (M10 crash → exit 2 included) under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, each with from/to and a passing control; one terminal screenshot per AC (a capture of its test run, no full real Run names, no user folder paths). AC7 reads the real desktop only, never writes. Commit in the worktree with plain messages (identity from git config; no AI attribution lines). **Don't touch live files** (`~/.hermes/skills/...`, `~/.claude/...`): the finish step copies them later. Stop at `ready-for-review`.

## Skills
`engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.claude/skills/leorna/references/repeat-mistakes.md` first, and `~/.claude/skills/leorna/references/gates.md` (Windows interop gotchas).

## Rules
- Never write Justin's Windows state (Run key, Startup folder, PATH, Credential Manager, registry); never print a real Run value name or data whole; never print tokens. Never commit a `CLAUDE.md`; never override git author. Don't run `~/.claude/setup/sync.sh`.
- Another job (`pipeline-all-opus`) may edit feature-dispatch/CLAUDE.md files; leorna `SKILL.md` line edits are yours only as the plan lists.
- earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
`{status: ready-for-review|stopped, worktree, branch, base, head, commits[], ac_status[{ac, test, red, green, screenshot}], mutants[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
