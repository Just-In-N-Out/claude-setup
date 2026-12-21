# REVIEWER brief, round 4 (delta): 1k5ntzu0jhu Engineers turn the terminal hook on and off in the Leorna app — leorna-client

**Role:** fresh, independent REVIEWER, report only. You never saw the build. Change no source, commit nothing; write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-4/` and your scratch `~/.cache/jhu-r4/` (literal; short real TMPDIR `~/.cache/jhu-r4/t`). **Model/effort:** Opus 5.5, high.

## What to review
Only fixer 3's one test-only commit and what it touches: `c5e06585322ca4f9967c20c21c577570769612d9..b575c0d8d3914ba15c64535e2809ac3aee386d75` (`b575c0d`, `chatupload/toolhooks/switch_check_test.go` +107) in `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0jhu-hook-switch-in-app` (branch `feat/1k5ntzu0jhu-hook-switch-in-app`). Story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main).
- It answers review 3 (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-3/review.json`, R3-1 P2: `finishOff`'s answer check under the hook's lock, `switch.go:144`, had no test; Justin's standing "Medium gets fixed" in `review-3/justin.json`). Fixer 3's evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/fixer-3-client/` (red/, green/, mutants/ K2a and K2b, `K2a-correction.md`).
- Judge: does the test really fail on K2a for the right reason (its own assertions, not a setup or timing fluke), is it free of sleeps and flakes under `-race` and load (it waits on a signal from the injected `Places` func), does it leave no scratch state, and is K2b truly equivalent? Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/plan-approved.md`. P3s already recorded in `follow-ups.md`: don't re-raise them.

## Look especially at
- Reproduce RED with K2a yourself (`-overlay`, `-race -count=3`) and GREEN on head (`-race -count=10`), plus a run under load beside another heavy suite.

## Skills to load (say so)
`leorna` (reviewer rules), `engineering-best-practices`, `requesting-code-review` and `code-review-practice` (report only), `security-best-practices`, `privacy-compliance-guard`, `authorized-write-safety`, `mutation-testing-discipline`, `frontend-testing-workflow`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`, `~/.claude/skills/leorna/references/gates.md` and the memory note `~/.claude/projects/-home-justin-Leorna/memory/tool-hooks-and-terminals.md` first.

## How
- Gates on head in your own clone: `make lint` first, then `make check` (CI form), `go test -race -count=3 ./chatupload/toolhooks/ ./desktop/`, gofmt, gitleaks over `c5e0658..HEAD`, and AC3 and AC6 alone by exact name (the ACs whose code this test covers).
- **Load caps:** at most 2 ClickHouse/MongoDB pairs and 2 heavy suites at once; mutants and heavy runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` (put commands with `$` in a script file); a run started with `unshare -c --pid --fork` needs `kill -9` to stop. Own containers/databases `jhu-r4-*` / `jhu_r4*`, removed with `docker rm -fv`. Stop every process you start; delete your scratch at the end.
- Never touch the live server, Justin's real `~/.claude`, `~/.codex` (count only), sign-in, PATH, Run key, Startup folder or Credential Manager; real `claude`/`codex` only in scratch homes. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Output
1. Write `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-4/review.json`: `{"round": 4, "scope": "delta", "from": "c5e06585322ca4f9967c20c21c577570769612d9", "head": "b575c0d8d3914ba15c64535e2809ac3aee386d75", "findings": [{"id": "R4-1", "severity": "P0|P1|P2|P3", "file_line": "...", "claim": "...", "scenario": "<5+ words: who does what, what goes wrong>"}]}` (empty `findings` when clean). Every P0–P2 needs a concrete real-use scenario. P0/P1: security or privacy hole, guard bypass, false AC, wrong block of normal work; P2: a bug a real person could plausibly hit (Windows, macOS, WSL included) or a test that can't fail; P3: cosmetic, docs, deliberate evasion only.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0jhu-hook-switch-in-app --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu` and quote its last line.
3. Return as text: `{verdict: clean|findings, findings[...], rulings[{id, verdict, why}], ac_status[{ac, accepted, test, evidence}], gates[{name, exit}], found_else[], skill_lessons[]}`.
- **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
