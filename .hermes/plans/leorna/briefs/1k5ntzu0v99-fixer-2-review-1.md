# FIXER brief: 1k5ntzu0v99, review 1 — leorna-client

**Role:** fresh FIXER 2. **Model/effort:** Opus 5.6, high. Work in `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v99-wsl-continue-chat` (branch `feat/1k5ntzu0v99-wsl-continue-chat`), head `8f6c52f31821425560f1d566e7352f35b574cf73`, story base `a8059a6fa69961d73a101463cb227c6e21937704`. Only you write to it. Never `main`, never rebase.
**Contract:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` with `justin-decisions.md`. **Findings:** `…/1k5ntzu0v99/review-1/review.json`, probes beside it. **Your evidence:** `…/1k5ntzu0v99/fixer-2/`.

## Fix, test first; verify each finding yourself before changing anything
1. **R1-1 (P2), `chatupload/window_wsl.go:206`:** a WSL system that hangs while the whole chat is read (up to 32 MiB) blocks Share, and with it the handoff lock: Setup, folder choice and Continue all answer "a handoff is already running". The read must end at a limit or when the call is cancelled, the lock must be free again, and he must read a sentence the plan already has for a system that doesn't answer. No goroutine or handle may pile up when he tries again. Check every other read in the story for the same hole (Continue, the "What uploads" page, the names).
2. **R1-2 (P2), `desktop/handoff.go:233`:** breaks AC3. A chat a Windows tool saved for a `\\wsl.localhost\<system>\…` folder has no `@<system>` in its id, so the "is it running" check is skipped: with the system stopped, Continue and Share go on, open the folder (which starts the system) and send. The check must follow the chat's **folder** as well as its id. AC3's own test gets this chat, for both tools and both buttons: the sentence, nothing opened, nothing sent, the system never started. Look for the same way round it in private and paused checks.
3. **R1-5 (P3, but AC1's words):** AC1 says at most 20 chats per tool; the list can show 40. Make the list follow AC1 as written, newest first over both places, with the README and a test. If the plan's design clearly means otherwise, don't change it: quote the lines in your report.
4. **R1-4 and R1-6 (P3, small):** a late answer of Continue doesn't show on Share or Import; a test for a Codex file whose first line isn't complete yet. Also close the survivor "only one system is read for a folder picked as `\\wsl.localhost\Ubuntu\mnt\c\…`" with a test.
**Not yours:** R1-3 (names): it is solved when 1k5ntzu0v9x's name rule is joined.

## Do
- RED then GREEN per item, with the reviewer's probe as the first RED where there is one; one mutant each that puts the bug back (`-overlay` or a copy, never in the worktree). No approved sentence changes.
- Commits `fix(1k5ntzu0v99): …` / `test(1k5ntzu0v99): …`; identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never CLAUDE.md; no `.github/`.
- **Gates on the final head:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over your commits, all page tests, every changed test and AC1 to AC7 alone by exact name; then the full `make check` and the full `./chatupload` end-to-end run with `-race`, Chrome and one ClickHouse/MongoDB pair, one after the other.
- **Load:** heavy steps only as `flock ~/.cache/ctxsw-heavy.lock bash -c '/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh && <command>'` (three verifiers use the same lock: at most about 15 minutes each time; the full runs may take longer), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. **A live run is on Justin's screen and has priority:** the gate closes while it works. Don't create the QUIET file yourself while `evidence/ctxsw-batch1/SCREEN` exists. A test that fails only under load is run again alone and named in the report.
- Test files in memory: `TMPDIR=/tmp/v99g`, `GOTMPDIR` in `~/.cache/v99-g/`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`. Containers `v99g-*`, removed with `docker rm -fv`. Nothing native on Windows.

## Skills (load all, and say so)
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `systematic-debugging`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Never push, open a PR or post. Never touch the live server, Justin's real `~/.claude`/`~/.codex`, his chats or his Leorna app. Justin sleeps: he can't answer; make the small reversible choice and list it. Blender and programs you didn't start: never touch them. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status: ready-for-review, head, commits[], fixed[{finding, test, red, green, mutant}], disputed[], choices[], gates[{name, exit}], ac_status[], live[{ac, what still needs a live check}], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
