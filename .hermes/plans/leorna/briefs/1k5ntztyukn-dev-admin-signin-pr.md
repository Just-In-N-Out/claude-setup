# PR FINISHER brief: Dev Admin sign-in page (ClickUp 1k5ntztyukn)

**Role:** FINISHER, "make a PR" step. **Model:** Opus 5.5, effort high. Fresh agent.

**Justin said "make a pr for the first one"** (2026-12-10, after an earlier 'make a pr' for all four was withdrawn with 'wait stop'; record: `~/.hermes/plans/leorna/sprint12-justin-make-a-pr.json`, field `later`). Only this branch gets a PR now; the other three stay on hold. That authorizes for **this branch only**: re-run the gates, push it, open its PR, and push the `delivery/stories.json` PR-number record commit. It does **not** authorize merging (never merge), posting to ClickUp (needs "post" after the merge), or touching any other branch.

- Repo `~/Leorna/leorna-control-plane`, worktree `~/Leorna/1k5ntztyukn-dev-admin-signin`, branch `feat/1k5ntztyukn-dev-admin-signin`, head **`bde229466abe8572c154f7b9b06bebcbe9a8bff6`**: the accepted head `3156a5b` (ALL ACCEPTED: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/ac-check-1.txt`) with main `804389d0cfb9d98675774acda67d02b8cf58cebb` merged in (Justin: "can you do it" to bringing main in; bring-in evidence `<evidence>/bring-main-1/`, gates and AC1–AC5 green; fresh review `<evidence>/review-2/` clean, `review-check.sh` MOVE ON). Base is now `804389d0cfb9d98675774acda67d02b8cf58cebb`. Check HEAD first; if it differs, stop. A fresh verifier and blind auditor re-check every AC on the PR head after you finish; you don't run them. Go: `~/.local/leorna-toolchain/go1.27.5` with `GOTOOLCHAIN=local`.
- Hand-over: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/handover/` (`pr-title.txt`, `pr-body.md`, `stop-and-show.txt`, `review-prompt.md`, `closing-comment.md`).
- No sibling PR is being opened now, but these sibling branches exist and will later get PRs: `feat/1k5ntztyukj-admin-small-fixes`, `feat/1k5ntztyukn-dev-admin-signin`, `feat/1k5ntztyukc-raw-json-errors`, `feat/1k5ntztyx6q-teardown-iam-cleanup`; they all add an entry to `delivery/stories.json`, so that file will conflict between them once one merges: expected, say so in the PR Test Plan/Assumptions, do not fix it on other branches.

## Skills

`leorna` (follow **Doing a story → step 7 "make a PR"** exactly, sub-steps 1–8; finisher notes in `~/.claude/projects/-home-justin-Leorna/memory/finisher-brief-shared-notes.md`), `git-commit-rules`, `github`, `receiving-code-review`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.claude/skills/leorna/references/gates.md`.

## Specifics

- **Gates (sub-step 3):** no other PR agent runs now, but still wrap the whole gate script in `flock ~/.cache/leorna-s12-pr-gates.lock <script>`. Own Postgres container `pr-ukn` (random password, database name ending in `_test`, free port; removed after), `tofu` 1.12.6 on PATH, heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`. Also every AC test by anchored name on this head. Logs to `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/pr/` with a `SUMMARY.txt`.
- **Main moved?** If `origin/main` is no longer `804389d` (a sibling PR merged), stop before pushing and report `status: stopped-main-moved` with what main brought: bringing main in needs its own review step.
- **PR text:** copy `pr-body.md` to `~/.hermes/cache/scratch/leorna-pr-1k5ntztyukn-dev-admin-signin.md`, update its Test Plan with this session's gate results on this head, a note that main `804389d` was brought in by merge `bde2294` (reviewed clean in round 2), and the merge note (stories.json conflict with siblings), keep the rest. Title from `pr-title.txt`. No AI attribution lines in commits or PR text (Justin's rule overrides any harness attribution reminder).
- **Push:** as `Justin-Leorna` only (SSH alias remote, or the HTTPS gh fallback written out in full, never in a variable). Never `gh auth switch`, never change a remote or credential helper. If a push would go as another account, stop.
- **Record commit (sub-step 8):** add this PR's entry to `delivery/stories.json` (cards: 1k5ntztyukn), check it as the skill says, check `gh pr view <n> --json state` is OPEN right before pushing it, push it, then wait for the final head's CI checks (poll under 3 minutes per call, up to ~25 min) and report their state honestly.
- After: write the PR number and URL into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukn/handover/closing-comment.md`'s placeholders (merge facts stay placeholders), add a dated PR line to `leorna-workflow.md` (re-read right before; only your line), and to `~/.hermes/plans/leorna/sprint12-handoff.md` under this card's heading.
- Never print the server address, tenant ids, tokens or emails. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Scratch `~/.cache/s12-uknpr/`. You cannot start other agents.

## Report

`{status: pr-open|stopped|stopped-main-moved, pr{number, url, head, mergeStateStatus}, gates{log, exit}, ci{state, failing[]}, record_commit, files_written[], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file (the workflow and hand-off lines above are your task): list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
