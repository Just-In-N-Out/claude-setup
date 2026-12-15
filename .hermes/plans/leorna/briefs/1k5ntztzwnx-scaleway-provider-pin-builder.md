# BUILDER brief: pin the Scaleway OpenTofu provider (ClickUp 1k5ntztzwnx), Mini pipeline

**Role:** BUILDER. **Model:** Opus 5.5, effort xhigh. Fresh.
**Approved plan (Justin "go" 2026-12-15, with the plan's ⭐ defaults: exact pin `= 2.94.1`; new fields later on their own card):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztzwnx/plan-approved.md`. Build exactly that. ACs AC1, AC2 are yours; AC3 (live: the PR's GitHub checks) is the finisher's.
Planner evidence (probe scripts, the ready test file `planner/prototype/iac_provider_pin_test.go`, tofu notes): `/home/justin/.hermes/plans/leorna/evidence/1k5ntztzwnx/planner/`.

## Where
- Repo `~/Leorna/leorna-control-plane`. `git fetch origin`; fast-forward the main checkout's local `main` to `origin/main` only if that checkout is clean and on main (never commit there, never touch its other files). Then `git worktree add ~/Leorna/1k5ntztzwnx-provider-pin -b fix/1k5ntztzwnx-scaleway-provider-pin origin/main` and work only there. Add CLAUDE.md to `.git/info/exclude` if present.
- Base = `origin/main` at start (expect `9ba99f3…`; record the full SHA).

## How
Test first: the AC2 test fails on base, then the pin makes AC1 and AC2 pass. `tofu` 1.12.6 must be on PATH (`/home/justin/.cache/1k5p/bin/tofu`, verify sha256 against the plan) or AC1 skips silently: prove `--- PASS`, never `--- SKIP`. The tofu test takes 92–108 s on this desktop: run base and head in separate calls or in the background. A "Failed to resolve provider packages"/"Client.Timeout" is the network: retry, don't patch.
Mutation-test the new guard per `mutation-testing-discipline` (cap: `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 …`), writing each mutant's from/to in its log.
Run the gates from `~/.claude/skills/leorna/references/gates.md` that this change touches (at least `make check` without `LEORNA_TEST_CHROME_BIN`, as CI; lint; `go test ./internal/cloud/...`), under the shared gate lock if the gates doc names one.
Commits: small, conventional (`fix(scaleway): …`, `test(scaleway): …`, `docs(scaleway): …`), plain `git commit -m`; no author overrides, no Co-Authored-By or AI lines, never stage CLAUDE.md, never change `.github/`, never edit `delivery/stories.json` (the finisher does). Don't push.
Evidence in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztzwnx/build/`: per AC the test command, a terminal capture of the run (base fails, head passes) as the AC's picture (a PNG rendering of the terminal capture, no banners), the mutation log, the gate logs.

## Skills
`leorna` (builder role), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`. Read first: `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

Never print tokens, addresses or ids. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`; if so rerun under the cap. Foreground commands under ~170 s. You cannot start other agents.

## Report
`{status: "ready-for-review", worktree, branch, base_sha, head_sha, commits[], ac_evidence[{ac, test, base_result, head_result, log, picture}], mutation{killed, total, log}, gates{}, skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
