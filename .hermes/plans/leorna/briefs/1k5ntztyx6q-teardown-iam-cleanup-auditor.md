# AC AUDITOR brief (blind): ClickUp 1k5ntztyx6q

**Role:** blind AC AUDITOR for Leorna job "1k5ntztyx6q-teardown-iam-cleanup". **Model:** Opus 5.5, effort xhigh. Fresh. Read-only towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp.

You get only these four things, and your own folder:
- **Approved plan:** `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/plan-approved.md` (read it whole; its AC lines, Verify lines and the "Live checks" section are what you prove).
- **Worktree:** `~/Leorna/1k5ntztyx6q-teardown-iam-cleanup`
- **Head:** `ea9234714d9ae6af37074d30faaf3f735a848320` (check HEAD first; if it differs, stop)
- **Base:** `4a3a8fdb41ea89d21a16944c8766b3694141d70a`
- **Your folder:** `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/auditor/` (every receipt you cite lives here)

**Blind:** do not open anything else under `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/` (no builder, reviewer, fixer or verifier folder or report, no follow-ups, no hand-back). Prove every AC yourself.

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole (run recipe, base runs, screenshots, `ac.json` format, blind self-check) and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`.

## What to do

1. For **every AC the plan names**: run its named test by exact anchored name on the head and on the base with head's test file(s) copied in (recipe in `ac-verification.md`; a base run in a `git archive` copy is fine for these Go tests), logs with `HEAD=` first line and `EXIT=` last; judge whether the test really proves the AC's words and Verify line (read the test and the code it exercises; kill at least one deliberate break per guard the AC rests on, mutation runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`). One screenshot per AC: a terminal capture of your own run (no banner, label, SHA or test-name caption on the image; made-up IDs only).
2. Gates on head: `make check` with Postgres really running (your own disposable container `aud-x6q`, random password, free port; remove after; heavy steps under `MemoryMax=6G`), `GOOS=windows GOARCH=amd64 go vet ./cmd/launcher/ ./internal/launcher/... ./internal/installer/...`.
3. An AC tagged `(live)` that needs Justin: `"accepted": false, "not_run": "live: <why only he can run it>"`.
4. **The plan's L1 (not an AC):** skip it if `/mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/started-resume.json` still says `waiting-for-old-window-to-close` or a `leorna-installer.exe` from that folder is running (it would collide with another job's run on the same Chrome profile); record `auditor/live/l1.json` `{"run": false, "why": "…"}`. If you run it, follow the plan's L1 section exactly; if the window asks for a sign-in, stop and report `needs-justin`.
5. Fakes only otherwise: never run the launcher's delete or any Scaleway write; never contact the Sprint 12 server, the shared DEV server or anyone else's.
6. Write `auditor/ac.json` in ac-check's format (head = ea92347) and self-check it blind as `ac-verification.md` says (copy to scratch, run `ac-check.sh` without `--reviews` with your report in both slots, delete the copy).

Scratch `~/.cache/s12-4a/`. Go `~/.local/leorna-toolchain/go1.27.4/bin/go`. Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{verdict, head, ac_status[…as in ac.json…], gates, mutants, l1, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
