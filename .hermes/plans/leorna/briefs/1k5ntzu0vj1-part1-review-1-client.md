# REVIEWER brief, round 1 (full): 1k5ntzu0vj1 part 1, small fixes that stop a wrong switch — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing. **Model:** Opus 5.6, effort high. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part1/review-1/` and your scratch `~/.cache/rvj1/` (`TMPDIR=/tmp/rvj1`; delete both at the end). Paths below are under `/home/justin/.hermes/plans/leorna/`.

## What to review
Range **`BASE..HEAD`** (your prompt names both commits; BASE is the word-for-word story's head that this part stacks on). Your own detached `git clone --shared` of `/home/justin/Leorna/leorna-client` at HEAD.
- **Contract:** `evidence/1k5ntzu0vj1/part1/plan-approved.md` (AC3, AC12 to AC16) with both `justin-decisions.md`. AC1, 2, 4 to 11 and 17 belong to part 2: not judged.
- **History:** `evidence/1k5ntzu0vj1/part1/builder/` (`gates/`, `mutants/`, `native/`, `live-steps.md`), the live run on the product code of this head: `evidence/ctxsw-live-joined-2/part-b.md` (test files changed after it, no product file: check that).

## Look at: a wrong chat, a lost message, a window opened twice, a command that can't run
- **"A chat is as new as its last message" (AC16):** the reader of the last message's time: a file that is being written, a last line cut off, no time at all, a time in the future, a clock change, time zones, a last line that is no message (a mode line, a helper thread), very big files (cost: is the whole file read for every chat in a list?), Windows, Ubuntu from Windows and Linux; ties; the order in every list and for every caller (`switch`, `private`, Continue, Share, the hook's offer, limit offers). An old chat must never win, and a chat of another folder never appears.
- **Enter picks nothing (AC12):** each question Leorna asks, with one and with several possible chats, input that ends (Ctrl+D, a closed window), no terminal at all, letters, 0, too big a number, spaces; the hook's record that is old, of another terminal or of a finished chat.
- **Codex with his model and level (AC3):** values from a chat file that a command line could run or that Codex refuses (quotes, `$()`, `&`, `%`, line breaks, very long); a model that no longer exists; helper threads and Leorna copies as the source of the values.
- **The command and the program are the same one (AC13):** Windows with the native Claude Code, the npm one, both, `.exe`, `.cmd`, `.ps1`, folders with spaces, apostrophes, `&` and `%`; PowerShell quoting; an updated tool between showing and running; Ubuntu and Linux.
- **An offer is used up only when the copy exists (AC14):** double clicks, two windows, a window closed at each step, the app stopped in between, clock back, "Not now" in between, the 2-minute limit and its edge; the same chat offered twice; a second notification.
- **Known find of the live run, being looked at (don't hunt for it for long):** for 8 minutes the card in the app showed no new offers although they were in the file. If you see the cause in the code, say so.
- **The long-chat sentence (AC15)** is true in all four endings, in the numbers too.
- **Tests:** each AC's own test fails for the stated reason on BASE; expected values are literals of the plan; nothing passes because it is skipped. No test opens the default chat folders. Rerun at least 12 of the builder's mutants of your choice and at least 10 of your own on the points above.
- **Merges in the range:** both sides' meaning is kept.
- **Not findings:** what `part1/follow-ups.md`, card 1k5ntzu0vgd (Codex chats that went back) or 1k5ntzu0vgc cover; small wording. Justin wants no new cards: small finds are P3.
- **Gates** in your clone: `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over the range, page tests, AC3 and AC12 to AC16 by exact name. Full `make check` and the end-to-end run were done on this head: open `builder/gates/` and confirm them (exit, date, head, names against counts), don't rerun them. Nothing native on Windows while `evidence/ctxsw-batch1/SCREEN` exists.

## Load
Several agents share this PC. Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check mutants first (`gates.md`, go/types tool). `GOTMPDIR=~/.cache/rvj1/t`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`. Every test program and probe gets an empty HOME of its own. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH.

## Skills (load each one in full, say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `security-best-practices`, `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. `review-1/review.json`: `{"round": 1, "scope": "full", "from": "<BASE>", "head": "<HEAD>", "findings": [{"id": "R1-n","severity","file_line","claim","scenario"}]}` with full commit ids; empty when clean; P0 to P2 need a concrete real-use scenario or a test that can't fail. `feature-dispatch/references/review-loop.md` has the format and severities and wins if this line differs.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone> --base <BASE> /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part1`; quote its last line.
3. Return `{verdict, ac_status[], findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`; live parts `not_run`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), his Leorna app or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
**skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
