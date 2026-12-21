# COMBINE brief (FIXER: combine three accepted/clean branches): context-switching batch 1 — leorna-client

**Role:** FIXER (combine branches). **Model/effort:** Opus 5.5, high. Fresh agent.

**Why:** Justin's batch method (`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/batch-combine.md`, "Already-built branches"): three stories built separately from one base are joined once, the full gates run once, then each story gets its own delta review, verifier and blind auditor on the combined head (other agents, not you). **These stories stack on stories 1–5: never merge or bring in `main`, never rebase** (Justin, 2026-12-18). Your part: build the combined branch and run the tests for the whole branch and for each story. **No push, no PR, no ClickUp, no live-server contact.**

## What to combine

Repo `~/Leorna/leorna-client`. Base = **`3f83b0c923cb247b65cecd2138328b96e1e843a7`** (story 5's accepted head; all three branched from it). Check each head first; if any differs, stop and report. Leave the three branches and their worktrees (`.claude/worktrees/<card>-…`) untouched.

| Merge order | Story (card) | Branch | Head |
|---|---|---|---|
| 1 | Codex's background helper threads are not treated as chats (1k5ntzu0jjv, bug) | `feat/1k5ntzu0jjv-codex-helper-threads` | `efe88fb5d3bfbf7a4b969d6a919d0302e9e2e7c9` |
| 2 | Engineers turn the terminal hook on and off in the Leorna app (1k5ntzu0jhu) | `feat/1k5ntzu0jhu-hook-switch-in-app` | `b575c0d8d3914ba15c64535e2809ac3aee386d75` |
| 3 | Leorna offers to continue in the other tool when Claude Code or Codex hits its usage limit (1k5ntzu0jhv) | `feat/1k5ntzu0jhv-usage-limit-nudge` | `f8a13be77a1c18145de04a8ab4f71064347587ae` |

Plans: `/home/justin/.hermes/plans/leorna/evidence/<id>/plan-approved.md` (each names its AC tests; read every Overlap / sibling section first). Follow-ups already known: each story's `evidence/<id>/follow-ups.md`.

- **Expected conflicts (review predictions):** jhv's review 2 trial (`evidence/1k5ntzu0jhv/review-2/gates/combined-trial.log`) found one text conflict, `cmd/leorna-client/frontend/dist/style.css` (jhu and jhv both append at the end: **keep both**); `switch.go`, `index.html`, `desktop/chats.go`, README, `navigation.js` and the harness table auto-merged there. jjv merges clean with both. Resolve any other conflict keeping both sides' meaning; stop on a design choice.
- **Cross-story checks (semantic; merge-tree won't show them). Do each and report it:**
  1. **jhv's offer terminal vs jhu's tip:** jhv's plan expected the hook question to show in the offer's terminal; jhu removed that question and prints a one-time tip instead. Run jhv's AC4 (`TestAC4AcceptingAnOfferRunsTheSameSwitchForThatChat`) and jhu's AC5 (`TestAC5SwitchNeverAsksAboutTheHookInATerminal`) on the combined head and report what the offer's terminal shows (tip at most once, never a question).
  2. **jjv's helper-thread filter vs jhv's limit watcher:** jhv reads Codex records for usage-limit lines; jjv stops treating helper threads as chats. Confirm a usage-limit line inside a helper thread makes no offer and the parent chat's still does (an existing test of either story, or a short probe in scratch, not committed); report which.
  3. **The window harness table and the Chats > Terminal page:** jhu and jhv both add window tests and page parts; run both stories' window ACs and `node --test scripts/*-ui.test.cjs` and check neither story's selectors now match the other's new markup.
  4. Report any test from one story that fails because of another story's change, with the exact failure; don't change story logic to make it pass. A compile fix, if needed, goes in its own commit with an overlay proof that it is needed.

## Steps

1. **Go:** `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, `GOTOOLCHAIN=local`, private `GOCACHE` in your scratch `~/.cache/cmb1/` (short; TMPDIR `~/.cache/cmb1/t`; never `go clean -cache` the shared cache).
2. **New branch and worktree:** `git -C ~/Leorna/leorna-client worktree add -b feat/1k5ntzu0jhu-ctxsw-batch1 ~/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1 3f83b0c923cb247b65cecd2138328b96e1e843a7`. Add `CLAUDE.md` to `.git/info/exclude` if missing; never commit it.
3. **Merge, never rebase, keeping every original commit,** in the order above: `git merge --no-ff <branch>`. Normal `git commit`, no author override, no AI attribution or Co-Authored-By lines. Record each hand resolution with `git show --remerge-diff --format='commit %H%nMerge: %p%nAuthor: %an%n%n%B'`. Prove each merge per `leorna` SKILL.md step 7.2 (conflict-free: `git merge-tree --write-tree <p1> <p2>` == `<merge>^{tree}`; hand-resolved: only the conflicted paths differ from merge-tree's tree, 0 markers, each file exactly both sides' edits — the generic `git merge-file --diff3` union proof).
4. **Bring-in checks:** each story's own patch survived (per file, `git diff -U0 3f83b0c <story head>` vs the same story's part in the combined head, index/`@@` lines stripped), every file changed on one side only equals that side's blob, no evil merge (files differing from both parents == the conflicted set), gitleaks over `3f83b0c..HEAD` plus `gitleaks dir` on the both-sides files, and these three card ids next to until/once/later in tracked text (stale wording).
5. **Gates once, on the combined head,** in your own clone detached at head (`~/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1` stays the branch; run heavy work in `git clone --shared` under your scratch): per `~/.claude/skills/leorna/references/gates.md` client section — `make lint` first, `make check` (CI form), the e2e race run over `./chatupload ./chatupload/toolhooks ./desktop` with `-race -timeout 1800s` (control plane built from unchanged `249e35df0cc9fa17e4ac785d1b9f403905632bdb` in your own clone, clean vcs stamp, `env -u GOWORK GOFLAGS= go build ./cmd/control-plane`; Postgres/ClickHouse/MongoDB of your own, `createdb` every e2e database; `LEORNA_TEST_CHROME_BIN` set; read every skip's reason), `make audit`, `go vet`, release tests, `node --test scripts/*-ui.test.cjs`, Windows vet (stub overlay; also with `desktop production` tags), darwin vet with cgo off, gofmt, no `.github` change, one author identity with no attribution lines. Story 2's `TestAC8HelperHandsOverToTheUpdatedProgram` is a known load flake: rerun alone before calling it failed.
6. **Then every agent-run AC test of all three plans by exact anchored name** (each log its own `--- PASS: <name>`, 0 skips; `[no tests to run]` counts as not run): jjv AC1–AC8, jhu AC1–AC8, jhv AC1–AC12. Windows-native ones (jhu AC8, jhv AC10, AC11, and any jjv names marked Windows) as Windows test programs through WSL interop in scratch places, with `python3 ~/.claude/skills/leorna/scripts/win-state.py snap`/`diff` before and after (must be SAME). Real-tool ACs (jhv AC12 with Codex 0.166; jjv's real-Codex ones with the plan's versions) only with `LEORNA_REAL_TOOLS=1` in scratch homes whose Codex `config.toml` sets `check_for_update_on_startup = false` and `[features] plugins = false`, `remote_plugin = false`, `plugin_discovery_prefetch = false`; never press Enter on an update or sandbox menu. Skip `(live)` ACs (jhu AC9, jhv AC13) and list them as not run.
7. Evidence: `/home/justin/.hermes/plans/leorna/evidence/ctxsw-batch1/combine-1/` with `SUMMARY.txt` (one `label EXIT=<rc>` line per step), resolution logs, merge proofs, gate logs, AC logs prefixed by card short id (`jjv-AC1-…`, `jhu-AC1-…`, `jhv-AC1-…`), screenshots the window ACs write (check none shows a URL, token, email or computer name), scripts as `.txt`. Leave the worktree clean on the combined head, not pushed.

## Load caps and safety

At most 2 ClickHouse/MongoDB pairs and 2 heavy suites at once (the desktop froze 2026-12-20). Heavy runs under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0` (put commands with `$` in a script file); a run in `unshare -c --pid --fork` needs `kill -9` to stop. Own containers/databases `cmb1-*` / `cmb1_*`, removed with `docker rm -fv` and dropped at the end. Stop every process you start; delete your scratch at the end (it may hold password files). No `set -x` in scripts that pass passwords. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); rerun under a cap. Wait for long runs with short foreground polls (under ~130 s per call).

## Skills

`leorna`, `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.claude/skills/leorna/references/gates.md` first.

## Rules

Never print a server address, tenant id, token or email. Never contact the live server, any cloud, Christian's or Yan's servers. Never touch Justin's real `~/.claude`, `~/.codex` (count only with `grep -c -F`), sign-in, PATH, Run key, Startup folder, Notifications settings or Credential Manager; real `claude`/`codex` only in scratch homes (never even `--version` with the real HOME). Never push, merge into `main`, bring in `main`, rebase, or change the three story branches. Never run a repo-wide `git worktree prune`. No `.github/`. You cannot start other agents.

## Report

`{status: ready-for-review|stopped, branch, worktree, head, merges[{story, merge_commit, parents, conflicts[], proof}], fix_commits[], bring_in_checks{...}, cross_story_checks{offer_terminal_tip, helper_thread_limit, window_selectors}, gates[{name, exit, log}], ac_tests{jjv:{…}, jhu:{…}, jhv:{…}}, not_run[], found_else[], skill_lessons[]}`.

**Skill lessons:** don't edit any skill or memory file: list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section; `enforce` is `none` or a one-line proposal for a check that would have caught a broken rule. Empty is normal. End with the line `MAIN SESSION: check and save these skill_lessons now.`
