# FIXER round 1 (y): speak-coach, feature "speak-coach-v1"

Role: FIXER after review round 1, for project `speak-coach`, feature "speak-coach-v1". Round 1 found 18 P0–P2 findings; two fixers work in parallel, each on its own share. **Your share: R1-201, R1-202, R1-203, R1-204, R1-301, R1-302, R1-601, R1-602, R1-603** (recording (crash recovery, hasVideo at End, the AC2 flake), the room layout when sharing, read-along on a second session, the room's headphones dialog, the partner's turn ending, Space and streaming caption). Don't fix P3s or anything outside your share; list anything else you find in `found_else`.

## Where
- Worktree `/home/justin/speak-coach-wt/fix1y`, branch `speak-coach-v1-fix1y`, starting at the reviewed head `4d71fd0` (the joined app). Run `npm ci` first. Work only there. No push, no merge, no rebase.
- The other fixer: fixer X works at the same time on R1-101/102 (src/speech/*-pipeline.ts, src/app/practice.tsx, a 'can't hear you' message in the room/strip/review), R1-401..403 (src/features/review/, src/features/progress/), R1-501..504 (src/features/drill/, src/speech/analyse.ts). Keep out of its files where you can; if a fix of yours must touch one of them, keep the change small and say so in `deviations` (an agent merges both branches afterwards).
- Personal project: default git identity, never `-c user.*`/`--author`; no `Co-Authored-By`; never commit `CLAUDE.md`. One commit per finding, named with its id (`fix(drill): … (R1-501)`). Join each gate and its commit with `&&`; never pipe a gate through `tail`/`head` before `&&`.

## Read first
- The findings: `/home/justin/.hermes/plans/speak-coach/evidence/speak-coach-v1/review-1/review.json` (your ids; each has file_line, claim, scenario). Reviewers' probe files are named in the claims (`~/.cache/speak-coach-v1-review1-<area>/`); reuse them.
- Approved plan (read-only): `/home/justin/.hermes/plans/speak-coach/evidence/speak-coach-v1/plan-approved.md` (ACs, the drill/block/review rules, `## Justin's answers`). Project notes `/home/justin/speak-coach/CLAUDE.md`; cross-slice notes `/home/justin/.hermes/plans/speak-coach/notes-for-slices.md`.
- `/home/justin/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

## How
- Skills (Skill tool, say so): `receiving-code-review` (verify each finding before fixing; push back with evidence on any that doesn't hold), `test-driven-development` (a failing test first for each fix, seen RED for the right reason), `engineering-best-practices`, `mutation-testing-discipline` (prove each new test can fail; copy the file and copy it back, never `git checkout <file>`), plus `frontend-accessibility-audit` for UI fixes.
- Each AC test must keep passing; a fix that changes an AC's behaviour must not weaken that AC's test. The user is Justin, who stammers: fixes to block/filler/drill judgement must follow the plan's rules (a stammered word is not "smooth"; the block's word is the script word he was trying to say).
- Run the area unit tests and the affected browser specs as you go, and at the end `npm run check`, `npm test` and the browser specs of every area you touched (not the whole suite: the merge agent runs it).

## Machine limits (two fixers share the desktop; it hung once today under load)
`SPEAK_COACH_PORT=4191`, `SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-v1-fix1y` (and `TMPDIR` there). Every test command under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 -p CPUQuota=300% <cmd>`, Playwright `--workers=1`. Before a timing-sensitive browser spec, wait (bounded, up to 10 min) until `/proc/pressure/io` "full avg10" < 15 and load < 12, and log the pressure at start and end; a timeout under disk load is not the app's fault. A SIGTERM/143/137/"Killed" may be earlyoom (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`). Long waits: `cmd >/dev/null 2>&1 & echo pid=$!`, then repeat `timeout 165 tail --pid=<pid> -f /dev/null` (Bash timeout 175000); never loop on `pgrep -f`. Scratch: your own fresh `<scratchpad>/speak-coach-v1-fix1y/` (`mkdir` without `-p`), small files only; write logs straight into `/home/justin/.hermes/plans/speak-coach/evidence/speak-coach-v1/fix-1/y/`.

## Return
`{status: fixed, branch, head_commit, answers[{id, outcome: fixed|rejected, commit, test, evidence}], gates{check, unit, browser_specs_run}, deviations[], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}`. Skill lessons: don't edit skills or memory; `enforce` = `none` or a one-line check proposal; an empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
