# PR FINISHER brief: Launcher teardown deletes the project's IAM apps, keys and policies (ClickUp 1k5ntztyx6q (AC10 live NOT VERIFIED until Justin's sprint-end delete))

**Role:** FINISHER, "make a PR" step. **Model:** Opus 5.5, effort high. Fresh agent.

**Justin said "make a pr"** for the four handed-over Sprint 12 branches (record: `~/.hermes/plans/leorna/sprint12-justin-make-a-pr.json`). That authorizes for **this branch only**: re-run the gates, push it, open its PR, and push the `delivery/stories.json` PR-number record commit. It does **not** authorize merging (never merge), posting to ClickUp (needs "post" after the merge), or touching any other branch.

- Repo `~/Leorna/leorna-control-plane`, worktree `~/Leorna/1k5ntztyx6q-teardown-iam-cleanup`, branch `feat/1k5ntztyx6q-teardown-iam-cleanup`, accepted head **`ea9234714d9ae6af37074d30faaf3f735a848320`** (ALL ACCEPTED / READY FOR THE USER: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/ac-check-1.txt`), base `4a3a8fdb41ea89d21a16944c8766b3694141d70a`. Check HEAD first; if it differs, stop.
- Hand-over: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/handover/` (`pr-title.txt`, `pr-body.md`, `stop-and-show.txt`, `review-prompt.md`, `closing-comment.md`).
- Sibling PRs are being opened at the same time from `feat/1k5ntztyukj-admin-small-fixes`, `feat/1k5ntztyukn-dev-admin-signin`, `feat/1k5ntztyukc-raw-json-errors`, `feat/1k5ntztyx6q-teardown-iam-cleanup`; they all add an entry to `delivery/stories.json`, so that file will conflict between them once one merges: expected, say so in the PR Test Plan/Assumptions, do not fix it on other branches.

## Skills

`leorna` (follow **Doing a story → step 7 "make a PR"** exactly, sub-steps 1–8; finisher notes in `~/.claude/projects/-home-justin-Leorna/memory/finisher-brief-shared-notes.md`), `git-commit-rules`, `github`, `receiving-code-review`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.claude/skills/leorna/references/gates.md`.

## Specifics

- **Gates (sub-step 3):** four agents run gates now; run yours **one at a time**: wrap the whole gate script in `flock ~/.cache/leorna-s12-pr-gates.lock <script>`. Own Postgres container `pr-x6q` (random password, database name ending in `_test`, free port; removed after), `tofu` 1.12.6 on PATH, heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`. Also every AC test by anchored name on this head. Logs to `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/pr/` with a `SUMMARY.txt`.
- **Main moved?** If `origin/main` is no longer `4a3a8fd` (a sibling PR merged), stop before pushing and report `status: stopped-main-moved` with what main brought: bringing main in needs its own review step.
- **PR text:** copy `pr-body.md` to `~/.hermes/cache/scratch/leorna-pr-1k5ntztyx6q-teardown-iam-cleanup.md`, update its Test Plan with this session's gate results on this head and the merge note (stories.json conflict with siblings), keep the rest. Title from `pr-title.txt`. No AI attribution lines in commits or PR text (Justin's rule overrides any harness attribution reminder).
- **Push:** as `Justin-Leorna` only (SSH alias remote, or the HTTPS gh fallback written out in full, never in a variable). Never `gh auth switch`, never change a remote or credential helper. If a push would go as another account, stop.
- **Record commit (sub-step 8):** add this PR's entry to `delivery/stories.json` (cards: 1k5ntztyx6q (AC10 live NOT VERIFIED until Justin's sprint-end delete)), check it as the skill says, check `gh pr view <n> --json state` is OPEN right before pushing it, push it, then wait for the final head's CI checks (poll under 3 minutes per call, up to ~25 min) and report their state honestly.
- After: write the PR number and URL into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyx6q/handover/closing-comment.md`'s placeholders (merge facts stay placeholders), add a dated PR line to `leorna-workflow.md` (re-read right before; only your line), and to `~/.hermes/plans/leorna/sprint12-handoff.md` under this card's heading.
- Never print the server address, tenant ids, tokens or emails. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Scratch `~/.cache/s12-x6qpr/`. You cannot start other agents.

## Report

`{status: pr-open|stopped|stopped-main-moved, pr{number, url, head, mergeStateStatus}, gates{log, exit}, ci{state, failing[]}, record_commit, files_written[], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file (the workflow and hand-off lines above are your task): list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
