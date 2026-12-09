# BUILDER brief: Small admin fixes: SSO link, setup count, rename history (ClickUp 1k5ntztyukj)

**Role:** BUILDER for Leorna job "1k5ntztyukj-admin-small-fixes". **Model:** Opus 5.5, effort xhigh.

- Plan (approved, read-only): `~/.hermes/plans/leorna/evidence/1k5ntztyukj/plan-approved.md` (same text as `~/.hermes/plans/leorna/1k5ntztyukj-admin-small-fixes.md`).
- Evidence folder `<evidence>` = `~/.hermes/plans/leorna/evidence/1k5ntztyukj/`; planner's material in `<evidence>/planner/`.
- Branch `feat/1k5ntztyukj-admin-small-fixes`, worktree `~/Leorna/1k5ntztyukj-admin-small-fixes`. Scratch `~/.cache/s12-3b/`.
- Job note: one branch for three cards, one commit (or more) per bug, each `feat(<that bug's card id>): …` (1k5ntztyukj SSO link, 1k5ntztyukh setup count, 1k5ntztyukp rename history). The admin check on the sign-in-time pack load is a real guard: its own test and mutant. AC8's click count uses the hunt repo `/home/justin/Leorna/1k5ntztwv8w-hunt` read-only (`clicks/`, `driver/`); write `T3-after.json` into `<evidence>/builder/`, never into the hunt repo.

## Approval

Justin said **"go"** on 2026-12-09 to this plan with every recommended (⭐) answer (record: `<evidence>/justin-go.json`). The approved copy is `<evidence>/plan-approved.md` (read-only; `ac-check.sh` reads it). Build exactly that plan; where it offers options, the ⭐ one is chosen. If the plan turns out wrong or impossible somewhere, stop and report it as a question (`status: stopped`), don't redesign. Pipeline: **Full** for every job.

## Skills to load first, in order (say so in your first steps)

`leorna` (BUILDER role; shared notes `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory`), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (for every guard: admin checks, name/owner guards, the CSRF/escaping paths), plus every specialist the plan's `## Skills` section names. Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

## How to build

- **Worktree:** `git -C ~/Leorna/leorna-control-plane worktree add -b <branch> ~/Leorna/<job> 4a3a8fdb41ea89d21a16944c8766b3694141d70a` (the plan's base; `origin/main` was still `4a3a8fd` at dispatch). Three sibling builders create worktrees in the same repo at the same time: if git reports a lock, wait a few seconds and retry; never delete another lock file, never run `git worktree prune`.
- **Test first:** one named test per AC exactly as the plan names it, RED on the base shown in a log before the fix, then GREEN; prove each guard with deliberate breaks (`mutation-testing-discipline`; mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`). If the planner left a prototype patch in `<evidence>/planner/`, you may use it, but tests still go RED first and every line is yours to justify.
- **Gates:** the control plane's `make check` with Postgres tests really running (read PASS lines from `-v` or a `go test -json` stream; tests that skip without a DB don't count). Use **your own disposable Postgres container and port** (name `pg-<job id>`, a free port), not `leorna-test-pg`: three siblings run gates at the same time. Run heavy steps (`make check`, `go test ./...`) under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, because four builders share the desktop's memory. Remove your container when done.
- **Evidence** in `<evidence>/builder/`: RED and GREEN logs per AC, the gate log with its `EXIT=` line, and **one screenshot per AC** (a browser picture of the page on a local copy of the server built from your head, or a terminal capture of the test run for an AC with nothing visual). No banner, label, test name or SHA drawn on any image. No server domain, URL bar, tenant ID (also the `tenant-<12 hex>` handle), token or email visible: crop or mask, then look at each picture before saving it.
- **Commits:** `feat(<card id>): …` on your branch, git's own identity (never `-c user.*`, `--author` or env overrides), no `Co-Authored-By` or AI attribution lines. Check `git log -1 --pretty=format:'%an <%ae>'` is `Justin Issa` with the Leorna address. Never commit `CLAUDE.md`.
- **Never:** push, open a PR, merge, write to ClickUp, contact the live Sprint 12 server (an agent checks it later, after review), touch the shared team DEV server or anyone's cloud resources, change `.github/`, or edit `delivery/stories.json` (the finisher does that at PR time).
- **Scratch:** your own folder `~/.cache/s12-3b/` (fresh; short paths). The session scratchpad is a small shared RAM disk.
- **Memory kills:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as pass or fail; say so in the report, find what grew, rerun under a cap.
- Any other bug you find: don't fix it or fold it in; list it in `found_else`.
- You cannot start other agents. Don't end your turn to wait on background commands; poll in the foreground under 3 minutes.

## Stop at `ready-for-review` and report

`{status: ready-for-review|stopped, stop_reason, branch, worktree, base, head, commits[], ac_results[{ac, test, red_log, green_log, screenshot}], gates{command, log, exit}, mutants{log, killed, survived}, touched_files[], deviations_from_plan[], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind: Claude Code hook, git hook, test, lint, script; what it checks; where it runs). An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
