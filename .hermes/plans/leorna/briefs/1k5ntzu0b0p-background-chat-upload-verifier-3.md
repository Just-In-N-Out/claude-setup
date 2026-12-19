# VERIFIER 3 brief: 1k5ntzu0b0p background chat upload (both repos)

**Role:** fresh, read-only VERIFIER. You never saw the build. Change nothing in either worktree; write only into `~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/verifier-3/` and scratch `~/.cache/b0p-ve3/` (literal; TMPDIR `~/.cache/b0p-ve3/t`). **Model/effort:** Opus 5.5, high.

## Candidate (both reviewed: MOVE ON)
- **Client:** `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, head `39a1b306d572830a83533ffb842e785f3946d0c2`, base `8170bb8c48b53d260c67c0ae2808b6dcf3ce8802` (story 1's head; stacked, never main). Reviews: `evidence/1k5ntzu0b0p/review-1/` (6 findings, fixed), `review-2/` (1, fixed), `review-3/` (clean), `review-4/` (R4-1, fixed), `review-5/` (clean), `review-6/` (clean).
- **Control plane:** `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, head `249e35df0cc9fa17e4ac785d1b9f403905632bdb`, base `b3c8dfd4ba6de1c8f0284b1de34d779f459181df`. Reviews `evidence/1k5ntzu0b0p/control-plane/review-1/` (R1-1 fixed), `review-2/` (clean).
- Approved plan (the contract; AC1–AC14 agent-run, AC15 `(live)` = Justin's; receipts S1–S8): `~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md`. Fix reports: `fixer-1-cp/`, `fixer-1-client/`, `fixer-2-client/`, `fixer-3-client/`, `fixer-4-client/`, `fixer-5-client/`. Deferred P3s: `follow-ups.md`.

## What to do
1. Load `leorna` (VERIFIER), `engineering-best-practices`, `security-best-practices`, `privacy-compliance-guard`, `api-contract-drift-guard`, `backend-data-migrations`, `mutation-testing-discipline`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (the verifier's duties and the `ac.json` format at the top of `feature-dispatch/scripts/ac-check.sh`) and `~/.claude/skills/leorna/references/gates.md`.
2. **Gates** in your own `git clone --shared` copies at the two heads: control plane `make check`, `bash ./scripts/test-module-add.sh`, S1–S8 by name; client `make check`, `node --test scripts/*-ui.test.cjs`, `make lint audit` (golangci-lint 2.14.0, govulncheck 1.7.0), `test_release.py`, Windows/darwin vet of the story packages (use `./handoff/handofftest/`, not `./handoff/...`), contract `cmp` between repos. Real exit codes in a `SUMMARY.txt`.
3. **Confirm every review finding P0–P2 is closed** on head (cp R1-1; client R1-1…R1-6, R2-1, R4-1), rerunning the reviewers' probes or mutants where they exist.
4. **Every AC1–AC14 on head and on base:** run each AC's test by exact name on the client head against a control plane built from `249e35d` (real Postgres, ClickHouse, MongoDB: your containers `b0p-ve3-*`, removed at the end; AC10 natively through WSL interop), then on base `8170bb8` with head's test files copied in (a build failure on the new names counts as failing). One terminal screenshot per AC you accept (result lines and exit only: no test name, SHA, address bar, domain, tenant ID, token or email; at least ~260 px tall) plus the real admin "Chat upload" page for AC13. Write `verifier/ac.json` with a `command` on each row; AC15 `not_run: "live: owed to Justin"`.
5. Migration 000041 through the real binaries (base fills, head applies, down, base runs as control, head applies again), as S2 says.
6. Self-check (copy outside the evidence folder, no `--reviews`): `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh --repo <client worktree> --base 8170bb8c48b53d260c67c0ae2808b6dcf3ce8802 --plan ~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md <your ac.json>`; quote its last line.

## Rules
- Read-only toward both worktrees. Never push, open a PR, merge or post. Never touch the live server, Justin's real `~/.claude`, `~/.codex`, sign-in, Run key, start-up folder or Credential Manager (check `cmdkey` and the Run key before and after any native Windows run). No domains, tenant IDs or tokens anywhere.
- Mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
`{verdict: clean|not-clean, summary, findings[], ac_status[{ac, accepted, test, screenshot, evidence}], gates[{name, exit}], closed_findings[], defect_loop_skills[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`

## Since verifier 2 (clean at 06103af) and the blind auditor (NOT ACCEPTED 5 of 15)
- The blind auditor rejected AC5, AC8, AC9, AC11 and AC13 at `06103af`: each cited test left out a clause of the AC (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/auditor/ac.json`, mutants in `auditor/mutants/`; ac-check `ac-check-1-06103af.txt`). Fixer 5 (`962fde4`…`39a1b30`, tests only) strengthened those five tests; review 6 is clean.
- **Re-judge AC5, AC8, AC9, AC11, AC13 the ac-verification way:** run each cited test by name on head and on each of the auditor's named mutants for it (`A5-reads-tool-use-input`, `A5-whole-message-marker`, `A5-no-env-file-rule`, `A8-helper-falls-through-to-guardlaunch`, `A9s-app-start-skips-entry-vs-desktop-test`, `A11-cp-no-delete`, `A11-cp-purge-keeps-messages`, `A13-cp-member-may-switch`; scripts in `fixer-5-client/scripts/` and `auditor/bin/`). A mutant of a file only a nested `go build` compiles (AC8, AC9) must run on a disk copy: `-overlay` doesn't reach that build. If a cited test still passes on a mutant, the AC stays not accepted, and say which test does catch it.
- Run `git log -p 8170bb8..HEAD -- <each AC's test files>` and check no round narrowed an AC's assertion. AC13 changes the shared dev person's role: run it, then AC1, on the same database.
- Don't reuse earlier verifier, auditor or fixer logs as your evidence; read them only to find commands.
