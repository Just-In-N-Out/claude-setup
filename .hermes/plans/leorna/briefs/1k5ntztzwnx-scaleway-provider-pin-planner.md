# PLANNER brief: fix the red GitHub check caused by Scaleway OpenTofu provider v2.95.0 (ClickUp 1k5ntztzwnx)

**Role:** PLANNER for Leorna job "1k5ntztzwnx-scaleway-provider-pin". Pipeline: **Mini** (Justin, 2026-12-15). **Model:** Fable 5.2, effort high. Fresh. You plan; you change no repo file, commit nothing, push nothing, write nothing to ClickUp.

**Card:** [Bug: GitHub checks fail on every PR since Scaleway's OpenTofu provider v2.95.0 removed two fields our Scaleway setup reads](https://app.clickup.com/t/1k5ntztzwnx) (read it with the ClickUp tool).
**Justin's words:** "Okay we need to fix that red block"; "Yes, make the fix PR"; a separate small PR from main, never merged by agents.

## Facts so far
- Repo `~/Leorna/leorna-control-plane`; base = GitHub `main` now (`9ba99f3…` or newer: read it with `gh api repos/LeornaAI/leorna-control-plane/commits/main --jq .sha`; never push, never change the main checkout).
- Failing test: `TestGoldenHCLPassesTofuValidate` (`internal/cloud/scaleway`), on main and on PR #196. Scaleway provider v2.95.0 (published 2026-12-15 ~09:53Z) removed `endpoint_ip`/`endpoint_port`; the golden HCL pins `~> 2.0`. Attribution log: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/pr/tofu-provider-attribution.log` (2.94.1 valid, 2.95.0 "Unsupported attribute"). CI run: https://github.com/LeornaAI/leorna-control-plane/actions/runs/49605173947.
- Read in the repo: where the HCL is generated (golden files and the Go that renders them), every use of `endpoint_ip`/`endpoint_port` and of the provider version constraint, whether a lock file exists, and what the installer does with those outputs at install time (a pin also changes what real installs download; a field change changes how real installs read database addresses). Check the provider's v2.95.0 changelog (web) for the replacement fields.

## What to plan
Choose and justify: (a) pin the provider (`< 2.95.0` / `~> 2.94.0`), (b) move to the replacement fields, or both. Consider real installs (installer and redeploys use this HCL), PR #196's batch-4 branch (it will bring this fix in), and future provider releases. Numbered ACs with one named test each; tag `(live)` only what an agent cannot run. Plan file `~/.hermes/plans/leorna/1k5ntztzwnx-scaleway-provider-pin.md` with playback, root cause with file:line evidence, ACs, tasks, questions at the top, and the Mini pipeline steps.

## Skills
`leorna` (planner role; skip nothing about Leorna rules), `engineering-best-practices`, `implementation-planning`, `systematic-debugging`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/mini-pipeline.md`, `~/.claude/skills/leorna/references/gates.md` (tofu note).

Never print tokens, addresses or ids. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents.

## Report
`{plan_path, recommendation, acs[], questions[], skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
