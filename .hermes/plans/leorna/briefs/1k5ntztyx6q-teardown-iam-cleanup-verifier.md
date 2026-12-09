# VERIFIER brief: Launcher teardown deletes the project's IAM apps, keys and policies (ClickUp 1k5ntztyx6q)

**Role:** VERIFIER for Leorna job "1k5ntztyx6q-teardown-iam-cleanup". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh and **read-only** towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp. You write only into `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/verifier/`.

- Worktree `~/Leorna/1k5ntztyx6q-teardown-iam-cleanup`, branch `feat/1k5ntztyx6q-teardown-iam-cleanup`, **head `ea9234714d9ae6af37074d30faaf3f735a848320`**, base `4a3a8fdb41ea89d21a16944c8766b3694141d70a`. Check HEAD first; if it differs, stop.
- Approved plan (read it whole): `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/plan-approved.md`; Justin's "go" with every ⭐ answer: `justin-go.json` beside it. Review rounds 1 and 2 are done; round 2 is clean (`review-2/referee.txt`: MOVE ON at ea92347). Follow-ups: `follow-ups.md`.
- You never saw the build. You may read the builder's, reviewers' and fixer's evidence to compare, but every receipt you cite must be your own run, in your own folder.

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole (the run recipe, base runs, screenshots, `ac.json` format, self-check) and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`.

## What to do

1. Re-run the gates on the head: `make check` with Postgres really running (your own disposable container `ver-x6q`, a random password, a free port; remove after), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`; `GOOS=windows GOARCH=amd64 go vet ./cmd/launcher/ ./internal/launcher/... ./internal/installer/...`; `scripts/dist.sh` builds the Windows installer.
2. **Every AC1–AC9**: run its named test by exact anchored name on the head (log with `HEAD=` first line, `EXIT=` last, `-v` output) and on the base with head's test files copied in, per the recipe (on this base the AC tests fail to build with `undefined:` for the new code, which the plan and ac-check accept as a build failure of the new code). One screenshot per AC: a terminal capture of your own run (no banner, label, SHA or test-name caption drawn on it; made-up IDs only). Kill at least one deliberate break per guard the AC rests on (mutation runs under `MemoryMax=4G`).
3. **AC10 (live)** is Justin's delete at sprint end: `"accepted": false, "not_run": "live: Justin clicks Delete instance on his Sprint 12 server with the fixed installer at sprint end"`.
4. **L1 (not an AC; the plan's read-only audit rehearsal on Windows):** do it only if it cannot collide with the Sprint 12 resume rehearsal, which is waiting on the same installer Chrome profile. Check `/mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/started-resume.json`: if its state is still `waiting-for-old-window-to-close`, or a `leorna-installer.exe` from that folder is running, **skip L1** and write `verifier/live/l1.json` with `{"run": false, "why": "…"}`. If you do run it, follow the plan's L1 section exactly (fixed build in `bin-x6q\`, input from an empty file, raw output mode 600 never quoted, counts and yes/no only; never read the Chrome profile or `.dpapi` files, never answer the cleanup question, never `POST /install/delete`). If the window asks for a sign-in, stop and report `needs-justin` with the one-line action.
5. Fakes only otherwise: **never run the launcher's delete or any Scaleway write.** Never contact the Sprint 12 server, the shared DEV server or anyone else's.
6. Write `verifier/ac.json` in ac-check's format (head = ea92347), then self-check it blind as `ac-verification.md` says (copy to scratch, run `ac-check.sh` without `--reviews`, delete the copy).

## Scratch and desktop

Scratch `~/.cache/s12-4v/`. Go `~/.local/leorna-toolchain/go1.27.4/bin/go`. Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{verdict: clean|findings, head, ac_status[{ac, accepted, test, log, base_log|base_exempt, screenshot, evidence, not_run?}], gates{log, exit}, mutants{log, killed, survived}, l1{run, why|results}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`. A clean verdict needs every AC1–AC9 accepted on ea92347; AC10 not_run as above.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
