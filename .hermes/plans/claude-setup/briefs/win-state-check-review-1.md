# REVIEWER brief (Mini, round 1, full review): win-state-check

**Role:** fresh, independent REVIEWER, report only — change no file, commit nothing; write only into `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/review-1/` and scratch `~/.cache/wsc-r1/` (literal). **Model/effort:** Opus 5.5, high (this conversation runs every role on Opus).

## Scope: the whole story, `<base>..b65efb5a`
Setup-repo worktree `/home/justin/.claude-setup-wt/win-state-check`, branch `win-state-check`, base `e3b849168fbc42d87a9d2e4d03eb6988c1ccee31`, head `b65efb5a8edfb86cff6437ae41dec2ae73a4b7fe`. Approved plan (contract, ⭐ answers): `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/plan-approved.md`. Builder evidence: `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/builder/` (red.log, acN.log/png, mutations.log, mutants/). Files: `.hermes/skills/software-development/leorna/scripts/win-state.py` and `win-state.test.sh`, three lines in `leorna/references/gates.md`, one line in `leorna/SKILL.md`.

## Look at
- **Privacy first:** can any path print a real Run value name, value data, credential target, PATH entry or user folder whole (error messages, tracebacks, diff lines, odd inputs: very short names, non-ASCII, names with spaces/`*`/`(`, CRLF, UTF-16 output)? Prove with fakes.
- **Read-only:** the script makes only the five read calls (no `reg add/delete`, no `cmdkey /add`, no writes under `/mnt/c`).
- **Exit codes:** 0 SAME, 1 CHANGED, 3 NOT COMPARABLE / failed read, 2 bad input or crash — never a crash as 1; a cut-short or hand-edited snap file.
- **The builder's six beyond-plan choices** (report `found_else`; judge each against the plan): empty key recorded only when every try agrees (`key=empty`); "missing" matched only by reg's not-found message; `type=none entries=0`; diff wording; values under the Test key in the sha; `load()` refusing a cut-short file.
- WSL interop realism: `reg.exe` output encoding/CRLF, slow or timed-out calls (`WIN_STATE_TRIES`, `WIN_STATE_SLEEP`, per-call time limit), `/mnt/c` absent (macOS — the setup syncs to a Mac: the script must fail clearly there, not crash as 1).
- Tests can fail: rerun a sample of the builder's mutants and add your own; each kill on its own FAIL line. Docs: do the gates.md/SKILL.md lines tell an agent exactly how to call it and read the result?
- AC7 (real desktop) you may run once, read-only.

## How
Skills: `engineering-best-practices`, `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`, `security-best-practices`, `privacy-compliance-guard` — load each. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.claude/skills/leorna/references/repeat-mistakes.md`. Mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` in copies only. Never write Justin's Windows state; never print a real name whole; don't run `sync.sh`. earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Delete your scratch folder at the end.

## Output
1. `/home/justin/.hermes/plans/claude-setup/evidence/win-state-check/review-1/review.json`: `{"round": 1, "scope": "full", "from": "e3b849168fbc42d87a9d2e4d03eb6988c1ccee31", "head": "b65efb5a8edfb86cff6437ae41dec2ae73a4b7fe", "findings": [{"id": "R1-1", "severity": "P0|P1|P2|P3", "file_line": "...", "claim": "...", "scenario": "..."}]}` (every P0–P2 needs a concrete scenario; a test that can't fail is P2).
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/.claude-setup-wt/win-state-check --base e3b849168fbc42d87a9d2e4d03eb6988c1ccee31 /home/justin/.hermes/plans/claude-setup/evidence/win-state-check`; quote its last line.
3. Return `{verdict: clean|findings, findings[], rulings[{id, verdict, why}], ac_status[{ac, accepted, test, evidence}], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
