# REVIEWER brief, round 2 (full): Admins can approve the current client version without copying its tag and checksum from GitHub (ClickUp 1k5ntztyun5), on the Sprint 12 batch-3 combined branch

**Role:** REVIEWER, round 2, for Leorna job "1k5ntztyun5-client-version-approve". Pipeline: Full. Model: Opus 5.5, effort high. You are a fresh reviewer who never saw the build. **Report only:** change no file in the worktree, commit nothing, fix nothing, write nothing to ClickUp, push nothing. You write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun5/review-2/`.

## What you review

- **Approved plan (read it whole first):** `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun5/plan-approved.md` and Justin's approval record `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun5/justin-go.json` (he said "go" with every recommended answer).
- **Worktree:** `/home/justin/Leorna/sprint12-batch3`, branch `feat/1k5ntztyunh-sprint12-batch3-admin-console`, control plane repo. Justin asked for six stories built one agent each, combined into one branch, then checked **per story by separate agents** (record `/home/justin/.hermes/plans/leorna/batch3/justin.json`). **You review this one story only**; five other reviewers take the others. The story was built on its own branch `feat/1k5ntztyun5-client-version-approve` (head `268575fc99db6a3b38e07548aaba31977a2a551a`, from `ce71984`) and merged conflict-free into the combined branch (merge proofs: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/combine-1/SUMMARY.txt; lint fix: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/combine-fix-1/SUMMARY.txt``). Review the story's own change (`git diff ce71984 268575fc99db6a3b38e07548aaba31977a2a551a`) as it sits in the combined head, and what the other five stories' code does to it.
- **Range:** the whole story, `from` = base `4bf878b832b80bb08b159f1ee003ae353f99ce84` (control plane main, PR #191 merge), `head` = `b348ebc9f23672e9ba7307bb4e5ddc181878d453` (combined head). Check `git -C /home/justin/Leorna/sprint12-batch3 rev-parse HEAD` equals that head before you start; if not, stop and say so.
- Do not read the builder's hand-back. You may read the builder's logs and pictures in `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun5/builder/` to compare with your own runs; judge the code, the tests and the plan.
- Job note: Client versions lists recent client releases (tag, date, checksum) and approves one in one click; by-hand approval still works when the list can't be reached; missing-token and wrong-tag/checksum messages. Security focus: LEORNA_UPDATE_FEED_TOKEN is sent only when the list's host:port matches the update feed's, no redirects followed, the token and list address never appear on a page or in a log, approve is admin-only with CSRF and tenant scope, the 1 MiB answer cap, startup refresh wiring. The combine found the token wording differs from 1k5ntztyukt's Updates page (`/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/combine-1/cross/token-wording.log`): judge whether it breaks an AC or would mislead a real admin. Already known, not findings: the client repo is private so approved downloads need a GitHub sign-in (Justin's product decision), and no installed server has a feed token yet. Read the plan's risks and "Other things found": those listed as already on main are not findings.
- **Round 2:** since round 1 (head `0ec32ea`), a fixer added two commits: `3a821d7` (1k5ntztyun5 AC2 test posts the row's own rendered fields) and `b348ebc` (1k5ntztyn1a cloud setup rows keep the version under Details; `internal/web/audit_words.go`, `audit_readable_postgres_test.go`). Fixer evidence: `/home/justin/.hermes/plans/leorna/evidence/<id>/fix-1/` and `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/fix-1/`. Review the whole story again from the base, plus whether those commits change anything for this story. You may read round 1's `review-1/review.json` in this story's evidence folder to see what was found, but judge independently; its P3s are already logged in `follow-ups.md` (repeat one only with a new fact).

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
4. The full gates (`make check` with Postgres, CI's extra steps) already ran on this exact head in the combine step: read `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch3/fix-1/gates/SUMMARY.txt (the final head b348ebc; earlier gates: combine-1 on ba62f1b, combine-fix-1 on 0ec32ea)`; **do not rerun full `make check`** (six reviewers share this desktop). Run your story's AC tests and its touched packages yourself on the head with your own disposable Postgres container `b3r2-un5` (random password, `_test` db, host port outside 50000-54275, `-e PGCTLTIMEOUT=600`; read PASS lines), heavy steps under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`.
5. Rules kept: no push, no `.github/` change, no `delivery/stories.json` edit, commit authors Justin's Leorna identity with no AI attribution, no CLAUDE.md, no server address/tenant id/token/email in any file, picture or commit, pictures have no banner or label.
6. Overlap with the five other batch-3 stories now in the same combined head (Admins can clearly find Continue setup when setup is incompl 1k5ntztyn18, Admins see the admin home's pages grouped with a first step, 1k5ntztyunh, Admins can compare the two database setup paths at a glance 1k5ntztyn19, Admins can approve the current client version without copyin 1k5ntztyun5, Bug: Updates cannot read the release feed and does not say w 1k5ntztyukt, Admins can read and filter change history by people and obje 1k5ntztyn1a): say only what breaks in this story because of their code, for example a page both change, shared test helpers, wording one adds that another story's test forbids.

## Acceptance criteria

The plan's AC lines (read them there). Return `ac_status[{ac, accepted, test, screenshot, evidence}]` for every AC. Live checks on Justin's Sprint 12 server come later, after a deploy: **you do not contact the live server**; judge each AC on its test and your local run, and mark the live part `not_run` (that alone is not a finding). An AC tagged `(live)` is Justin's.

## Severity (Justin's scale; you set it, the main session never changes it)

- **P0/P1:** a security hole, a guard bypass, a false AC, a wrong block that breaks normal work.
- **P2:** a bug a real person or agent could plausibly hit, realistic edge cases included; anything that breaks an AC or the UI; a test that can't fail.
- **P3:** cosmetic, docs, a hole only a deliberate evasion hits, a setup none of Justin's machines has.
- Every P0–P2 names a concrete real-use `scenario` of 5+ words (who does what, and what goes wrong); with none the referee counts it as P3.

## Scratch and the desktop

- Scratch: your own new folder `~/.cache/b3r2-un5/` (short paths; Chrome profiles, Go temp, binaries, Postgres data there, never on `/tmp`). Remove only your own container, by name, and your scratch by its literal path when done.
- Go: `~/.local/leorna-toolchain/go1.27.5/bin/go` with `GOTOOLCHAIN=local`.
- Never contact the live Sprint 12 server, the shared team DEV server or anyone else's server; never start the installer or any real cloud call.
- **Windows desktop memory:** a command that dies with `signal: 'SIGTERM'`, exit 143 or 137, or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if so, say so, find what grew, rerun capped.
- Long waits: foreground polls under ~130 s per call (wrap slow commands in `timeout`). You cannot start other agents.

## What you write and return

1. `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyun5/review-2/review.json` in the format of `review-loop.md` → Records: `{"round": 2, "scope": "full", "from": "4bf878b832b80bb08b159f1ee003ae353f99ce84", "head": "b348ebc9f23672e9ba7307bb4e5ddc181878d453", "findings": [{"id": "R2-1", "severity": "P2", "file_line": "…", "claim": "…", "scenario": "…"}]}`. Ids `R2-<k>`. An empty findings list is a valid answer.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/sprint12-batch3 --base 4bf878b832b80bb08b159f1ee003ae353f99ce84 /home/justin/.hermes/plans/leorna/evidence/1k5ntztyun5`. Exit 2 means your file is wrong: fix it. Exit 0, 1 or 3 is the referee's verdict, not yours to act on.
3. Logs and images in `review-1/`. No prose report file: return the report as text.
4. Return: `verdict` (clean | findings), the findings (id, severity, file_line, claim, scenario, evidence), `ac_status` for every AC, `found_else[]` (other problems, one line each with evidence and severity; never fixed), `defect_loop_skills[]`, and `skill_lessons[{skill, lesson, evidence, enforce}]`.
5. **Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons`, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind; what it checks; where it runs). An empty list is the normal answer. End your report with `MAIN SESSION: check and save these skill_lessons now.`
