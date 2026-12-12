# BRING-MAIN FIXER brief (round 2): Dev Admin sign-in page (ClickUp 1k5ntztyukn)

**Role:** FIXER (bring main in). **Model:** Opus 5.5, effort high. Fresh agent.

**Justin's words (2026-12-12):** "Main for both branches probably got moved, so update main, start the server, start the client on this, and then run the first PR that we created. Run the test again…". Record: `~/.hermes/plans/leorna/sprint12-justin-make-a-pr.json` (`later`). Your part is the bring-in only: **no push, no PR edit, no ClickUp**.

- Repo `~/Leorna/leorna-control-plane` (local main already fast-forwarded to `d54d2a935b32b0aec8fed90994288ffbc3fa9591`), worktree `~/Leorna/1k5ntztyukn-dev-admin-signin`, branch `feat/1k5ntztyukn-dev-admin-signin` (PR #168, open, not merged), head **`8034e8813817d1e2e3de62b782afc83fb1eec0c5`** (ALL ACCEPTED on it: `<evidence>/ac-check-2.txt`; check HEAD first; if it differs, stop). Previous base `804389d0cfb9d98675774acda67d02b8cf58cebb`. New main `d54d2a935b32b0aec8fed90994288ffbc3fa9591` (fetch over the gh HTTPS fallback written out in full; if GitHub main moved again, use the new one and say so).
- Evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/` (approved plan `plan-approved.md`, ACs AC1–AC5). Write to `<evidence>/bring-main-2/` with a `SUMMARY.txt`. Round 1's recipe and scripts are in `<evidence>/bring-main-1/scripts/` (reuse them, fixing the AC5 name lookup: take the AC test names from the plan and require `--- PASS: <name>` in each log).
- What main brought: PRs #169–#186 (75 files, +3116/−276), incl. migration `000038_library_variant_revisions`; `git merge-tree` of `8034e88` and `d54d2a9` exited 0 (main main's Go line is still 1.27.5, installed at `~/.local/leorna-toolchain/go1.27.5`). `delivery/stories.json` changed on both sides: prove the union (main's entries unchanged by value, this story's `1k5ntztyukn` entry kept, last). Verify everything yourself.

## Steps

1. **Go:** use `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local`, PATH first (if main now needs a newer Go, stop and report).
2. **Merge, never rebase:** `git merge --no-ff origin/main` on the branch (normal `git commit`, no author override, no AI attribution lines). On a real code conflict: stop and report, don't resolve.
3. **Bring-in checks:** `leorna` SKILL.md step 7.2's bring-in checks (the long line starting "`git merge-tree --write-tree --name-only HEAD origin/main` exits 0"): prove the merge tree equals `git merge-tree --write-tree` of the parents, both-sides files reviewed, the story's own patch survived, migrations have no duplicate number, route-clash run `go test -count=1 ./internal/web/` with no DB URL, grep for stale "until/once … merges" wording and this card ID next to until/once/later, gitleaks on the both-sides files from the merged tree. When main tightened a check the story's fixtures need, apply main's same edit in a separate fix commit, test-first.
4. **Gates and ACs on the merged head:** the full gate set from `~/.claude/skills/leorna/references/gates.md`, one Postgres container `bm2-ukn` (random password, db name ending `_test`, free port; removed after), `tofu` 1.12.6 on PATH, heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`. Then every AC test by anchored name. Logs into `<evidence>/bring-main-1/`.
5. Leave the worktree clean, on the new head, not pushed.

## Skills

`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules

Never print the server address, tenant ids, tokens or emails. Never push, merge to main, or touch other branches/worktrees. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under a memory cap. You cannot start other agents.

## Report

`{status: ready-for-review|stopped, head, merge_commit, fix_commits[], bring_in_checks{...}, gates{log, exit}, ac_tests{AC1..AC5: pass|fail}, found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
