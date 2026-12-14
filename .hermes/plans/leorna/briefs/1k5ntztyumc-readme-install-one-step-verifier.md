# VERIFIER brief (batch-4 combined branch): New admins can find how to install Leorna from the README in one step (ClickUp 1k5ntztyumc)

**Role:** VERIFIER for Leorna job "1k5ntztyumc-readme-install-one-step". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh and **read-only** towards the worktree: change no file there, commit nothing, push nothing, write nothing to ClickUp. You write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumc/verifier/`.

- Worktree `~/Leorna/sprint12-batch4`, branch `feat/1k5ntztyunx-sprint12-batch4-installer`, **head `8064abe822a0a6771092c7a0eb53076d5dd26a12`**, base `8a7702b3605465be436f979af590b15cac25c8d9` (GitHub main `8a7702b`, PR #192 merged). Check HEAD first; if it differs, stop.
- **Why (Justin, 2026-12-14):** "just merge the PR directly after the green CI goes and then start batch 4": seven installer stories built one agent each, combined into one branch, then checked per story by separate agents (`/home/justin/.hermes/plans/leorna/batch4/justin.json`, method `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/batch-combine.md`). The combined branch = main + seven stories merged conflict-free (`/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/combine-1/SUMMARY.txt`) + combine fixes `eec59ea`, `0f6d8f6`, `3e19b00` + review fixes `e0edcd0`, `c3073c4`, `c25ff26`, `75cd352`, `0583626`, `8064abe` (`/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/fix-1/SUMMARY.txt`). This story's round-2 review is clean (MOVE ON at this head: `review-2/`). Go: `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local` and a private `GOCACHE` in your scratch; never set `GOFLAGS=-mod=mod` (workspace mode). **You verify this one story only**; six other verifiers take the others.
- Approved plan (read it whole): `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumc/plan-approved.md`; Justin's "go" with every recommended answer: `justin-go.json` beside it. Follow-ups so far: `follow-ups.md`.
- You never saw the build. You may read earlier roles' evidence to compare (`builder/`, `review-1/`, `review-2/`), but every receipt you cite must be your own run, in your own folder.
- Story note: The builder's AC2/AC5 pictures predate the combine and fix-1: take yours on this head (render the docs page as the builder did).

## Skills (say so in your first steps)

`leorna`, `engineering-best-practices`, `mutation-testing-discipline`, `adversarial-verification-loop`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` whole (run recipe, base runs, screenshots, `ac.json` format, self-check) and the format header of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/ac-check.sh`. Installer testing notes: `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` ("Installer pages can be proven inside `go test`" and the lines after it).

## Local checks

1. Gates on the head: `make check` with Postgres really running (your own disposable container `v-b4-umc`, random password, a database name ending in `_test`, host port outside 50000-54275, `-e PGCTLTIMEOUT=600`; remove after with `docker rm -f -v`; `tofu` 1.12.6 on PATH or `TestGoldenHCLPassesTofuValidate` skips silently), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0 -p CPUQuota=800%`, in a single-branch scratch clone detached at head, wrapped in `flock ~/.cache/leorna-s12-pr-gates.lock` (six other verifiers run gates too: wait your turn). Read `~/.claude/skills/leorna/references/gates.md` before writing your gate script. Known: main's own `internal/web` Chrome tests `TestTimeDisplayChoiceIsUsedOnAdminPagesInChrome`, `TestItemEditorSavesOnFirstPressAndMarksTheWrongFieldInChrome` and `TestLibraryLiveFilterKeepsTicksInChromeWithPostgres` flake on profile clean-up (`chromedp.UserDataDir(t.TempDir())`, `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/follow-ups.md`): if `make check` stops only on that line, attribute it (rerun alone on head and on base), then run the targets it skipped (`make lint audit secrets library-check build` and `(cd packages/contracts && go test -race -count=1 ./...)`) and report both.
2. Chrome tests run with `LEORNA_TEST_CHROME_BIN` set and `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`; a SKIP is not a result; a "websocket url timeout reached" or "could not dial" failure is Chrome's start: rerun alone before judging.
3. **Every agent-run AC**: run its named test by exact anchored name on the head and on the base with head's test files copied in (recipe in `ac-verification.md`), logs with `HEAD=` first and `EXIT=` last. A base run that does not build because the feature is absent counts as failing on old code (say so). An AC that rightly passes on base gets `"base_exempt": "<reason, 3+ words>"`. Kill at least one deliberate break per guard an AC rests on (mutation runs under `MemoryMax=4G`, one Chrome part at a time).
4. **A screenshot per AC on this head** (the page the AC is about, drawn by the test or your own harness with the cloud faked; a terminal capture via `~/.claude/skills/leorna/references/render-log.cjs.txt` for an AC with nothing visual). Look at each picture before citing it: no banner or label, no address bar, no real address, tenant id, token or email (the test fixtures' made-up hosts are fine but block out any generated host that looks real).

## Never

No real cloud, no real install, never start the real installer `.exe`, never Justin's installer window or its Chrome profile or `.dpapi` files, never the live Sprint 12 server, the shared DEV server or anyone else's server. A live AC (tagged `(live)`) is Justin's: `"accepted": false, "not_run": "live: <why only he can run it>"`.

## ac.json and self-check

Write `verifier/ac.json` in ac-check's format (head = `8064abe822a0a6771092c7a0eb53076d5dd26a12`), then self-check it blind as `ac-verification.md` says (copy to scratch, run `ac-check.sh` without `--reviews`, delete the copy).

Scratch `~/.cache/b4v-umc/`. Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Foreground polls under ~130 s. You cannot start other agents.

## Report

`{verdict: clean|findings, head, ac_status[{ac, accepted, test, log, base_log|base_exempt, screenshot, evidence, not_run?}], gates{log, exit}, mutants{log, killed, survived}, findings[{severity, file_line, claim, scenario, evidence}], found_else[], skill_lessons[]}`. A clean verdict needs every agent-run AC accepted on `8064abe822a0a6771092c7a0eb53076d5dd26a12`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
