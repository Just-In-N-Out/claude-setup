# COMBINE brief (FIXER: combine seven built stories onto main): Sprint 12 batch 4 (installer)

**Role:** FIXER (combine branches). **Model:** Opus 5.5, effort high. Fresh agent.

**Justin's words (2026-12-13/14):** "You start building those, you start planning for each, you build it, you put it on separate branches, then you combine together and then you run the exact same steps." Record: `~/.hermes/plans/leorna/batch4/justin.json`. Your part is building the combined branch and running the tests for each story and for the whole branch: **no push, no PR, no ClickUp, no server contact**. Separate agents then review, verify and audit each story.

## What to combine

- Repo `~/Leorna/leorna-control-plane`. GitHub main = **`8a7702b3605465be436f979af590b15cac25c8d9`** (PR #192 merge); local `main` in the main checkout is already there. Fetch over the gh HTTPS fallback written out in full (`git -c credential.helper= -c 'credential.helper=!gh auth git-credential' fetch https://github.com/LeornaAI/leorna-control-plane.git main`); if GitHub main moved past `8a7702b`, stop and report the new SHA and what changed (the main session decides).
- All seven branched from `8a7702b`. Check every head first; if any differs, stop. Leave the seven branches and their worktrees (`~/Leorna/<branch suffix>`) untouched.

| Merge order | Story (card) | Branch | Head |
|---|---|---|---|
| 1 | "Coming soon" labels (1k5ntztyumu) | `feat/1k5ntztyumu-coming-soon-overlap` | `faa19252056b9dbc86bc16ce4892646dc775b03b` |
| 2 | Installed page words (1k5ntztyumn) | `feat/1k5ntztyumn-installed-page-phase-words` | `d832bd0f9d5e6511aadd98f34ffe05092090eeab` |
| 3 | Scaleway project picker (1k5ntztyumy) | `feat/1k5ntztyumy-scaleway-project-glance` | `33e821e648ce7f78415aeb5454549aba4781a821` |
| 4 | Second installer window (1k5ntztyunx) | `feat/1k5ntztyunx-second-installer-window` | `83acadbb9141c835bddcad6fdab5f59f1b819b8e` |
| 5 | Rerun after interrupted install (1k5ntztyumj) | `feat/1k5ntztyumj-rerun-after-interrupted` | `6b93e9f863c931f9f4ae8866f1d5fb6d67c461f5` |
| 6 | Progress page stop / Try again (1k5ntztyumg) | `feat/1k5ntztyumg-progress-stop-retry` | `e393b01d62e4f42e82e30b1caa549ba32b59f4de` |
| 7 | README install page (1k5ntztyumc) | `feat/1k5ntztyumc-readme-install-one-step` | `37f768fd9b7993a8d91430728e91acefb2c12ec0` |

Each plan: `/home/justin/.hermes/plans/leorna/evidence/<id>/plan-approved.md` (names its AC tests and has an Overlap section: read all seven Overlap sections before merging). Each builder's evidence and hand-over: `…/evidence/<id>/builder/`.

- **Shared files (expect conflicts):** `internal/launcher/ui_installer.go` (all but umc), `internal/launcher/server.go` (unx, umy, umj, umg), `internal/launcher/selector.go` (unx, umy), `cmd/launcher/main.go` (umy, umj, umg), `cmd/launcher/README.md` (umg, umc), `internal/installer/README.md` (umn, umj), the picker's script in `ui_installer.go` (unx, umy, umj). Resolve every conflict **keeping both sides' meaning**, nothing else.
- **Cross-story rules from the plans (semantic; merge-tree won't show them). Do each and report it:**
  1. **umg's attempt marker vs umj's project check:** after both are merged, umg's attempt-marker publish in `cmd/launcher/main.go` must sit **below** umj's `projectCheck.Run(…)` block and directly above the navigate to `/install`. umg's `TestInstallerWiresTryAgainAndTheDeploymentLogPath` fails otherwise. umj publishes recoverable project-check errors to the same event log; with the marker misplaced, the progress page would read "stopped" on a running install.
  2. **Log path:** pass umg's full path `deployLogShown` to umj's project check too, so both pages name the deployment log the same way (umg plan, Overlap). If that needs more than passing the value, stop and report.
  3. **umj's picker click-handler line** sits right after `if (started) { return; }` (umj plan, Overlap); keep unx's and umy's script changes around it.
  4. **umc docs vs siblings:** umc's `docs/install.md` "If a step fails" describes the old behaviour; umg's plan holds the replacement text: apply it. If any docs test says "the installer's … page no longer says …", a sibling renamed a word: change `docs/install.md`, the launcher README's "The installer's pages" list and `installDocsWordList` together in one commit. Reread step 4 ("Done ✓"), "Come back to it later" and "If a step fails" against the combined behaviour (umg retry, umj rerun, umn installed page) and report each.
  5. Report any test from one story that fails because of another story's change, with the exact failure; don't change story logic to make it pass (rules 1–4 are the planned exceptions).
- If resolving needs a design choice between two behaviours, or a story's own test fails on the combined head for a reason the combine did not cause, stop and report it (the main session sends it to a fixer).

## Steps

1. **Go:** `~/.local/leorna-toolchain/go1.27.5`, `GOTOOLCHAIN=local`, PATH first; private `GOCACHE` in your scratch (`~/.cache/b4-cmb/`).
2. **New branch and worktree:** `git worktree add -b feat/1k5ntztyunx-sprint12-batch4-installer ~/Leorna/sprint12-batch4 8a7702b3605465be436f979af590b15cac25c8d9`. Add `CLAUDE.md` to `.git/info/exclude` if the repo has one; never commit it.
3. **Merge, never rebase, keeping every original commit,** in the order above: `git merge --no-ff <branch>` each. Normal `git commit`, no author override, no AI attribution lines. Record each hand resolution with `git show --remerge-diff`. Prove each merge per `leorna` SKILL.md (conflict-free: merge-tree tree == merge^{tree}; hand-resolved: only the conflicted paths differ from merge-tree's tree, 0 markers, each file is exactly both sides' edits; use the generic union proof there).
4. **Bring-in checks** (`leorna` SKILL.md step 7.2's long line starting "`git merge-tree --write-tree --name-only HEAD origin/main` exits 0"): each story's own patch survived (`git diff 8a7702b <story head>` vs that story's part of the combined branch), no duplicate migration number, route-clash `go test -count=1 ./internal/web/` with no DB URL, stale "until/once … merges" wording and these card ids next to until/once/later, gitleaks on the both-sides files. Run `make contracts-check` in a detached copy, never in the worktree.
5. **Tests for all, then for each** on the combined head: the full gate set from `~/.claude/skills/leorna/references/gates.md` (the first full `make check` for all seven stories), plus CI's extra steps it lists (Python unittests, `scripts/test-module-add.sh`, Windows `go vet` of the launcher). Use one Postgres container `cmb-b4` (random password, db ending `_test`, a host port outside 50000-54275, `-e PGCTLTIMEOUT=600`; read the port with `docker port` each run; removed after with `docker rm -f -v`), an owned, checked `tofu` 1.12.6 on PATH (stop unless `command -v tofu` resolves to it), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`, all wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock`, in a single-branch scratch clone detached at head. Use `-timeout 45m` for `./internal/web`, `-timeout 3600s` for the `-json` DB stream, and Chrome's `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`. Known load flakes (gates.md): `TestLibraryLiveFilterKeepsTicksInChromeWithPostgres`, `TestTimeDisplayChoiceIsUsedOnAdminPagesInChrome` (TempDir cleanup / Chrome start timeout) and the pre-existing broken `TestIntegrationsBrowserJourneyWithPostgres` (pre-existing; `evidence/sprint12-batch3/follow-ups.md`): rerun a flake alone and attribute it with a base run; don't fix them. Installer-specific load notes (gates.md): unx's `TestSecondWindowAC2…InsteadOfHanging` is load-sensitive (rerun alone 6-12 times from a prebuilt `go test -c` binary before calling it failed); run Chrome tests with `LEORNA_TEST_CHROME_BIN` set. Also run by name umu's AC2 (it counts exactly one `POST /install/start` on a fresh server), umj's `TestProjectCheckDropsAPressLeftByAClosedRun`, umg's `TestInstallerWiresTryAgainAndTheDeploymentLogPath`, and umc's two `install_docs_test.go` files plus `internal/web` `TestConnectPageNamesOnlyStepsThatExist`. Then every agent-run AC test of **all seven** plans by exact anchored name (each log needs its own `--- PASS: <name>`; `[no tests to run]` exits 0 and counts as not run; Postgres and Chrome tests must PASS, not SKIP). Skip `(live)` ACs and walk-only ACs; list them as not run with why.
6. Evidence: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/combine-1/` with `SUMMARY.txt`, resolution logs, gate logs, AC logs prefixed by card short id (`umu-AC1-…`), scripts as `.txt`. Proven recipe to adapt: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/combine-1/`.
7. Leave the new worktree clean, on the combined head, not pushed. Do not edit `delivery/stories.json`.

## Skills

`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Rules

Never print the server address, tenant ids, tokens or emails. Never contact a server or real cloud, never run a real install, never touch Justin's installer window or its Chrome profile. Never push, merge to main, or change the seven original branches. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; rerun under a memory cap. Wait for long runs inside your turn with short foreground polls (under ~130 s per call; wrap slow commands such as `gh` in `timeout`). If you are resumed after a restart: hash every tracked file against HEAD, `go clean -cache` your private cache, re-read the container port. You cannot start other agents.

## Report

`{status: ready-for-review|stopped, branch, worktree, head, merges[{story, merge_commit, parents, conflicts[], proof}], fix_commits[], bring_in_checks{...}, cross_story_checks{attempt_marker_order, log_path, picker_click_handler, umc_docs}, gates{log, exit}, ac_tests{umu:{…}, umn:{…}, umy:{…}, unx:{…}, umj:{…}, umg:{…}, umc:{…}}, not_run[], found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check that would have caught a broken rule. An empty list is the normal answer. End with the line `MAIN SESSION: check and save these skill_lessons now.`
