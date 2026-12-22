# REVIEWER brief (delta, combined batch head): ctxsw-batch1 fixes up to a8059a6 — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr11/` (literal; `TMPDIR=/tmp/dr11`; delete both at the end). **Model:** Opus 5.6, effort high.

## What to review
`d0266371f0e55a5b0b87474860375864b61dadf9..a8059a6fa69961d73a101463cb227c6e21937704` on `feat/1k5ntzu0jhu-ctxsw-batch1` (worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`), story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Nine commits by `git log`, 22 files, **product code included**: `chatupload/limits/watch.go`, `book.go`, `replace_windows.go`, `replace_other.go`, `chatupload/toolhooks/switch.go`, `chatupload/terminal_pick.go`, `README.md`. Plus what these changes touch.
They answer `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-12/review.json` and `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-10/review.json`. Fixer's brief `~/.hermes/plans/leorna/briefs/ctxsw-batch1-fixer-8-combined.md`; evidence `1k5ntzu0jhu/fixer-8-combined/` and `1k5ntzu0jhv/fixer-8-combined/` (`red-green`, `mutants`, `native`, `gates-a8059a6`, `tests-a8059a6`). Plans: each story's `plan-approved.md`; readings: `justin-decisions.md`.

## Look at
- **The retry of a failed save (`watch.go`, `book.go`):** exactly one offer and one notification in every order: save fails once or many times, a new limit line in between, the chat file replaced or shortened, offers off or signed out in between, two chats at once, "Not now" clicked while it waits, the helper stopping or restarting. Does the retry hold a lock, or slow the look for other chats? Is a waiting offer still right when it is saved late (age limits)? The fixer states one loss: a restart 15 minutes or more after the limit line. Judge it.
- **The Windows rename (`replace_windows.go`):** the up-to-2-second retry, which errors it retries, the temp file left behind on failure, and the app's own reader. Read the native logs; run nothing native.
- **The two new texts:** true in every state (never on, just on, off and on again, Codex trusted or not, Codex not installed), plain words, the same in the page, the switch and the README. No approved AC sentence changed.
- **Every finding of the two reviews:** fixed for the stated reason? Rerun at least 8 of the fixer's mutants of your choice, plus 3 mutants of your own on the retry and 2 on the texts.
- **The test changes:** a longer page limit (5 s to 20 s) and the waits must not hide a real failure; no assertion got weaker.
- **Gates** in your own detached `git clone --shared`: `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks. `make check` ran alone in a quiet slot: open `gates-a8059a6/make-check.log`, confirm it is real (exit, date, head) and don't rerun it. **It skips the Chrome page tests**, so run every page test of the three stories once with `LEORNA_TEST_CHROME_BIN` set (and the ones that need the test servers with one ClickHouse/MongoDB pair).

## Load
Heavy steps only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh && <command>` (it also closes while another agent runs a full test alone), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; at most 1 ClickHouse/MongoDB pair and 1 heavy suite. `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"` keeps test files in memory. Blender belongs to another session of Justin's: never touch it.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`, `frontend-testing-workflow`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. Three review files, each `{"round": N, "scope": "delta", "from": "d0266371f0e55a5b0b87474860375864b61dadf9", "head": "a8059a6fa69961d73a101463cb227c6e21937704", "findings": [...]}` (findings `{"id","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario or a test that can't fail):
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/review-10/review.json` (round 10, ids R10-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhu/review-13/review.json` (round 13, ids R13-n)
   - `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/review-11/review.json` (round 11, ids R11-n)
2. Self-check each: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 /home/justin/.hermes/plans/leorna/evidence/<id>`; quote each last line.
3. Return: `{verdict, ac_status[], per_story, findings[], gates[{name, exit}], found_else[], skill_lessons[]}`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` (never run `claude`/`codex` with the real HOME, not even `--version`), sign-in, his Leorna app or anything on Windows. No `.github/`. Stop every process you start, and only those. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
