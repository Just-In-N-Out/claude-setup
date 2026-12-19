# VERIFIER 4 brief: 1k5ntzu0b0p background chat upload (both repos)

**Role:** fresh, read-only VERIFIER. You never saw the build. Change nothing in either worktree; write only into `~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/verifier-4/` and scratch `~/.cache/b0p-ve4/` (literal; TMPDIR `~/.cache/b0p-ve4/t`). **Model/effort:** Opus 5.5, high.

## Candidate (both reviewed: MOVE ON)
- **Client:** `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, head `55184f97162874815246de62b600b2915e5268c1`, base `8170bb8c48b53d260c67c0ae2808b6dcf3ce8802` (story 1's head; stacked, never main). Reviews: `evidence/1k5ntzu0b0p/review-1/` (6 findings, fixed), `review-2/` (1, fixed), `review-3/` (clean), `review-4/` (R4-1, fixed), `review-5/` (clean), `review-6/` (clean), `review-7/` (clean).
- **Control plane:** `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, head `249e35df0cc9fa17e4ac785d1b9f403905632bdb`, base `b3c8dfd4ba6de1c8f0284b1de34d779f459181df`. Reviews `evidence/1k5ntzu0b0p/control-plane/review-1/` (R1-1 fixed), `review-2/` (clean).
- Approved plan (the contract; AC1–AC14 agent-run, AC15 `(live)` = Justin's; receipts S1–S8): `~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md`. Fix reports: `fixer-1-cp/`, `fixer-1-client/`, `fixer-2-client/`, `fixer-3-client/`, `fixer-4-client/`, `fixer-5-client/`, `fixer-6-client/`. Deferred P3s: `follow-ups.md`.

## What to do
1. Load `leorna` (VERIFIER), `engineering-best-practices`, `security-best-practices`, `privacy-compliance-guard`, `api-contract-drift-guard`, `backend-data-migrations`, `mutation-testing-discipline`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (the verifier's duties and the `ac.json` format at the top of `feature-dispatch/scripts/ac-check.sh`) and `~/.claude/skills/leorna/references/gates.md`.
2. **Gates** in your own `git clone --shared` copies at the two heads: control plane `make check`, `bash ./scripts/test-module-add.sh`, S1–S8 by name; client `make check`, `node --test scripts/*-ui.test.cjs`, `make lint audit` (golangci-lint 2.14.0, govulncheck 1.7.0), `test_release.py`, Windows/darwin vet of the story packages (use `./handoff/handofftest/`, not `./handoff/...`), contract `cmp` between repos. Real exit codes in a `SUMMARY.txt`.
3. **Confirm every review finding P0–P2 is closed** on head (cp R1-1; client R1-1…R1-6, R2-1, R4-1), rerunning the reviewers' probes or mutants where they exist.
4. **Every AC1–AC14 on head and on base:** run each AC's test by exact name on the client head against a control plane built from `249e35d` (real Postgres, ClickHouse, MongoDB: your containers `b0p-ve4-*`, removed at the end; AC10 natively through WSL interop), then on base `8170bb8` with head's test files copied in (a build failure on the new names counts as failing). One terminal screenshot per AC you accept (result lines and exit only: no test name, SHA, address bar, domain, tenant ID, token or email; at least ~260 px tall) plus the real admin "Chat upload" page for AC13. Write `verifier/ac.json` with a `command` on each row; AC15 `not_run: "live: owed to Justin"`.
5. Migration 000041 through the real binaries (base fills, head applies, down, base runs as control, head applies again), as S2 says.
6. Self-check (copy outside the evidence folder, no `--reviews`): `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh --repo <client worktree> --base 8170bb8c48b53d260c67c0ae2808b6dcf3ce8802 --plan ~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md <your ac.json>`; quote its last line.

## Rules
- Read-only toward both worktrees. Never push, open a PR, merge or post. Never touch the live server, Justin's real `~/.claude`, `~/.codex`, sign-in, Run key, start-up folder or Credential Manager (check `cmdkey` and the Run key before and after any native Windows run). No domains, tenant IDs or tokens anywhere.
- Mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
`{verdict: clean|not-clean, summary, findings[], ac_status[{ac, accepted, test, screenshot, evidence}], gates[{name, exit}], closed_findings[], defect_loop_skills[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`

## Since verifier 3 (clean at 39a1b30) and blind auditor 2 (NOT ACCEPTED 2 of 15)
- Blind auditor 2 rejected AC8 and AC12 at `39a1b30` (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/auditor-2/ac.json`, mutants in `auditor-2/mutants/`; `ac-check-2-39a1b30.txt`): AC8's test never used the production look interval (`A08-M3` survived); AC12 checked the clean-up only by GET 404 (`A12-M1` survived). Fixer 6 (`57d68c1`, `55184f9`, tests only) fixed both; review 7 is clean.
- **Re-judge AC8 and AC12:** run each cited test by name on head and on `A08-M3`, `A08-M3c` and `A12-M1` (scripts in `fixer-6-client/scripts/`, `fixer-6-client/mutants/`). If a cited test still passes on one, the AC stays not accepted.
- **AC8's wording** says the helper hands over "when the helper next looks, within 15 seconds": the look interval is ≤ 15 s (the test's pin) and the hand-over follows the look (the 1 s run's 15 s bound). The no-override run shows the old helper exits about 15–16 s after an update that lands just after a look; judge AC8 against its words, and say in `found_else` if you read them differently.
- Also re-run every other AC on this head (the earlier rounds' mutants need not be repeated beyond a sample), `git log -p 8170bb8..HEAD -- <each AC's test files>` for narrowing, and AC13 then AC1 on one database.
- **Stop every control-plane process you start before you finish** (`pgrep -af b0p-ve4`). Don't reuse earlier logs as your evidence.
