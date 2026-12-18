# REVIEWER brief, round 3 (delta): 1k5ntzu0b0k persistent sign-in — leorna-client

**Role:** fresh, independent REVIEWER, report only. You never saw the build or earlier reviews' work. Change no source, commit nothing, write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/review-3/`.
**Model/effort:** Opus 5.5, high.

## What to review
Delta round: only the fix commit `a1491e5b32a9f083fab2251336c75eb953b5a6ff..8170bb8c48b53d260c67c0ae2808b6dcf3ce8802` ("AC5 test checks who Change history names for the admin's sign-out") and what it touches. Anything else you notice is P3.
- Why it exists: the blind auditor did not accept AC5 ("Change history shows who did it") because `TestAC5AdminSignsAComputerOut` compared only the action text; a server mutant recording the admin's sign-out under "Leorna (automatic)" passed. The fixer made `e2eAuditRow` also capture the person cell (`auditFor(name)`; `auditAction` wraps it, so AC4 is unchanged) and TestAC5 now requires "Dev Admin" and the dev admin's email (fixed values from the control plane's `DevLogin`).
- Worktree: `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in`, branch `feat/1k5ntzu0b0k-persistent-sign-in`. Story base `b9e59335d1a4e8fb6ea84c79d02259bc6834078f` (Yan's PR #55). Control plane for the AC runs: `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in` at `b3c8dfd4ba6de1c8f0284b1de34d779f459181df` (build binaries from your own `git clone -q --shared --no-checkout` + detached checkout for a clean vcs stamp).
- Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md`.
- Earlier rounds (read after your own first pass): `evidence/1k5ntzu0b0k/review-1/`, `review-2/` (clean at a1491e5). The fixer's evidence: `evidence/1k5ntzu0b0k/fixer-2-client/` (judge it, don't trust it).

Check: does the strengthened test really prove "who did it" and can it fail (rebuild the S1 mutant: admin sign-out recorded under the automatic actor)? Does the regex still match the real page on head (no silent pass, no flaky match)? Did AC4 or other tests using `auditAction` change behaviour? Does the email check leak the address into logs or evidence? Does it hardcode anything that breaks on a different dev setup?

## Skills
`leorna` (reviewer rules), `engineering-best-practices`, `requesting-code-review` and `code-review-practice` (report only), `mutation-testing-discipline`. Read `leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first. Follow `review-fix-cadence` for severities and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` → "The reviewer's duties" and "Records".

## How
Run on head: `make check`, `node --test scripts/*-ui.test.cjs`, and AC4 + AC5 by name against the `b3c8dfd` binary (own `*_test` database in `leorna-test-pg`, own throwaway HOME, `-timeout`). Host: Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first, keep `/usr/local/bin` on PATH, Chrome `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`, scratch and TMPDIR `~/.cache/b0k-r3-client/` (literal). Never edit the worktree; never print tokens; never touch Justin's real `~/.claude`, `~/.codex` or Leorna sign-in. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Long commands: background plus foreground polls under 3 minutes.

## Output
1. Write `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/review-3/review.json`: `{"round": 3, "scope": "delta", "from": "a1491e5b32a9f083fab2251336c75eb953b5a6ff", "head": "8170bb8c48b53d260c67c0ae2808b6dcf3ce8802", "findings": [{"id": "R3-1", "severity": "P0|P1|P2|P3", "file_line": "...", "claim": "...", "scenario": "<5+ words>"}]}` (empty when clean; a repeat needs `repeats` and `new_fact`).
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in --base b9e59335d1a4e8fb6ea84c79d02259bc6834078f /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k` — exit 2 means your file is wrong: fix it.
3. Return as text: `{verdict: clean|findings, findings[...], ac_status[{ac, accepted, test, evidence}], gates[{name, exit}], found_else[], skill_lessons[]}` (AC11 `not_run`). skill_lessons: list only (`{skill, lesson, evidence, enforce}`); never edit skills or memory. End with `MAIN SESSION: check and save these skill_lessons now.`
