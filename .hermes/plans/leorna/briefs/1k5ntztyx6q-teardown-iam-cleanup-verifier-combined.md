# VERIFIER brief (combined branch): Launcher teardown deletes the project's IAM apps, keys and policies (ClickUp 1k5ntztyx6q)

**Role:** VERIFIER for Leorna job "1k5ntztyx6q-teardown-iam-cleanup". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh and **read-only** towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp. You write only into `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/verifier/`.

- **Justin (2026-12-13):** "combine them all into one main branch so that we just do the fix once … Run verifications for each and make sure you have separate agents working on them." This story now lives on the combined branch with small admin fixes (1k5ntztyukj+ukh+ukp); a separate verifier checks that story. **You verify teardown leftovers only.**
- Worktree `~/Leorna/sprint12-combined-ukj-x6q`, branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown`, **head `8d014ca4c010f9cacb804ffa130bc95afc647cb5`** = main `9851218` + small admin fixes `f76b40d` (merge `2d2dcbf`, hand-resolved in `internal/web` only) + this story `ea92347` (merge `8d014ca`, conflict-free). **Base `9851218b00191ac3b246f94f4ced90d3b4ec95a9`** (= `git merge-base HEAD origin/main`). Check HEAD first; if it differs, stop. This story's own accepted head was `ea92347` (old verifier and auditor folders `verifier-ea92347/`, `auditor-ea92347/`: compare only, never cite).
- Approved plan (read it whole): `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/plan-approved.md`; Justin's "go" with every ⭐ answer: `justin-go.json` beside it. Review round 3 (delta `ea92347..8d014ca`) is clean: MOVE ON at 8d014ca. Follow-ups: `follow-ups.md`.
- You never saw the build. You may read the builder's, reviewers' and fixer's evidence to compare, but every receipt you cite must be your own run, in your own folder.

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole (the run recipe, base runs, screenshots, `ac.json` format, self-check) and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`.

## What to do

1. Re-run the gates on the head: `make check` with Postgres really running (your own disposable container `ver4-x6q`, a random password, a free port; remove after), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`; `GOOS=windows GOARCH=amd64 go vet ./cmd/launcher/ ./internal/launcher/... ./internal/installer/...`; `scripts/dist.sh` builds the Windows installer.
2. **Every AC1–AC9**: run its named test by exact anchored name on the head (log with `HEAD=` first line, `EXIT=` last, `-v` output and the `--- PASS: <name>` line) and on the base `9851218` with head's test files copied in, per the recipe (on this base the AC tests fail to build with `undefined:` for the new code, which the plan and ac-check accept as a build failure of the new code). One screenshot per AC: a terminal capture of your own run (no banner, label, SHA or test-name caption drawn on it; made-up IDs only). Kill at least one deliberate break per guard the AC rests on (mutation runs under `MemoryMax=4G`).
3. **AC10 (live)** is Justin's delete at sprint end: `"accepted": false, "not_run": "live: Justin clicks Delete instance on his Sprint 12 server with the fixed installer at sprint end"`.
4. **L1 (the plan's read-only audit rehearsal on Windows): skip it this round.** Justin's Sprint 12 installer is in use for a live redeploy on the same Chrome profile; write `verifier/live/l1.json` with `{"run": false, "why": "installer in use for the combined-branch redeploy; AC10 with an installer built from this head is the live check"}`. Do prove `scripts/dist.sh` builds the Windows installer from this head (in your scratch, not in the Windows folder).
5. Fakes only otherwise: **never run the launcher's delete or any Scaleway write.** Never contact the Sprint 12 server, the shared DEV server or anyone else's.
6. Write `verifier/ac.json` in ac-check's format (head = `8d014ca4c010f9cacb804ffa130bc95afc647cb5`), then self-check it blind as `ac-verification.md` says (copy to scratch, run `ac-check.sh` without `--reviews`, delete the copy).

## Scratch and desktop

Scratch `~/.cache/s12-cmb-vx6q/`. Go `~/.local/leorna-toolchain/go1.27.5/bin/go`, `GOTOOLCHAIN=local`; `tofu` 1.12.6 on PATH. To keep the worktree read-only, run `make check` in a single-branch scratch clone detached at head (`~/.claude/skills/leorna/references/gates.md`), wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock` (another verifier runs gates too). Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{verdict: clean|findings, head, ac_status[{ac, accepted, test, log, base_log|base_exempt, screenshot, evidence, not_run?}], gates{log, exit}, mutants{log, killed, survived}, l1{run, why|results}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`. A clean verdict needs every AC1–AC9 accepted on 8d014ca; AC10 not_run as above.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
