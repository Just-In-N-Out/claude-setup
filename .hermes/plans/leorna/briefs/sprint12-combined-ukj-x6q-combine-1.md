# COMBINE brief (FIXER: bring main in + combine): small admin fixes + teardown leftovers on one branch

**Role:** FIXER (combine branches). **Model:** Opus 5.5, effort high. Fresh agent.

**Justin's words (2026-12-13):** "All the other user stories that have been built, we just have to double check. I want you to combine them all into one main branch so that we just do the fix once … Combine the other three user stories that we worked on into one branch. Run verifications for each and make sure you have separate agents working on them." Record: `~/.hermes/plans/leorna/sprint12-justin-make-a-pr.json` (`later`, last entry). Your part is building the combined branch only: **no push, no PR, no ClickUp**. Separate agents review and verify each story afterwards.

## What to combine

- Repo `~/Leorna/leorna-control-plane`. Local `main` = GitHub main = **`9851218`** (PR #187 merged 2026-12-13; it already holds PR #168 dev sign-in page and PR #187 raw JSON errors). Fetch over the gh HTTPS fallback written out in full; if GitHub main moved past `9851218`, use the new one and say so.
- Story A, **small admin fixes** (cards 1k5ntztyukj + 1k5ntztyukh + 1k5ntztyukp): branch `feat/1k5ntztyukj-admin-small-fixes`, accepted head **`f76b40d`** (ALL ACCEPTED 8 of 8: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukj/ac-check-1.txt`), plan `…/evidence/1k5ntztyukj/plan-approved.md` (AC1–AC8).
- Story B, **teardown leftovers** (card 1k5ntztyx6q): branch `feat/1k5ntztyx6q-teardown-iam-cleanup`, accepted head **`ea92347`** (READY FOR THE USER 9 of 10, AC10 live = Justin's delete: `…/evidence/1k5ntztyx6q/ac-check-1.txt`), plan `…/evidence/1k5ntztyx6q/plan-approved.md` (AC1–AC10).
- Both branched from old main `4a3a8fd`. Check both branch heads first; if either differs, stop. Leave both original branches and worktrees (`~/Leorna/1k5ntztyukj-admin-small-fixes`, `~/Leorna/1k5ntztyx6q-teardown-iam-cleanup`) untouched.
- **Known conflicts (merge-tree, checked 2026-12-13):** A vs main conflicts in `internal/web/handler.go` (vs #168, dev sign-in page) and `internal/web/workspace_view.go` (vs #187: add/add of one struct field each, `Notice` vs `SSO`). B vs main: clean. A vs B: clean. Resolve every conflict **keeping both sides' meaning**, nothing else; if resolving needs a design choice between two behaviours, stop and report it.

## Steps

1. **Go:** `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`, PATH first.
2. **New branch and worktree:** `git worktree add -b feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown ~/Leorna/sprint12-combined-ukj-x6q 9851218`. Add `CLAUDE.md` to `.git/info/exclude` if the repo has one; never commit it.
3. **Merge, never rebase, keeping every original commit:** `git merge --no-ff feat/1k5ntztyukj-admin-small-fixes` (resolve as above), then `git merge --no-ff feat/1k5ntztyx6q-teardown-iam-cleanup`. Normal `git commit`, no author override, no AI attribution lines. Record each resolution with `git show --remerge-diff`. Prove each merge per `leorna` SKILL.md (conflict-free: merge-tree tree == merge^{tree}; hand-resolved: `diff --name-only` against merge-tree's tree lists only the conflicted paths, 0 markers, each file is exactly both sides' edits).
4. **Bring-in checks** (`leorna` SKILL.md step 7.2's long line starting "`git merge-tree --write-tree --name-only HEAD origin/main` exits 0"): each story's own patch survived (`git diff 4a3a8fd <story head>` vs the story's part of `9851218..HEAD`), no duplicate migration number across main and both stories, route-clash `go test -count=1 ./internal/web/` with no DB URL, stale "until/once … merges" wording and these card IDs next to until/once/later, gitleaks on the both-sides files. When main tightened a check a story's fixtures need (for example #168: visitors now get `/login`, so tests that relied on auto sign-in may need to sign in explicitly), apply main's same edit in a separate fix commit, test-first, and name it.
5. **Gates and ACs on the combined head:** the full gate set from `~/.claude/skills/leorna/references/gates.md`, one Postgres container `cmb-ukjx6q` (random password, db ending `_test`, free port; removed after), `tofu` 1.12.6 on PATH, heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`. Then every agent-run AC test of **both** plans by exact anchored name (each log needs its own `--- PASS: <name>`; `[no tests to run]` exits 0 and counts as not run). Story B's AC10 is live: skip it.
6. Evidence: `/home/justin/.hermes/plans/leorna/evidence/sprint12-combined/combine-1/` with `SUMMARY.txt`, resolution logs, gate logs, AC logs (prefix `A-` / `B-`), scripts as `.txt`. A proven recipe to adapt: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukc/bring-main-1/` and `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/bring-main-2/scripts/`.
7. Leave the new worktree clean, on the combined head, not pushed.

## Skills

`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules

Never print the server address, tenant ids, tokens or emails. Never push, merge to main, or change the two original branches. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under a memory cap. Wait for long runs inside your turn with short foreground polls (under ~175 s per call). You cannot start other agents.

## Report

`{status: ready-for-review|stopped, branch, worktree, head, merges[{merge_commit, parents, conflicts[], proof}], fix_commits[], bring_in_checks{...}, gates{log, exit}, ac_tests{A:{AC1..AC8: pass|fail}, B:{AC1..AC9: pass|fail}}, found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
