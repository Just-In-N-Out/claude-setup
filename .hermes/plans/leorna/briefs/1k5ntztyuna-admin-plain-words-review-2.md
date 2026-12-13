# REVIEWER brief, round 2 (full): Admins read the admin home and Teams in plain words, without raw ids (ClickUp 1k5ntztyuna), on the Sprint 12 batch-2 combined branch

**Role:** REVIEWER, round 2, for Leorna job "1k5ntztyuna-admin-plain-words". Pipeline: Full. Model: Opus 5.5, effort high. You are a fresh reviewer who never saw the build. **Report only:** change no file in the worktree, commit nothing, fix nothing, write nothing to ClickUp, push nothing. You write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/review-2/`.

## What you review

- **Approved plan (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/plan-approved.md` and Justin's approval record `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/justin-go.json` (he said "go" with every recommended answer).
- **Worktree:** `/home/justin/Leorna/sprint12-batch2`, branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish`, control plane repo. Justin asked for five stories built one agent each, combined into one branch, then checked **per story by separate agents** (record `/home/justin/.hermes/plans/leorna/batch2/justin.json`). **You review this one story only**; four other reviewers take the others. The story was built on its own branch `feat/1k5ntztyuna-admin-plain-words` (head `562d9d9a6aab88acf1aef77053d65c01d8a3d8e2`, from `8d014ca`) and merged conflict-free into the combined branch (merge proofs: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch2/combine-1/SUMMARY.txt`). Review the story's own change (`git diff 8d014ca 562d9d9a6aab88acf1aef77053d65c01d8a3d8e2`) as it sits in the combined head, and what the other four stories' code does to it.
- **Range:** the whole story, `from` = base `40cc7be970bd3dc5cec21b57c22be6201f573f47` (control plane main, PR #188 merge), `head` = `2d69ad060a38e517f417ea4d40c88e8d0629e04a` (combined head). Check `git -C /home/justin/Leorna/sprint12-batch2 rev-parse HEAD` equals that head before you start; if not, stop and say so.
- Do not read the builder's hand-back. You may read the builder's logs and pictures in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/builder/` to compare with your own runs; judge the code, the tests and the plan.
- Job note: Admin home and Teams wording: no 'tenant', no raw ids, workspace by name, a member with no name shows 'name unavailable' rather than an id. Check: no id or handle remains anywhere on those pages (including attributes, links and the Remove form, which must still target the right member), names are escaped, the failed-lookup path is reachable and safe, and the builder's note that a dev install names the workspace after the demo admin is cosmetic only. Read the plan's risks and "Other things found": those listed as already on main are not findings. **Round 2:** round 1 (`/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/review-1/review.json`) found one P2 test gap (R1-1: AC2/AC5 never read the rows' form addresses from the page); fixer 1 changed only `internal/web/admin_plain_words_test.go` in commit `2d69ad0` (`/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/fixer-1/`). Review the whole story again, and check that fix kills mutants N5, N13 and N16 by its own assertions and that the tests still fail on base for the story's reasons. **Docker Desktop may be down after a WSL restart:** never start it; run `docker ps` first, and if it is down run DB checks on your own no-sudo Postgres (`leorna-control-plane-workflow.md`, Test database line; say the version) or name each DB check not rerun. Use a private `GOCACHE` in your scratch (the shared Go build cache was damaged by the restart).

## Skills to load first, in this order (say so in your first steps)

1. `leorna` (its server and auth rules apply in full)
2. `engineering-best-practices`
3. `requesting-code-review` and `code-review-practice`. You are the fresh reviewer: skip `requesting-code-review`'s "independent reviewer subagent" and auto-fix steps (you cannot spawn agents and never apply a fix).
4. `review-fix-cadence` for the severity scale.
5. The specialists the plan's `## Skills` names (control plane: `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` as relevant), `mutation-testing-discipline` to check the guards' tests can fail, and `webapp-testing`/`playwright` if you reproduce in a browser.

Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records"). Local browser captures on this desktop: `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` (2026-12-09 Playwright status line).

## What to check

1. Every AC in the plan is truly met by the code and proven by its named test; each AC test fails on the base for the right reason (run it on the base and on the head yourself).
2. Correctness, security (escaping, auth, admin checks, tenant scope, open redirects), edge cases (inputs, configs, sign-in states, concurrent tabs, WSL/Windows where it applies), regressions in existing behaviour, and anything that breaks the UI.
3. Tests can fail: kill a deliberate break of each guard (mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`).
4. The full gates (`make check` with Postgres, CI's extra steps) already ran on this exact head in the combine step: read `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch2/combine-1/gates/SUMMARY.txt`; **do not rerun full `make check`** (five reviewers share this desktop). Run your story's AC tests and its touched packages yourself on the head with your own disposable Postgres container `b2r2-una` (random password, `_test` db, free port; read PASS lines), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`.
5. Rules kept: no push, no `.github/` change, no `delivery/stories.json` edit, commit authors Justin's Leorna identity with no AI attribution, no CLAUDE.md, no server address/tenant id/token/email in any file, picture or commit, pictures have no banner or label.
6. Overlap with the four other batch-2 stories now in the same combined head (SSO wording 1k5ntztyun2, workspace rename conflict 1k5ntztyuny, setup pack names 1k5ntztyunw, cloud connected 1k5ntztyukv, admin plain words 1k5ntztyuna): say only what breaks in this story because of their code, for example a page both change, shared test helpers, wording one adds that another story's test forbids.

## Acceptance criteria

The plan's AC lines (read them there). Return `ac_status[{ac, accepted, test, screenshot, evidence}]` for every AC. Live checks on Justin's Sprint 12 server come later, after a deploy: **you do not contact the live server**; judge each AC on its test and your local run, and mark the live part `not_run` (that alone is not a finding). An AC tagged `(live)` is Justin's.

## Severity (Justin's scale; you set it, the main session never changes it)

- **P0/P1:** a security hole, a guard bypass, a false AC, a wrong block that breaks normal work.
- **P2:** a bug a real person or agent could plausibly hit, realistic edge cases included; anything that breaks an AC or the UI; a test that can't fail.
- **P3:** cosmetic, docs, a hole only a deliberate evasion hits, a setup none of Justin's machines has.
- Every P0–P2 names a concrete real-use `scenario` of 5+ words (who does what, and what goes wrong); with none the referee counts it as P3.

## Scratch and the desktop

- Scratch: your own new folder `~/.cache/b2r2-una/` (short paths; Chrome profiles, Go temp, binaries, Postgres data there, never on `/tmp`). Remove only your own container, by name, and your scratch by its literal path when done.
- Go: `~/.local/leorna-toolchain/go1.27.5/bin/go` with `GOTOOLCHAIN=local`.
- Never contact the live Sprint 12 server, the shared team DEV server or anyone else's server; never start the installer or any real cloud call.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if so, say so, find what grew, rerun capped.
- Long waits: foreground polls under ~130 s per call (wrap slow commands in `timeout`). You cannot start other agents.

## What you write and return

1. `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna/review-2/review.json` in the format of `review-loop.md` → Records: `{"round": 2, "scope": "full", "from": "40cc7be970bd3dc5cec21b57c22be6201f573f47", "head": "2d69ad060a38e517f417ea4d40c88e8d0629e04a", "findings": [{"id": "R2-1", "severity": "P2", "file_line": "…", "claim": "…", "scenario": "…"}]}`. Ids `R2-<k>`. An empty findings list is a valid answer.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/sprint12-batch2 --base 40cc7be970bd3dc5cec21b57c22be6201f573f47 /home/justin/.hermes/plans/leorna/evidence/1k5ntztyuna`. Exit 2 means your file is wrong: fix it. Exit 0, 1 or 3 is the referee's verdict, not yours to act on.
3. Logs and images in `review-2/`. No prose report file: return the report as text.
4. Return: `verdict` (clean | findings), the findings (id, severity, file_line, claim, scenario, evidence), `ac_status` for every AC, `found_else[]` (other problems, one line each with evidence and severity; never fixed), `defect_loop_skills[]`, and `skill_lessons[{skill, lesson, evidence, enforce}]`.
5. **Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons`, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
