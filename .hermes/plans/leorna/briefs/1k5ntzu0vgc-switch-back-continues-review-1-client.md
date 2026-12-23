# REVIEWER brief, round 1 (full): 1k5ntzu0vgc, switching back continues your own chat — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/`. Write only into `evidence/1k5ntzu0vgc/review-1/` and your scratch `~/.cache/rvgc1/` (`TMPDIR=/tmp/rvgc1`; delete both at the end).
**Range:** **`78b31d079af058deb3824e79e9e4a9eeb30f7bb1..HEAD`** (your prompt names HEAD): the whole story on top of the "went back in Codex" branch it stacks on. Your own detached `git clone --shared` of `/home/justin/Leorna/leorna-client` at HEAD.
**Contract:** `evidence/1k5ntzu0vgc/plan-approved.md` (AC1 to AC8, all D-decisions) with `justin-decisions.md`. **History:** `planner/`, `builder/`, `builder-2/` (its tests, breaks, `live-steps.md`), `live-first/report.md` (first live run), `follow-ups.md` (not findings).

## Look hardest at: this story WRITES INTO a person's own Claude Code chat. A damaged, lost, doubled or misplaced message is the worst outcome of the whole feature
- **His file:** the old bytes never change, whatever happens (killed at any instant, disk full, the tool writes at the same moment, the file is replaced, cut, moved, compacted, a link, on the `\\wsl.localhost` share); every added line is one Claude Code itself could have written (ids, parents, dates, folder, version, order), so Claude Code opens it, shows it, resumes it, rewinds in it, compacts it and sends it to the AI whole. Real Claude Code decides, not the reader.
- **Two at once** (found by the live run, fixed with one lock per chat file): two switches, the app's Continue, the usage-limit offer, an import, the background helper, a tool that opens the chat in the middle; a lock of a killed program; a lock across Ubuntu and Windows on the same file; the slower one's wait, its sentence, and that no second copy appears. Also the two finds of the same kind: two making the same new chat, and words written into a brand-new chat before Leorna read it back.
- **When it must NOT add:** he wrote in both chats, went back in the one or the other, compacted, renamed or moved the folder, the copy was made by an older Leorna, the chat is a fork, another chat's copy, the tool's window is still open (the approved question and each answer): the plan's D7 table row by row, the sentence on the screen and the file on the disk say the same.
- **After many rounds:** the list of messages equals what he saw in each tool, in order; the server holds exactly two chats and each list once; What uploads and the lists show what the plan says; private in one of the two chats is kept for what crosses over (AC on private, the retry rule comes later from below).
- **A chat Codex made is never written into** (Q1 A), and a chat where he wrote in both tools stays as it is and a new one is made (Q2 A).
- **Merges** (4a263ef and earlier): both sides' meaning kept.
- **Tests:** each AC's own test fails for the stated reason on the base; expected values are literals; nothing passes because it is skipped. **Give the complete table:** each placeholder, "or", "each" and "exactly" of AC1 to AC7 × the values and pairings its own test uses (both tools, both directions, on this computer and inside Ubuntu, each stop), with the smallest test line for each hole; the blind check that follows refuses exactly these. Rerun at least 15 of the builder's breaks and at least 15 of your own, most of them in the writing and the lock.

## Gates in your clone
`make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over the range, page tests, AC1 to AC6 by exact name and AC7 with the real tools (real servers: own `*_test` database, one pair `rvgc1-*`, ClickHouse database created first, `docker rm -fv` at the end); real tools, where you use them, only without internet (`nonet*.sh` in `evidence/1k5ntzu0vgc/planner/tools/`; made-up text). `make check` and the full end-to-end run come later, after more merges from below: name them as open, don't run them. Nothing native on Windows.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check breaks first with `evidence/1k5ntzu0vge/builder/tools/scratch/tc/main.go`. `GOTMPDIR=~/.cache/rvgc1/t`. Every test program gets an empty HOME: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH.

## Skills (load each one in full, say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `security-best-practices`, `privacy-compliance-guard`, `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. `review-1/review.json`: `{"round": 1, "scope": "full", "from": "78b31d079af058deb3824e79e9e4a9eeb30f7bb1", "head": "<HEAD>", "findings": [{"id": "R1-n","severity","file_line","claim","scenario"}]}` with full commit ids; empty when clean. P0 to P2 need a concrete real-use scenario or a test that can't fail; small finds are P3 (Justin wants no new cards). `feature-dispatch/references/review-loop.md` has the format and wins if this line differs.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone> --base 78b31d079af058deb3824e79e9e4a9eeb30f7bb1 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc`; quote its last line.
3. Return `{verdict, ac_status[], findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`; live parts `not_run`.

## Rules
Never push, post, rebase, or touch a live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), his Leorna app or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
**skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
**Save the complete table as `pairings.md` in your review folder too; the fixer works from the file.**
