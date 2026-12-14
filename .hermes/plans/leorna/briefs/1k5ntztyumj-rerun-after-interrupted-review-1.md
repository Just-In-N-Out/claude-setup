# REVIEWER brief, round 1 (full): Bug: installer rerun after an interrupted install stops with "Cannot select one verified installation" and no reason (ClickUp 1k5ntztyumj), on the Sprint 12 batch-4 combined branch

**Role:** REVIEWER, round 1, for Leorna job "1k5ntztyumj-rerun-after-interrupted". Pipeline: Full. Model: Fable 5.2, effort high. You are a fresh reviewer who never saw the build. **Report only:** change no file in the worktree, commit nothing, fix nothing, write nothing to ClickUp, push nothing. You write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/review-1/`.

## What you review

- **Approved plan (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/plan-approved.md` and Justin's approval record `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/justin-go.json` (he said "go" with every recommended answer).
- **Worktree:** `/home/justin/Leorna/sprint12-batch4`, branch `feat/1k5ntztyunx-sprint12-batch4-installer`, control plane repo. Justin asked for seven stories built one agent each, combined into one branch, then checked **per story by separate agents** (record `/home/justin/.hermes/plans/leorna/batch4/justin.json`). **You review this one story only**; six other reviewers take the others. The story was built on its own branch `feat/1k5ntztyumj-rerun-after-interrupted` (head `6b93e9f863c931f9f4ae8866f1d5fb6d67c461f5`, from `8a7702b`) and merged conflict-free into the combined branch (merge proofs: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/combine-1/SUMMARY.txt`; test fix: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/combine-fix-1/SUMMARY.txt`). Review the story's own change (`git diff 8a7702b 6b93e9f863c931f9f4ae8866f1d5fb6d67c461f5`) as it sits in the combined head, and what the other six stories' code does to it.
- **Range:** the whole story, `from` = base `8a7702b3605465be436f979af590b15cac25c8d9` (control plane main, PR #192 merge), `head` = `3e19b00e80099f341e0dcbae11d34ea11f0d322d` (combined head). Check `git -C /home/justin/Leorna/sprint12-batch4 rev-parse HEAD` equals that head before you start; if not, stop and say so.
- Do not read the builder's hand-back. You may read the builder's logs and pictures in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/builder/` to compare with your own runs; judge the code, the tests and the plan.
- Job note: Install details saved before the control plane deploys (encryption key kept for a rerun), Chrome started without the restore bubble, a project check that names its cause and offers Check again, a half-done install finished rather than shown as installed. Security focus: the Check again route's guards (Host/Origin/CSRF as the plan says), the saved state file (contents, permissions, no secrets beyond what base stored), the full reason only in the log. Also in scope: combine fix commits `eec59ea` (LogPath passed to the check) and `3e19b00` (this story's Chrome test now accepts Install off until a project is chosen: judge it is not weakened). AC6 (live) is Justin's. Read the plan's risks and "Other things found": those listed as already on main are not findings. Installer rules: no real cloud, no real install, never Justin's installer window or its Chrome profile; Chrome tests run with `LEORNA_TEST_CHROME_BIN` set and `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` (a SKIP is not a result).

## Skills to load first, in this order (say so in your first steps)

1. `leorna` (its server and auth rules apply in full)
2. `engineering-best-practices`
3. `requesting-code-review` and `code-review-practice`. You are the fresh reviewer: skip `requesting-code-review`'s "independent reviewer subagent" and auto-fix steps (you cannot spawn agents and never apply a fix).
4. `review-fix-cadence` for the severity scale.
5. The specialists the plan's `## Skills` names (control plane: `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` as relevant), `mutation-testing-discipline` to check the guards' tests can fail, and `webapp-testing`/`playwright` if you reproduce in a browser.

Before you start, read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` ("The reviewer's duties", "Records"). Installer testing on this desktop: `leorna-control-plane-workflow.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/` ("Installer pages can be proven inside `go test`" and the lines after it).

## What to check

1. Every AC in the plan is truly met by the code and proven by its named test; each AC test fails on the base for the right reason (run it on the base and on the head yourself).
2. Correctness, security (escaping, auth, admin checks, tenant scope, open redirects), edge cases (inputs, configs, sign-in states, concurrent tabs, WSL/Windows where it applies), regressions in existing behaviour, and anything that breaks the UI.
3. Tests can fail: kill a deliberate break of each guard (mutation runs always under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`).
4. The full gates (`make check` with Postgres, CI's extra steps) already ran on this exact head in the combine step: read `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/combine-1/gates/SUMMARY.txt` (full gates on `0f6d8f6`) and `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/combine-fix-1/gates/SUMMARY-gates.txt` (launcher/installer gates on the final head; the fix changed one test file); **do not rerun full `make check`** (seven reviewers share this desktop). Run your story's AC tests and its touched packages yourself on the head with your own disposable Postgres container `b4r1-umj` only if your touched packages have database tests (random password, `_test` db, host port outside 50000-54275, `-e PGCTLTIMEOUT=600`; read PASS lines), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`.
5. Rules kept: no push, no `.github/` change, no `delivery/stories.json` edit, commit authors Justin's Leorna identity with no AI attribution, no CLAUDE.md, no server address/tenant id/token/email in any file, picture or commit, pictures have no banner or label.
6. Overlap with the six other batch-4 stories now in the same combined head (Bug: "Coming soon" labels overlap the AWS, Google Cloud and  1k5ntztyumu, Bug: installer's "Leorna is installed" page shows raw phase  1k5ntztyumn, Admins can pick the right Scaleway project in the installer  1k5ntztyumy, Bug: a second installer window's Install is ignored and show 1k5ntztyunx, Bug: installer rerun after an interrupted install stops with 1k5ntztyumj, Bug: installer progress page does not say the install stoppe 1k5ntztyumg, New admins can find how to install Leorna from the README in 1k5ntztyumc): say only what breaks in this story because of their code, for example a template or script both change, shared test helpers, the shared event log, wording one adds that another story's test forbids.

## Acceptance criteria

The plan's AC lines (read them there). Return `ac_status[{ac, accepted, test, screenshot, evidence}]` for every AC. Live checks on Justin's Sprint 12 server come later, after a deploy: **you do not contact the live server**; judge each AC on its test and your local run, and mark the live part `not_run` (that alone is not a finding). An AC tagged `(live)` is Justin's.

## Severity (Justin's scale; you set it, the main session never changes it)

- **P0/P1:** a security hole, a guard bypass, a false AC, a wrong block that breaks normal work.
- **P2:** a bug a real person or agent could plausibly hit, realistic edge cases included; anything that breaks an AC or the UI; a test that can't fail.
- **P3:** cosmetic, docs, a hole only a deliberate evasion hits, a setup none of Justin's machines has.
- Every P0–P2 names a concrete real-use `scenario` of 5+ words (who does what, and what goes wrong); with none the referee counts it as P3.

## Scratch and the desktop

- Scratch: your own new folder `~/.cache/b4r1-umj/` (short paths; Chrome profiles, Go temp, binaries, Postgres data there, never on `/tmp`). Remove only your own container, by name, and your scratch by its literal path when done.
- Go: `~/.local/leorna-toolchain/go1.27.5/bin/go` with `GOTOOLCHAIN=local`.
- Never contact the live Sprint 12 server, the shared team DEV server or anyone else's server; never start the installer or any real cloud call.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if so, say so, find what grew, rerun capped.
- Long waits: foreground polls under ~130 s per call (wrap slow commands in `timeout`). You cannot start other agents.

## What you write and return

1. `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj/review-1/review.json` in the format of `review-loop.md` → Records: `{"round": 1, "scope": "full", "from": "8a7702b3605465be436f979af590b15cac25c8d9", "head": "3e19b00e80099f341e0dcbae11d34ea11f0d322d", "findings": [{"id": "R1-1", "severity": "P2", "file_line": "…", "claim": "…", "scenario": "…"}]}`. Ids `R1-<k>`. An empty findings list is a valid answer.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/sprint12-batch4 --base 8a7702b3605465be436f979af590b15cac25c8d9 /home/justin/.hermes/plans/leorna/evidence/1k5ntztyumj`. Exit 2 means your file is wrong: fix it. Exit 0, 1 or 3 is the referee's verdict, not yours to act on.
3. Logs and images in `review-1/`. No prose report file: return the report as text.
4. Return: `verdict` (clean | findings), the findings (id, severity, file_line, claim, scenario, evidence), `ac_status` for every AC, `found_else[]` (other problems, one line each with evidence and severity; never fixed), `defect_loop_skills[]`, and `skill_lessons[{skill, lesson, evidence, enforce}]`.
5. **Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons`, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
