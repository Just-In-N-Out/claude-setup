# FIXER brief, after ac-check NOT ACCEPTED (round 1): 1k5ntzu0b0k persistent sign-in — leorna-client

**Role:** FIXER for Leorna story `1k5ntzu0b0k`, pipeline Full. **Model/effort:** Opus 5.5, high (until Fable's limit resets 2026-12-18 6pm New York; then the normal role models).

## What to fix

`ac-check.sh` on client head `a1491e5b32a9f083fab2251336c75eb953b5a6ff` printed (full output: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/ac-check-1-a1491e5.txt`):

```
AC5  NOT ACCEPTED: auditor did not accept it
NOT ACCEPTED: 1 of 11 ACs on a1491e5
```

Both reports: verifier `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/verifier/ac.json` (accepted AC5, but its found_else says the cited test doesn't assert the actor: mutant S06) and auditor `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/auditor/ac.json` (did not accept AC5). The auditor's reason: AC5 says "Change history shows who did it", but `TestAC5AdminSignsAComputerOut`'s audit check (`login/e2e_harness_test.go`, `e2eAuditRow` / `auditAction` regex) skips the person cell (`<td class="who">`) and compares only the action text. A server mutant recording the admin's sign-out under "Leorna (automatic)" passes TestAC5 (auditor `mutants/S1-ac5.log`, `S1-probe-head.log`, `S1-probe-mutant.log`; probe source `auditor/bin/zz_auditor_probe_test.go.txt`). Head's behaviour is correct (the page names "Dev Admin"); only the test is too weak.

**Fix:** make `TestAC5AdminSignsAComputerOut` also assert the person cell of that computer's Change history row (the signed-in dev admin's display name). Expected to be a test-only change. Prove it: the strengthened test passes on head and fails against the auditor's S1 server mutant (rebuild it as an overlay-built control-plane binary from `b3c8dfd`, clean vcs stamp via your own `git clone -q --shared --no-checkout` + detached checkout), and against the verifier's S06.

- Worktree: `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in`, branch `feat/1k5ntzu0b0k-persistent-sign-in`, head `a1491e5…`, base `b9e59335…` (Yan's PR #55; no upstream, never push). Control plane `b3c8dfd4ba6de1c8f0284b1de34d779f459181df` (don't change that repo).
- Approved plan: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md`.

## How

1. Load skills and say so: `leorna` (fixer rules), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`. Read `leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.
2. Verify the gap yourself first (run TestAC5 against the S1 mutant binary: it passes on a1491e5).
3. Strengthen the test, commit `fix(1k5ntzu0b0k): …` (identity from `~/.gitconfig`, no AI attribution, no `CLAUDE.md`, no `.github/`).
4. Re-run on the new head: `make check`, `node --test scripts/*-ui.test.cjs`, `make lint audit`, and AC1–AC10 by name against the control-plane binaries (`b3c8dfd`, and `0494fca` for AC9), each with its own `*_test` database in `leorna-test-pg` and throwaway HOME, `-timeout`. Logs with real exit codes to `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/fixer-2-client/`. Host: Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first, keep `/usr/local/bin` on PATH, Chrome `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`, scratch and TMPDIR `~/.cache/b0k-fix2-client/` (literal). Long commands: background plus foreground polls under 3 minutes.
5. Stop at `ready-for-next-review`. Never push, PR, merge or post; never print tokens; never touch Justin's real `~/.claude`, `~/.codex` or Leorna sign-in.

- Runaway memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
- Other problems: `found_else`; don't fix them.
- **skill_lessons:** list only (`skill_lessons[{skill, lesson, evidence, enforce}]`, `enforce` none or a check proposal); never edit skills or memory. An empty list is normal.

## Return

`{name, status, findings[{id: "AC5", verdict: fixed|pushed_back, test, commit, evidence}], head, gates[{name, exit}], ac_status[...], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
