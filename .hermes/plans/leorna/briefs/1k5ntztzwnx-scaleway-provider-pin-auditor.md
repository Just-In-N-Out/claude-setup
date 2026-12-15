# AC AUDITOR brief (blind): Scaleway OpenTofu provider pin (ClickUp 1k5ntztzwnx)

**Role:** blind AC auditor, report only (change no repo file, commit nothing). **Model:** Opus 5.5, effort xhigh. Fresh.
You get only: the approved plan `/home/justin/.hermes/plans/leorna/evidence/1k5ntztzwnx/plan-approved.md`; the worktree `/home/justin/Leorna/1k5ntztzwnx-provider-pin` (branch `fix/1k5ntztzwnx-scaleway-provider-pin`); head `006af29a5318a65fc03724d54e8f5058846237b9`; base `9ba99f3015e13b800c300eef5b7541d947b6c8ca`; your folder `/home/justin/.hermes/plans/leorna/evidence/1k5ntztzwnx/auditor/`. Never open the build, review or verifier folders.
Prove every AC yourself per `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/ac-verification.md` (auditor part): run each agent-run AC's check on head and on base (a `git archive` copy of base plus head's test file), read the test and decide whether it really proves the AC's words (can it fail? does it skip silently?), mutation-check the guard per `mutation-testing-discipline` (copies only, cap `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`, from/to in the log). AC3 is live (the PR's GitHub check, after the push): mark it owed, not run. Write `auditor/ac.json` in that format with one picture per agent-run AC (PNG of the terminal capture, no banners).
Tools: `tofu` 1.12.6 at `/home/justin/.cache/1k5p/bin/tofu` (on PATH, or AC1 skips); Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` with `GOTOOLCHAIN=local` (`~/.local/leorna-tools/go` is 1.27.4). A registry "Client.Timeout" is the network: retry. Leave the worktree unchanged (`git status` empty).

## Skills
`leorna` (auditor role), `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.
Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents.

## Report
`{verdict, ac_status[{ac, accepted, evidence, screenshot}], ac_json, skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
