# REVIEWER brief, round 3 (one test commit): 1k5ntzu0v99, Continue and Share find chats inside Ubuntu — leorna-client

**Role:** fresh, independent REVIEWER, report only: change no source, commit nothing. **Model:** Opus 5.6, effort high. Expected size: small.
**Range:** `3f217e229fbaa36876336169026d2ca54f705147..019e190d61fc04bc215c1a5327eccec9b1c0b135`: one commit, one file (`desktop/wsl_chats_ac_test.go`, +85/−5). Reviews 1 and 2 cover everything before it. Work in your own detached `git clone --shared` of `/home/justin/Leorna/leorna-client` at 019e190; write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/review-3/` and `~/.cache/r99c/` (`TMPDIR=/tmp/r99c`, both deleted at the end).
**Read:** `evidence/1k5ntzu0v99/plan-approved.md` (AC1, AC2, AC6), `ac-check-3f217e2.txt`, `auditor-1/ac.json`, `fixer-3/` (`breaks/TABLE.tsv`, `gates-019e190/`), all under `/home/justin/.hermes/plans/leorna/`.

## Check
1. Only that test file changed; no older assertion became weaker (the 5 removed lines).
2. Each new case holds the plan's clause: expected values are literals, whole lists are compared, the case can't pass because a chat, a user or a folder of the setup is missing (a control for each).
3. The case "Ubuntu runs but its files never answer": it really hangs in the read, nothing leaks into the next test (a goroutine, a changed wait of 200 ms that stays), and it can't fail by itself on a slow PC (15 s).
4. The case over 32 MiB: time and memory under `-race` (39 s for the whole test: is `make check`'s limit of 600 s for `./desktop` still safe? the last time was about 370 s; read the new time in `gates-019e190/`).
5. Rerun all 11 breaks of the table, and at least 5 of your own, each against its cited test alone, graded by its line. `x1-longfirst` and `x1-copies` were rebuilt by the fixer (`fixer-3/tools/mutate-more.py`): judge whether they are the auditor's breaks.
6. AC1, AC2 and AC6 alone by exact name; `gofmt`, `go vet ./desktop`, gitleaks over the range. The other gates are in `fixer-3/gates-019e190/`: confirm them, don't rerun.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, all in one or two turns, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check first (`gates.md`, go/types tool). `GOTMPDIR=~/.cache/r99c/t`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`. Every test program gets an empty HOME of its own. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Nothing native on Windows.

## Skills (load, say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice`, `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Output
`review-3/review.json`: `{"round": 3, "scope": "fixes", "from": "3f217e229fbaa36876336169026d2ca54f705147", "head": "019e190d61fc04bc215c1a5327eccec9b1c0b135", "findings": [{"id": "R3-n","severity","file_line","claim","scenario"}]}`, empty when clean (`feature-dispatch/references/review-loop.md` has the format and wins if this differs). Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone> --base a8059a6fa69961d73a101463cb227c6e21937704 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99`; quote its last line.
Return `{verdict, ac_status[], findings[], gates[], mutants[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`

## Rules
Never push, post, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME). Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
