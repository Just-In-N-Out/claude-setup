# COMBINE brief (FIXER: combine five built stories onto new main): Sprint 12 batch 2

**Role:** FIXER (combine branches). **Model:** Opus 5.5, effort high. Fresh agent.

**Justin's words (2026-12-13):** "go build them the 5 new stories but wait for the two pr to merge after they merge you will combine those 5 new stories into one and run tests for each and all". Record: `~/.hermes/plans/leorna/batch2/justin.json`. PR #188 merged at 2026-12-13T20:28:05Z, so the wait is over. Your part is building the combined branch and running the tests for each story and for the whole branch: **no push, no PR, no ClickUp, no server contact**. Separate agents then review, verify and audit each story.

## What to combine

- Repo `~/Leorna/leorna-control-plane`. Local `main` = GitHub main = **`40cc7be970bd3dc5cec21b57c22be6201f573f47`** (PR #188 merge). Fetch over the gh HTTPS fallback written out in full; if GitHub main moved past `40cc7be`, use the new one and say so.
- All five branched from `8d014ca4c010f9cacb804ffa130bc95afc647cb5`, an ancestor of `40cc7be`. Check every head first; if any differs, stop. Leave the five branches and their worktrees (`~/Leorna/<branch suffix>`) untouched.

| Merge order | Story (card) | Branch | Head | Plan |
|---|---|---|---|---|
| 1 | SSO errors and wording (1k5ntztyun2) | `feat/1k5ntztyun2-sso-errors-wording` | `3a9e2ec84a48ef0128fb85e6f830f33fea78e2c4` | `…/evidence/1k5ntztyun2/plan-approved.md` |
| 2 | Workspace rename conflict (1k5ntztyuny) | `feat/1k5ntztyuny-workspace-rename-conflict` | `f3b53c6763ff84795126d9f3e51236fe5ea5b7f3` | `…/evidence/1k5ntztyuny/plan-approved.md` |
| 3 | Setup pack names (1k5ntztyunw) | `feat/1k5ntztyunw-setup-pack-names` | `7538944` | `…/evidence/1k5ntztyunw/plan-approved.md` |
| 4 | Cloud providers connected (1k5ntztyukv) | `feat/1k5ntztyukv-cloud-scaleway-connected` | `62beb562af96ff91ab674f721aa55f6d8d351c1f` | `…/evidence/1k5ntztyukv/plan-approved.md` |
| 5 | Admin plain words (1k5ntztyuna) | `feat/1k5ntztyuna-admin-plain-words` | `562d9d9a6aab88acf1aef77053d65c01d8a3d8e2` | `…/evidence/1k5ntztyuna/plan-approved.md` |

(`…` = `/home/justin/.hermes/plans/leorna`.) Each builder's report and AC list are in `…/evidence/<id>/builder/`; each plan names its AC tests.
- **Known (merge-tree, 2026-12-13):** each branch alone merges cleanly into `40cc7be`. Pairwise conflicts are not checked: several touch `internal/web/handler.go`, `internal/web/README.md`, `README.md` and `internal/web/workspace_view.go`. Resolve every conflict **keeping both sides' meaning**, nothing else; if resolving needs a design choice between two behaviours, or a story's own test fails for a reason the combine did not cause, stop and report it (the main session sends it to a fixer).

## Steps

1. **Go:** `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`, PATH first.
2. **New branch and worktree:** `git worktree add -b feat/1k5ntztyuna-sprint12-batch2-admin-polish ~/Leorna/sprint12-batch2 40cc7be970bd3dc5cec21b57c22be6201f573f47`. Add `CLAUDE.md` to `.git/info/exclude` if the repo has one; never commit it.
3. **Merge, never rebase, keeping every original commit,** in the order above: `git merge --no-ff <branch>` each. Normal `git commit`, no author override, no AI attribution lines. Record each hand resolution with `git show --remerge-diff`. Prove each merge per `leorna` SKILL.md (conflict-free: merge-tree tree == merge^{tree}; hand-resolved: only the conflicted paths differ from merge-tree's tree, 0 markers, each file is exactly both sides' edits; use the generic union proof there).
4. **Bring-in checks** (`leorna` SKILL.md step 7.2's long line starting "`git merge-tree --write-tree --name-only HEAD origin/main` exits 0"): each story's own patch survived (`git diff 8d014ca <story head>` vs that story's part of the combined branch), no duplicate migration number, route-clash `go test -count=1 ./internal/web/` with no DB URL, stale "until/once … merges" wording and these card ids next to until/once/later, gitleaks on the both-sides files. When main (#188) tightened something a story's fixtures need, apply main's same edit in a separate fix commit, test-first, and name it.
5. **Tests for all, then for each** on the combined head: the full gate set from `~/.claude/skills/leorna/references/gates.md` (this is the first full `make check` for all five stories), plus CI's extra steps it lists (Python unittests, `scripts/test-module-add.sh`, Windows `go vet` of the launcher). Use one Postgres container `cmb-b2` (random password, db ending `_test`, free port; removed after), an owned, checked `tofu` 1.12.6 on PATH (stop unless `command -v tofu` resolves to it), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, all wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`, in a single-branch scratch clone detached at head. Then every agent-run AC test of **all five** plans by exact anchored name (each log needs its own `--- PASS: <name>`; `[no tests to run]` exits 0 and counts as not run). Skip `(live)` ACs and walk-only ACs; list them as not run with why.
6. Evidence: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch2/combine-1/` with `SUMMARY.txt`, resolution logs, gate logs, AC logs prefixed by card id (`un2-AC1-…`), scripts as `.txt`. A proven recipe to adapt: `/home/justin/.hermes/plans/leorna/evidence/sprint12-combined/combine-1/`.
7. Leave the new worktree clean, on the combined head, not pushed. Do not edit `delivery/stories.json`.

## Skills

`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules

Never print the server address, tenant ids, tokens or emails. Never push, merge to main, or change the five original branches. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under a memory cap. Wait for long runs inside your turn with short foreground polls (under ~130 s per call; wrap slow commands such as `gh` in `timeout`). You cannot start other agents.

## Report

`{status: ready-for-review|stopped, branch, worktree, head, merges[{story, merge_commit, parents, conflicts[], proof}], fix_commits[], bring_in_checks{...}, gates{log, exit}, ac_tests{un2:{…}, uny:{…}, unw:{…}, ukv:{…}, una:{…}}, not_run[], found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
