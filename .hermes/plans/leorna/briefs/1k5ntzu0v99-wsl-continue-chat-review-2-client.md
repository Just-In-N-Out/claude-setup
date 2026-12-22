# REVIEWER brief, round 2 (full): 1k5ntzu0v99, Continue and Share find chats inside Ubuntu — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/review-2/` and your scratch `~/.cache/r992/` (literal; `TMPDIR=/tmp/r992`; delete both at the end). **Model:** Opus 5.6, effort high.

## What to review
The whole story: `a8059a6fa69961d73a101463cb227c6e21937704..3f217e229fbaa36876336169026d2ca54f705147` on `feat/1k5ntzu0v99-wsl-continue-chat`, worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v99-wsl-continue-chat`: see `git diff --stat`. The branch started at `5b3e71a` and merged the batch branch in with `572146c`; `a8059a6` is the merge base now, so that range is exactly this story. The batch branch itself has its own review: report something there only if the join causes it.
- **Contract:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` (AC1 to AC8, AC8 is live) and `justin-decisions.md` beside it.
- **History:** builder's evidence `builder/`; the first live run in the real Windows app `live-first/report.md`; what it found was fixed in `c2c1b90`, `7f64c33` and `8f6c52f` (`fixer-1/`).

- **Round 1:** `review-1/review.json` (2 P2, 4 P3); fixed in `1f1799f`, `a36d104`, `3b261d3`, `3f217e2` (`fixer-2/`). Review the whole story again with fresh eyes, then check each round-1 finding on this head by its own probe.

## Look at first (new since round 1)
- **The one-read-at-a-time rule for a WSL system that hangs** (`chatupload/window_wsl.go`): when the hung read ends at last; two systems at once; a system that was slow and not hung (the first read of a cold Ubuntu, a 32 MiB chat on a loaded PC, a `wsl.exe` that needs 30 s and then fails with WSAETIMEDOUT, seen on this PC tonight): is he locked out longer than needed, or told something untrue? Races, with `-race`.
- **`CheckFolder` for every chat** in Continue and Share: a Windows folder and macOS never call WSL; how much it slows a click; the gap between the check and the open.
- **20 chats per tool over both places:** a chat of his that dropped off the list although it is among his newest; ties; a place that answers late or not at all.
- **A late answer kept for the Continue page:** the wrong chat's answer, another folder or tool picked meanwhile, sign-out.

## Look at
- **Reads inside WSL (`chatupload/window_wsl.go`, `sources/sources.go`, `desktop/chats.go`):** what a user-controlled value (distribution name, folder, chat id, file name) can do on the `wsl.exe` command line or in a path; spaces, quotes, `$`, non-ASCII, `..`, links that leave the tool's folder; two distributions, a distribution that isn't the default one, another Linux user; a stopped system is said and **never started**; a system that hangs or answers late; the window stays usable meanwhile; processes and handles are cleaned up.
- **Private chats and paused folders:** refused on every route (Continue, Share, both kinds of folder), in the program and not only in the page, also when the choice changes between the list and the click. Nothing leaves the PC first.
- **Continue (`desktop/handoff.go`, `limits/open_switch.go`):** the terminal opens in the chat's own system and folder with exactly that chat; the older path for Windows and macOS chats is unchanged; what happens when Ubuntu lacks the tool or `leorna`.
- **Share:** the 32 MiB limit, a chat being written while it is read, hidden records, secrets: the same rules as for a Windows chat.
- **The page (`handoff.js`, `team-handoff.js`):** the whole sentence from an Error and from a plain string; a late answer of an earlier click; an old message on another page; text put in as text, never as HTML.
- **Tests:** `scripts/wails-bridge.cjs` really runs the shipped runtime; each AC's own test fails for the stated reason on the base; a compare that reads both sides with the product's own helper; anything that passes because it is skipped. Rerun at least 10 of the builder's and fixer's mutants of your choice, plus at least 5 of your own on the points above.
- **README:** true on the merged head.
- **Known, already decided, not findings:** two names for a chat that starts with a paste (joined later with 1k5ntzu0v9x's `titleOf`, see fixer 1's names_note), the 32 MiB limit (1k5ntzu0v9x changes it), the same page bug in `integrations.js`, `login.js`, `tools.js` (card 1k5ntzu0vj1), Import for Ubuntu folders (card 1k5ntzu0vge).
- **Gates** in your own detached `git clone --shared`: `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks over the range, all page tests. The full `make check` and the end-to-end run were done alone on this head: open `fixer-2/gates-3f217e2/`, confirm they are real (exit, date, head, tally), don't rerun them. Run AC1 to AC7 yourself by exact name with Chrome.

## Load
The PC is short of memory and other agents share it. Heavy steps only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` (a pipeline: `turn.sh bash -c '…'`; exit 75 = no turn yet, ask again), at most about 15 minutes a turn, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; at most 1 ClickHouse/MongoDB pair and 1 heavy suite. While the gate is closed, read code. `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"` keeps test files in memory. Blender belongs to another session of Justin's: never touch it.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `security-best-practices`, `mutation-testing-discipline`, `frontend-testing-workflow`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. `review-2/review.json`: `{"round": 2, "scope": "full", "from": "a8059a6fa69961d73a101463cb227c6e21937704", "head": "3f217e229fbaa36876336169026d2ca54f705147", "findings": [...]}` (findings `{"id": "R2-n","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario or a test that can't fail). `feature-dispatch/references/review-loop.md` has the format and the severities; it wins if this line differs.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base a8059a6fa69961d73a101463cb227c6e21937704 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99`; quote its last line.
3. Return: `{verdict, ac_status[], findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`. AC8 was seen live on 06d220f (evidence/ctxsw-live-joined/report.md); mark it `not_run` for this head and name what of the four commits needs a new live look.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` (never run `claude`/`codex` with the real HOME, not even `--version`), sign-in, his Leorna app or anything on Windows. No `.github/`. Stop every process you start, and only those. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
