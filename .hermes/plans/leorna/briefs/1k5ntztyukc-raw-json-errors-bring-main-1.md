# BRING-MAIN FIXER brief: raw JSON error pages (ClickUp 1k5ntztyukc, with Yan's 1k5ntztyn15)

**Role:** FIXER (bring main in). **Model:** Opus 5.5, effort high. Fresh agent.

**Justin's words (2026-12-12):** after PR #168 merged: "make next pr and lets do it", and "make sure branch is updated … merge and all". Record: `~/.hermes/plans/leorna/sprint12-justin-make-a-pr.json` (`later`). Your part is the bring-in only: **no push, no PR, no ClickUp**.

- Repo `~/Leorna/leorna-control-plane` (local main fast-forwarded to `85adf08`, which includes PR #168), worktree `~/Leorna/1k5ntztyukc-raw-json-errors`, branch `feat/1k5ntztyukc-raw-json-errors`, accepted head **`8bd45c6a197b2642db449d1a5cde8134c660a246`** (ALL ACCEPTED 9 of 9: `<evidence>/ac-check-1.txt`; check HEAD first; if it differs, stop). Old base `4a3a8fdb41ea89d21a16944c8766b3694141d70a`. New main: GitHub main now (`85adf08…` when this was written; fetch over the gh HTTPS fallback written out in full; if it moved, use the new one and say so).
- Evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/` (approved plan `plan-approved.md`, ACs AC1–AC9). Write to `<evidence>/bring-main-1/` with a `SUMMARY.txt`. A proven recipe and scripts from the sibling story are in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/bring-main-2/scripts/` (adapt; take AC test names from this plan, require `--- PASS: <name>` in each log).
- What main brought since `4a3a8fd`: PRs #160–#186 and #168 (this story's sibling, dev-mode sign-in page: visitors now get `/login`; tests that relied on auto sign-in through `/dev/login` may need to sign in explicitly), Go 1.27.5 (installed at `~/.local/leorna-toolchain/go1.27.5`), migrations 000037–000038. **Known text conflict:** `git merge-tree` of `8bd45c6` and main conflicts in `internal/web/audit.go` (main's `83ec2e5`, admin times in the browser's time zone, 1k5ntztyuhc). **Justin asked for the merge, so resolve it keeping both sides' meaning** (this story's inline errors on the Change history form + main's time display), nothing else; record the resolution diff (`git show --remerge-diff`). If resolving needs a design choice between the two behaviours, stop and report it instead.

## Steps

1. **Go:** use `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local`, PATH first (if main now needs a newer Go, stop and report).
2. **Merge, never rebase:** `git merge --no-ff origin/main` on the branch; resolve `internal/web/audit.go` as above (and `delivery/stories.json` if it conflicts: main's file unchanged, this story's entry last, if it has one); normal `git commit`, no author override, no AI attribution lines. Any other code conflict: stop and report.
3. **Bring-in checks:** `leorna` SKILL.md step 7.2's bring-in checks (the long line starting "`git merge-tree --write-tree --name-only HEAD origin/main` exits 0"): prove the merge tree equals `git merge-tree --write-tree` of the parents, both-sides files reviewed, the story's own patch survived, migrations have no duplicate number, route-clash run `go test -count=1 ./internal/web/` with no DB URL, grep for stale "until/once … merges" wording and this card ID next to until/once/later, gitleaks on the both-sides files from the merged tree. When main tightened a check the story's fixtures need, apply main's same edit in a separate fix commit, test-first.
4. **Gates and ACs on the merged head:** the full gate set from `~/.claude/skills/leorna/references/gates.md`, one Postgres container `bm-ukc` (random password, db name ending `_test`, free port; removed after), `tofu` 1.12.6 on PATH, heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`. Then every AC test by anchored name. Logs into `<evidence>/bring-main-1/`.
5. Leave the worktree clean, on the new head, not pushed.

## Skills

`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules

Never print the server address, tenant ids, tokens or emails. Never push, merge to main, or touch other branches/worktrees. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under a memory cap. You cannot start other agents.

## Report

`{status: ready-for-review|stopped, head, merge_commit, fix_commits[], bring_in_checks{...}, gates{log, exit}, resolution{files, diff_log}, ac_tests{AC1..AC9: pass|fail}, found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
