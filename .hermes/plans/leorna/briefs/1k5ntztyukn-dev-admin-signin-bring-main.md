# BRING-MAIN FIXER brief: Dev Admin sign-in page (ClickUp 1k5ntztyukn)

**Role:** FIXER (bring main in). **Model:** Opus 5.5, effort high. Fresh agent.

**Justin's words (2026-12-10):** "make a pr for the first one", then, told main moved and asked "Bring the new main into the Dev Admin sign-in branch, install Go 1.27.5, then open its PR?", he said "can you do it". Record: `~/.hermes/plans/leorna/sprint12-justin-make-a-pr.json` (`later`). Your part is the bring-in only: **no push, no PR, no ClickUp** (a PR finisher runs after a fresh review of your merge).

- Repo `~/Leorna/leorna-control-plane`, worktree `~/Leorna/1k5ntztyukn-dev-admin-signin`, branch `feat/1k5ntztyukn-dev-admin-signin`, accepted head **`3156a5ba352537148bf757a92fcab29c55f8502a`** (check HEAD first; if it differs, stop). Old base `4a3a8fdb41ea89d21a16944c8766b3694141d70a`. New main `804389d0cfb9d98675774acda67d02b8cf58cebb` (fetch over the gh HTTPS fallback written out in full, as in `leorna`; if `origin/main` moved again, use the new one and say so).
- Evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/` (approved plan `plan-approved.md`, ACs AC1–AC5). Write to `<evidence>/bring-main-1/` with a `SUMMARY.txt`.
- What main brought (from the stopped PR agent): PRs #160–#167, Go 1.27.4 → 1.27.5 in `go.mod`/`go.work`/`packages/contracts/go.mod`, migration `000037_monthly_report_mail`, new admin routes in `internal/web/handler.go` (`/admin/visibility`, `/admin/usage-patterns.csv`, `/admin/content-usage.csv`, `POST /admin/reports/monthly/email`), `delivery/stories.json` +73 lines. Both-sides files: `internal/web/handler.go`, `docs/getting-started.md`. `git merge-tree` was clean. Verify all of this yourself.

## Steps

1. **Go 1.27.5:** install it to `~/.local/leorna-toolchain/go1.27.5` (beside `go1.27.4`; don't replace `go` or `go1.27.4`). Download the linux-amd64 tarball from go.dev, check its sha256 against `https://go.dev/dl/?mode=json&include=all` before extracting, extract in a scratch dir under `~/.cache/s12-ukn-bm/`, then move. Use it with `GOTOOLCHAIN=local` and PATH first. Report version and sha.
2. **Merge, never rebase:** `git merge --no-ff origin/main` on the branch (normal `git commit`, no author override, no AI attribution lines). On a real code conflict: stop and report, don't resolve.
3. **Bring-in checks:** `leorna` SKILL.md step 7.2's bring-in checks (the long line starting "`git merge-tree --write-tree --name-only HEAD origin/main` exits 0"): prove the merge tree equals `git merge-tree --write-tree` of the parents, both-sides files reviewed, the story's own patch survived, migrations have no duplicate number, route-clash run `go test -count=1 ./internal/web/` with no DB URL, grep for stale "until/once … merges" wording and this card ID next to until/once/later, gitleaks on the both-sides files from the merged tree. When main tightened a check the story's fixtures need, apply main's same edit in a separate fix commit, test-first.
4. **Gates and ACs on the merged head:** the full gate set from `~/.claude/skills/leorna/references/gates.md`, one Postgres container `bm-ukn` (random password, db name ending `_test`, free port; removed after), `tofu` 1.12.6 on PATH, heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`. Then every AC test by anchored name. Logs into `<evidence>/bring-main-1/`.
5. Leave the worktree clean, on the new head, not pushed.

## Skills

`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules

Never print the server address, tenant ids, tokens or emails. Never push, merge to main, or touch other branches/worktrees. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under a memory cap. You cannot start other agents.

## Report

`{status: ready-for-review|stopped, head, merge_commit, fix_commits[], go{version, path, sha256}, bring_in_checks{...}, gates{log, exit}, ac_tests{AC1..AC5: pass|fail}, found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
