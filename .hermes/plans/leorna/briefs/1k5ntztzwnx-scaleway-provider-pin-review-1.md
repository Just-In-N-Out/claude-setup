# REVIEWER brief, round 1 (whole story): Scaleway OpenTofu provider pin (ClickUp 1k5ntztzwnx), Mini pipeline

**Role:** fresh code reviewer, report only (change no repo file, commit nothing). **Model:** Fable 5.2, effort high.
- Worktree `/home/justin/Leorna/1k5ntztzwnx-provider-pin`, branch `fix/1k5ntztzwnx-scaleway-provider-pin`, head `006af29a5318a65fc03724d54e8f5058846237b9`, base `9ba99f3015e13b800c300eef5b7541d947b6c8ca` (GitHub main). Review `git diff 9ba99f3..006af29` (4 files, +59/−3) and what it touches.
- Approved plan + ACs: `/home/justin/.hermes/plans/leorna/evidence/1k5ntztzwnx/plan-approved.md` (AC1, AC2 agent-run; AC3 live = the PR's GitHub checks, the finisher's).
- Builder's evidence (read as claims, not proof): `/home/justin/.hermes/plans/leorna/evidence/1k5ntztzwnx/build/`.
- Check: the pin is right and complete (every place the provider constraint or the removed fields live; anything else that runs `tofu init` on these files, e.g. the `SCW_LIVE=1` test, CI jobs, server-from-source path); the new test can fail (it guards what the AC says, no loopholes a real edit would hit); README accuracy; no change outside the plan; repo rules (no `.github/` change, no `delivery/stories.json`, no CLAUDE.md, commit identity Leorna and no AI lines).
- Run what you need: `tofu` 1.12.6 at `/home/justin/.cache/1k5p/bin/tofu`; Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` with `GOTOOLCHAIN=local`. A registry "Client.Timeout" is the network: retry.

Severity: P0/P1 security hole, guard bypass, false AC, wrong block breaking normal work; P2 a bug a real person or agent could plausibly hit, anything breaking an AC, a test that can't fail; P3 cosmetic/docs/deliberate-evasion-only. A P0–P2 without a concrete real-use scenario is P3.
Write `/home/justin/.hermes/plans/leorna/evidence/1k5ntztzwnx/review-1/review.json` in the format of `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` (head, base, scope, findings with id/severity/file/line/scenario).

## Skills
`requesting-code-review`, `code-review-practice`, `leorna` (reviewer role). Read first: `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.
Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents.

## Report
`{verdict, ac_status[{ac, status}], findings[], review_json, skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
