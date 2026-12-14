# COMBINE brief (FIXER: combine six built stories onto main): Sprint 12 batch 3

**Role:** FIXER (combine branches). **Model:** Opus 5.5, effort high. Fresh agent.

**Justin's words (2026-12-13/14):** "You start building those, you start planning for each, you build it, you put it on separate branches, then you combine together and then you run the exact same steps." Record: `~/.hermes/plans/leorna/batch3/justin.json`. Your part is building the combined branch and running the tests for each story and for the whole branch: **no push, no PR, no ClickUp, no server contact**. Separate agents then review, verify and audit each story.

## What to combine

- Repo `~/Leorna/leorna-control-plane`. GitHub main = **`4bf878b832b80bb08b159f1ee003ae353f99ce84`** (PR #191 merge; `ce71984..4bf878b` changes only `delivery/stories.json`, checked by the first combine run). Fast-forward local `main` in the main checkout to it (`git merge --ff-only`; stop if it isn't a fast-forward). Fetch over the gh HTTPS fallback written out in full (`git -c credential.helper= -c 'credential.helper=!gh auth git-credential' fetch https://github.com/LeornaAI/leorna-control-plane.git main`); if GitHub main moved past `4bf878b`, stop and report the new SHA and what changed (the main session decides).
- All six branched from `ce71984` (an ancestor of `4bf878b`). Check every head first; if any differs, stop. Leave the six branches and their worktrees (`~/Leorna/<branch suffix>`) untouched.

| Merge order | Story (card) | Branch | Head |
|---|---|---|---|
| 1 | Continue setup findable (1k5ntztyn18) | `feat/1k5ntztyn18-continue-setup-findable` | `2bd703985a6ad8294b635d541c930642cf04c79b` |
| 2 | Admin home pages grouped (1k5ntztyunh) | `feat/1k5ntztyunh-admin-home-grouped` | `301fd896493f2f2a942a45685275ac33e99d3bc5` |
| 3 | Database paths compare (1k5ntztyn19) | `feat/1k5ntztyn19-database-paths-compare` | `ee3d250313e72e0820a68727f83c135ba7ae2fdd` |
| 4 | Client versions one-click (1k5ntztyun5) | `feat/1k5ntztyun5-client-version-approve` | `268575fc99db6a3b38e07548aaba31977a2a551a` |
| 5 | Updates feed token (1k5ntztyukt) | `feat/1k5ntztyukt-updates-feed-token` | `d0ffedf2344ca3d88f883e02796151396b46d0da` |
| 6 | Change history (1k5ntztyn1a) | `feat/1k5ntztyn1a-change-history-filter` | `58ff6643ab0c5ce6e2d2c5c46c8bb43e1078cfac` |

Each plan: `/home/justin/.hermes/plans/leorna/evidence/<id>/plan-approved.md` (names its AC tests). Each builder's evidence: `…/evidence/<id>/builder/`.

- **Known (merge-tree, 2026-12-14):** each branch alone merges cleanly into `4bf878b`. Shared files: `internal/web/handler.go` (n18, unh, un5: n18 adds the setup box to `adminTemplate`, unh adds the Pages box after the update box and deletes the dotted link row, un5 wires the client release list), `internal/web/README.md` (all six), `README.md` (n19, n1a), `.env.example` and `internal/update/README.md` (un5, ukt). Resolve every conflict **keeping both sides' meaning**, nothing else.
- **Cross-story checks you must run and report** (semantic, merge-tree won't show them):
  1. unh's `TestEveryConsolePageIsReachableFromAdminHome` reads the route list from `*.go`: if a sibling (un5 especially) adds a GET console page, the combined test may fail. unh's `TestAdminHomePutsPagesAfterTheNextStep` and n18's `TestAdminHomeSetupBoxLeavesRestOfHomeInPlace` both pin the home's order: check both pass together.
  2. n1a added `ListAuditIndex` to the `audit.Repository` interface (or a sibling interface): `go vet ./...` and `go build ./...` on the combined head prove every fake still implements it.
  3. un5 (Client versions) and ukt (Updates) both read `LEORNA_UPDATE_FEED_TOKEN`: report how each page words a missing/refused token and whether they name the setting the same way. Report only; a wording difference is a reviewer finding, not yours to fix.
- If resolving needs a design choice between two behaviours, or a story's own test fails on the combined head for a reason the combine did not cause, stop and report it (the main session sends it to a fixer). If a sibling's addition makes another story's test fail (case 1 above), report it with the exact failure; don't change either story's code.

## Steps

1. **Go:** `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`, PATH first; private `GOCACHE` in your scratch (`~/.cache/b3-cmb/`).
2. **New branch and worktree:** `git worktree add -b feat/1k5ntztyunh-sprint12-batch3-admin-console ~/Leorna/sprint12-batch3 4bf878b832b80bb08b159f1ee003ae353f99ce84`. Add `CLAUDE.md` to `.git/info/exclude` if the repo has one; never commit it.
3. **Merge, never rebase, keeping every original commit,** in the order above: `git merge --no-ff <branch>` each. Normal `git commit`, no author override, no AI attribution lines. Record each hand resolution with `git show --remerge-diff`. Prove each merge per `leorna` SKILL.md (conflict-free: merge-tree tree == merge^{tree}; hand-resolved: only the conflicted paths differ from merge-tree's tree, 0 markers, each file is exactly both sides' edits; use the generic union proof there).
4. **Bring-in checks** (`leorna` SKILL.md step 7.2's long line starting "`git merge-tree --write-tree --name-only HEAD origin/main` exits 0"): each story's own patch survived (`git diff ce71984 <story head>` vs that story's part of the combined branch), no duplicate migration number, route-clash `go test -count=1 ./internal/web/` with no DB URL, stale "until/once … merges" wording and these card ids next to until/once/later, gitleaks on the both-sides files. Run `make contracts-check` in a detached copy, never in the worktree.
5. **Tests for all, then for each** on the combined head: the full gate set from `~/.claude/skills/leorna/references/gates.md` (the first full `make check` for all six stories), plus CI's extra steps it lists (Python unittests, `scripts/test-module-add.sh`, Windows `go vet` of the launcher). Use one Postgres container `cmb-b3` (random password, db ending `_test`, a host port outside 50000-54275, `-e PGCTLTIMEOUT=600`; read the port with `docker port` each run; removed after with `docker rm -f -v`), an owned, checked `tofu` 1.12.6 on PATH (stop unless `command -v tofu` resolves to it), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, all wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`, in a single-branch scratch clone detached at head. Use `-timeout 45m` for `./internal/web`, `-timeout 3600s` for the `-json` DB stream, and Chrome's `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`. Known load flakes (gates.md): `TestLibraryLiveFilterKeepsTicksInChromeWithPostgres`, `TestTimeDisplayChoiceIsUsedOnAdminPagesInChrome` (TempDir cleanup / Chrome start timeout) and the pre-existing broken `TestIntegrationsBrowserJourneyWithPostgres` (fails on `ce71984` too; `evidence/sprint12-batch3/follow-ups.md`): rerun a flake alone and attribute it with a base run; don't fix them. Then every agent-run AC test of **all six** plans by exact anchored name (each log needs its own `--- PASS: <name>`; `[no tests to run]` exits 0 and counts as not run; Postgres and Chrome tests must PASS, not SKIP). Skip `(live)` ACs and walk-only ACs; list them as not run with why.
6. Evidence: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/combine-1/` with `SUMMARY.txt`, resolution logs, gate logs, AC logs prefixed by card short id (`n18-AC1-…`), scripts as `.txt`. Proven recipe to adapt: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch2/combine-1/`.
7. Leave the new worktree clean, on the combined head, not pushed. Do not edit `delivery/stories.json`.

## Skills

`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules

Never print the server address, tenant ids, tokens or emails. Never push, merge to main, or change the six original branches. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under a memory cap. Wait for long runs inside your turn with short foreground polls (under ~130 s per call; wrap slow commands such as `gh` in `timeout`). If you are resumed after a restart: hash every tracked file against HEAD, `go clean -cache` your private cache, re-read the container port. You cannot start other agents.

## Report

`{status: ready-for-review|stopped, branch, worktree, head, merges[{story, merge_commit, parents, conflicts[], proof}], fix_commits[], bring_in_checks{...}, cross_story_checks{reachable_pages, home_order, audit_fakes, token_wording}, gates{log, exit}, ac_tests{n18:{…}, unh:{…}, n19:{…}, un5:{…}, ukt:{…}, n1a:{…}}, not_run[], found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
