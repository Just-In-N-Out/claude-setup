# AC AUDITOR brief (blind, Mini): win-state-check — shared Windows-state check

**Role:** blind AC auditor, report only (change no file in the worktree, commit nothing). **Model/effort:** Opus 5.5, xhigh. Fresh.
You get only:
- the approved plan `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/plan-approved.md` (AC1–AC8, none live; stop at the end of the plan's own sections);
- the setup-repo worktree `/home/justin/.claude-setup-wt/win-state-check`, branch `win-state-check`, head `b65efb5a8edfb86cff6437ae41dec2ae73a4b7fe`, base `e3b849168fbc42d87a9d2e4d03eb6988c1ccee31`;
- your folder `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/auditor/`.
Never open `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/builder/`, `planner/`, `review-*/`, `follow-ups.md` or other roles' scratch folders.

Prove every AC yourself per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (auditor part): run each AC's named test (`bash <worktree>/.hermes/skills/software-development/leorna/scripts/win-state.test.sh <name>`) on head and on base (base has no script: show it fails there). Read each test: can it fail, does it assert every clause, every kind of input and every number the AC states (lengths, tries, exit codes, mask shapes), on both sides? Run every mutant the plan assigns to an AC against that AC's test alone, plus your own for any clause you doubt (copies only, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, from/to in each log, kill graded by its own FAIL line; a crash/syntax error is INVALID). A clause only a sibling test covers is not accepted. AC7 reads the real desktop: run it read-only, never write Justin's Windows state, never print a real Run name or data whole.
Write `auditor/ac.json` in the format at the top of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh` (a `command` on each row), with one picture per AC that you took yourself: a terminal capture of the run (at least ~260 px tall), nothing drawn on it, no SHA, no home/user folder path, no real Run name.
Scratch and TMPDIR in `~/.cache/wsc-au/` (literal); delete it at the end. Don't run `sync.sh`.

## Skills
`engineering-best-practices`, `mutation-testing-discipline`, `privacy-compliance-guard`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.claude/skills/leorna/references/repeat-mistakes.md`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Report
`{verdict, ac_status[{ac, accepted, test, evidence, screenshot}], ac_json, found_else[], skill_lessons[]}`. Self-check, staying blind: copy your `ac.json` (and its files) into two separate scratch folders and run `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh --repo /home/justin/.claude-setup-wt/win-state-check --base e3b849168fbc42d87a9d2e4d03eb6988c1ccee31 --plan /home/justin/.hermes/plans/claude-setup/evidence/win-state-check/plan-approved.md <a>/ac.json <b>/ac.json`; quote its last line. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
