# BUILDER (join): speak-coach, feature "speak-coach-v1", slice I Join + whole-app checks

Role: BUILDER for slice **I Join and whole-app checks** of project `speak-coach`, feature "speak-coach-v1". Justin approved the plan ("go") on 2026-12-13. All other slices are built:
- `speak-coach-v1` at `1b9e103` already holds F1, F2 and A (base commit `ec1c749` on `main`).
- Slice branches to merge, in this order: `speak-coach-v1-b` (`2e3fa8f`), `speak-coach-v1-c` (`bf505d4`), `speak-coach-v1-d` (`a7cd350`), `speak-coach-v1-e` (`12d56c6`). A is already in.

## Read first
- Approved plan (read-only): `/home/justin/.hermes/plans/speak-coach/evidence/speak-coach-v1/plan-approved.md`, especially "### I Join and whole-app checks", "Tests and gates", "Look and feel", "Docs & records" and `## Justin's answers`.
- `/home/justin/speak-coach/CLAUDE.md` (project notes; untracked, so not in your worktree).
- **`/home/justin/.hermes/plans/speak-coach/notes-for-slices.md`: every slice's notes and the problems they found that the join must fix.** It is your work list beyond the plan's tasks.

## Where
Work only in the worktree `/home/justin/speak-coach-wt/i`, branch `speak-coach-v1-i` (created off `speak-coach-v1` at `1b9e103`). Run `npm ci` there first. Never touch `/home/justin/speak-coach` itself or the slice worktrees. Personal project: let git use its default identity; never pass `-c user.*`, `--author` or author env vars; no `Co-Authored-By` lines; never commit `CLAUDE.md`. No push. Join each gate and its commit with `&&` and never pipe a gate through `tail`/`head` before `&&` (write its output to a file).

## Tasks
1. **Merge** B, C, D, E into your branch in that order with `git merge --no-ff`, keeping every original commit. Slices own different folders, so a conflict is unexpected: resolve it keeping both sides' meaning and say what you did; stop and report on a design choice.
2. **Fix the cross-slice problems listed in notes-for-slices.md**, each test first where a test can show it, one commit per fix:
   - room.spec `startSession` chooses its kind (`kind-free`) instead of pressing Start on the default.
   - D's `joinfix.diff` (`skipNervousQuestion` in `tests/e2e/helpers/app.ts`, called after Start and End), extended to every B, C and E spec that starts or ends a session.
   - C's `deviation-f2-live-fillers.diff` for AC7 (F2's script pipeline second Follower + Vosk preload at app start), then confirm F2's own unit and browser tests still pass.
   - B's room.css fix for overlapping tiles when sharing in a script session (`grid-auto-rows: max-content`), with a test that would have caught it.
   - room.spec "recording: ending the session while recording…" checks only the video keys (F2's `<id>:audio` save is planned behaviour).
   - B's proposed `src/app/practice.tsx` Choose fix (a kind button doesn't reset an already chosen kind's setup).
   - One headphones setting: `headphones.confirmed` for B, D and E (E uses `partner.headphones` today), so the app asks once.
   - review.spec's `startScriptSession` works with B's real script kind.
   - Check the pipeline priority note (E claims 30 and delegates) and that B's strip renders nothing in partner sessions.
   Leave the P3/Low items listed there alone; carry them into your `found_else`.
3. Then the plan's I tasks 1–6 as written: full gates; **AC20** (`AC20 a full practice session sends nothing off this machine`) and **AC22** (`AC22 main screens pass the accessibility scan and a session runs by keyboard`) test first; the whole-app test `whole app: script session with read-along, delay, recording and cue ends in a review and a progress point`; the screen look at 1280×720 and 1920×1080 with screenshots; Docs & records (README; project `CLAUDE.md` updated but never committed).
4. **Every AC test, AC1–AC22, runs alone by its exact name** on your final head and passes, with its screenshot. Copy screenshots and pass logs for AC20 and AC22, plus a capture of each failing on the base commit `ec1c749` (your `tests/` copied in), into `/home/justin/.hermes/plans/speak-coach/evidence/speak-coach-v1/builder/i/`, and one log listing all 22 AC pass lines on the final head. Write logs straight into that folder (never the scratchpad first: a freeze wipes `/tmp`).

## Skills
Load with the Skill tool and say so: `engineering-best-practices`, `test-driven-development`, `frontend-testing-workflow`, `frontend-accessibility-audit` (AC22), `ux-frontend-workbench` and `frontend-design:frontend-design` (task 5), `privacy-compliance-guard` (AC20). Before you start, read `/home/justin/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` (no project skill or project repeat-mistakes file exists yet).

## Machine limits (the desktop hung at 16:03 under four parallel builders)
- Port `SPEAK_COACH_PORT=4173`; `SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-v1-i-builder` (Chrome profiles, build caches, big temp files; set `TMPDIR` there). Models are already in `~/.cache/speak-coach/models/` (speech, 137 MB test model, 1.1 GB partner model): never download them.
- You're the only builder running. Run the full browser suite as the plan says (`systemd-run --user --scope -p MemoryMax=8G -p MemorySwapMax=0 -p CPUQuota=600% npx playwright test --workers=2`), focused specs while iterating. Unit tests under `-p MemoryMax=4G -p CPUQuota=400%`.
- A command that dies with SIGTERM, exit 143/137 or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as pass or fail.
- Long waits: a subagent that ends its turn to wait for a background command is treated as finished. Wait in the foreground: start a job with `cmd >/dev/null 2>&1 & echo pid=$!`, then repeat `timeout 165 tail --pid=<pid> -f /dev/null` (Bash `timeout` 175000; 124 = still running). Never loop on `pgrep -f <pattern>`.
- Scratch: your own fresh `<scratchpad>/speak-coach-v1-i-builder/` (`mkdir` without `-p`), small files only, removed by its literal absolute path.

## Rules
- If you find any other bug or problem along the way that isn't on your list, don't fix it or fold it in: list it in `found_else` (one line each, with evidence and severity).
- Skill lessons: don't edit skills or memory; list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` (`enforce` = `none`, or a one-line proposal for a check: kind, what it checks, where it runs). An empty list is the normal answer.

## Stop and return
When everything above is done and `npm run check`, `npm test` and the full `npm run e2e` pass on your head: stop with status `ready-for-review`. Return `{status, branch, head_commit, merges[{branch, commit, conflicts}], fixes[{what, commit, test}], tasks_done[], gates{check, unit, e2e}, ac_pass_log, ac_evidence[{ac, test, screenshot, log, base_fail_log}], deviations[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
