# REVIEWER brief, round 3 (fix commits): 1k5ntzu0b0q leorna switch — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/review-3/` and scratch `~/.cache/b0q-r3/` (literal; TMPDIR `~/.cache/b0q-r3/t`). **Model/effort:** Opus 5.5, high.

## Scope
Only the fix commit since the last clean review and what it touches: `eba67a5..b4e8dd9` (one commit, `b4e8dd9 test(1k5ntzu0b0q): AC4, AC5 and AC7 tests assert plan D4's lines whole`, `chatupload/switch_ac_test.go` and `chatupload/switch_harness_test.go`). Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0q-leorna-switch`. Story base `55184f97162874815246de62b600b2915e5268c1`. Why it was made: the verifier (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/verifier/ac.json`, findings V-F1…V-F3) found AC4, AC5 and AC7's tests left a clause unasserted. Fixer 2's report and mutants: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/fixer-2-client/` (TABLE.md). Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/plan-approved.md` (AC4, AC5, AC7 and design D4's lines).

## Look at
- Each of AC4, AC5, AC7's cited test now asserts every clause of its AC itself, with the plan's literal lines; no assertion was weakened or removed elsewhere (`git diff eba67a5 b4e8dd9`), and the shared `refuses` helper change keeps AC6 as strict as before.
- The tests can fail: rerun a sample of fixer 2's mutants (at least V1, V2, V3, V4, V7) against the new tests under the cap, and try one of your own.
- Flakiness: the new AC7 folder times (1 min … 2 h) under load.

## How
Skills: `leorna` (reviewer), `engineering-best-practices`, `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`; read both `repeat-mistakes.md` files and `~/.claude/skills/leorna/references/gates.md`. Run AC4, AC5, AC6, AC7 each alone by exact name on head (e2e variables as in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/fixer-2-client/bin/`; control plane from your own `git clone --shared` at `249e35df0cc9fa17e4ac785d1b9f403905632bdb`; own containers/databases `b0q-r3-*` / `b0q_r3*` removed at the end), plus `make lint` and `go vet ./chatupload/`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first; keep `/usr/local/bin`. Mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Stop every process you start. earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Output
1. `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/review-3/review.json`: `{"round": 3, "scope": "fix", "from": "eba67a56c427f9229e468d75a4a96da50e18237e", "head": "b4e8dd9…(full sha)", "findings": [{"id": "R3-1", "severity": "P0|P1|P2|P3", "file_line": "...", "claim": "...", "scenario": "..."}]}` (empty when clean; every P0–P2 needs a concrete scenario; a test that can't fail is P2).
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0q-leorna-switch --base 55184f97162874815246de62b600b2915e5268c1 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q`; quote its last line.
3. Return `{verdict: clean|findings, findings[], ac_status[{ac, accepted, test, evidence}], gates[{name, exit}], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
