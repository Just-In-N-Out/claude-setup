# AC AUDITOR brief (blind, combined branch): teardown leftovers, ClickUp 1k5ntztyx6q

**Role:** blind AC AUDITOR for Leorna job "1k5ntztyx6q-teardown-iam-cleanup". **Model:** Opus 5.5, effort xhigh. Fresh. Read-only towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp.

You get only these four things, and your own folder:
- **Approved plan:** `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/plan-approved.md` (read it whole; its AC lines, Verify lines and the "Live checks" section are what you prove).
- **Worktree:** `~/Leorna/sprint12-combined-ukj-x6q` (branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown`: main `9851218` + small admin fixes + this story; a separate auditor proves small admin fixes)
- **Head:** `8d014ca4c010f9cacb804ffa130bc95afc647cb5` (check HEAD first; if it differs, stop)
- **Base:** `9851218b00191ac3b246f94f4ced90d3b4ec95a9`
- **Your folder:** `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/auditor/` (every receipt you cite lives here)

**Blind:** do not open anything else under `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/` (no builder, reviewer, fixer, verifier or older auditor folder of any name or report, no follow-ups, no hand-back), and nothing under `~/.hermes/plans/leorna/evidence/sprint12-combined/`. Prove every AC yourself.

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole (run recipe, base runs, screenshots, `ac.json` format, blind self-check) and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`.

## What to do

1. For **every AC the plan names**: run its named test by exact anchored name on the head and on the base with head's test file(s) copied in (recipe in `ac-verification.md`; a base run in a `git archive` copy is fine for these Go tests), logs with `HEAD=` first line and `EXIT=` last; judge whether the test really proves the AC's words and Verify line (read the test and the code it exercises; kill at least one deliberate break per guard the AC rests on, mutation runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`). One screenshot per AC: a terminal capture of your own run (no banner, label, SHA or test-name caption on the image; made-up IDs only).
2. Gates on head: `make check` with Postgres really running (your own disposable container `aud5-x6q`, random password, `_test` db, free port; remove after; heavy steps under `MemoryMax=6G`; run it in a single-branch scratch clone detached at head, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`; read `~/.claude/skills/leorna/references/gates.md` first; put an owned, checked `tofu` 1.12.6 on PATH and stop unless `command -v tofu` resolves to it), `GOOS=windows GOARCH=amd64 go vet ./cmd/launcher/ ./internal/launcher/... ./internal/installer/...`.
3. An AC tagged `(live)` that needs Justin: `"accepted": false, "not_run": "live: <why only he can run it>"`.
4. **The plan's L1 (not an AC): skip it** (the installer on the Windows desktop is in use for this branch's live deploy); record `auditor/live/l1.json` `{"run": false, "why": "installer in use for the combined-branch redeploy; AC10 with an installer built from this head is the live check"}`. Do prove `scripts/dist.sh` builds the Windows installer from head, in your scratch only.
5. Fakes only otherwise: never run the launcher's delete or any Scaleway write; never contact the Sprint 12 server, the shared DEV server or anyone else's.
6. Write `auditor/ac.json` in ac-check's format (head = `8d014ca4c010f9cacb804ffa130bc95afc647cb5`) and self-check it blind as `ac-verification.md` says (copy to scratch, run `ac-check.sh` without `--reviews` with your report in both slots, delete the copy).

Scratch `~/.cache/s12-cmb-ax6q/`. Go `~/.local/leorna-toolchain/go1.27.5/bin/go`, `GOTOOLCHAIN=local`. Long runs: wait inside your turn with short foreground polls (under ~175 s per call). Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under 3 minutes. You cannot start other agents.

## Report

`{verdict, head, ac_status[…as in ac.json…], gates, mutants, l1, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
