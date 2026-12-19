# FIXER 3 brief: 1k5ntzu0b0p — client, AC5's cited test lacks a private key (verifier finding)

**Role:** FIXER for Leorna story `1k5ntzu0b0p`, client part. **Model/effort:** Opus 5.5, high.

## Finding (verifier, head `4d795956432f323db9805c503ee45426c4c1e2f4`): P2, blocks AC5
AC5 names "a private key" among the secrets removed before anything is sent, but `madeUpSecrets()` in `chatupload/ac_e2e_test.go` has no PEM private-key block, so a mutant that skips the gitleaks `private-key` rule passes `TestAC5SecretsAreRemovedBeforeAnythingIsSent` (only scrub unit tests catch it). The code is correct. The verifier's one-row fixture diff and logs: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/verifier/probes/ac5-private-key/` (`probe.diff`, `probe-head.log`, `mutant-ac5-cited.log`, `mutant-ac5-pem.log`, `mutant-scrub-unit.log`). Report: `verifier/SUMMARY.txt`.

Fix in the test only, keeping the test's name: add a made-up PEM private-key message (built from parts so no full key-shaped string sits in the source, since `gitleaks git` scans every commit; follow how the other made-up secrets are built), checked on all three paths (helper, manual hand-off, Share). Also check AC5's fixture against every other kind AC5 lists in the approved plan (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md`) and add any other missing kind the same way; say which.

## How
1. Load `leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`. Read both `repeat-mistakes.md` files.
2. Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, head `4d79595`. Never merge, rebase or bring in `main`. Control plane for e2e: your own `git clone --shared` of `~/Leorna/leorna-control-plane` at `249e35df0cc9fa17e4ac785d1b9f403905632bdb`; e2e env as in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/fixer-2-client/scripts/gates-ac.sh` and `verifier/bin/`.
3. Show the strengthened AC5 test kills the private-key mutant (and passes on head), then one commit `fix(1k5ntzu0b0p): …`. Identity from `~/.gitconfig`; no AI attribution lines; no `.github/`; never commit `CLAUDE.md`.
4. Gates on the new head: `make check`, `make lint audit` (golangci-lint 2.14.0, govulncheck 1.7.0), `gitleaks git` over `8170bb8..HEAD`, story-package Windows/darwin vet (with `./handoff/handofftest/`), AC5 by exact name on head (and on base `8170bb8` with head's test files plus `package <name>` stub files for the story's new packages: fails to build). Own containers `b0p-f3cl-*`, removed at the end; scratch/TMPDIR `~/.cache/b0p-f3cl/` (literal); Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first, keep `/usr/local/bin` and node on PATH; `docker start leorna-test-pg`. Mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
5. A new AC5 terminal screenshot (result lines and exit only: no test name, SHA or secrets), evidence in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/fixer-3-client/`.

## Rules
- Test change only; no production code. Never push, open a PR, merge or post. Never touch Justin's real tool homes, sign-in, Run key or Credential Manager.
- Don't chase the one-off AC8 timeout the verifier saw (recorded in follow-ups) unless it reproduces in your runs; then report it in `found_else`.
- earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
`{name, status: ready-for-next-review|stopped, summary, head, commits[], kinds_checked[], gates[{name, exit}], ac5_runs{head, base}, mutants[], shots[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
