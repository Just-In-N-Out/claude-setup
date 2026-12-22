# REVIEWER brief, round 1 (full): 1k5ntzu0vgd, Codex chats where the person went back — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/`. Write only into `evidence/1k5ntzu0vgd/review-1/` and your scratch `~/.cache/rvgd1/` (`TMPDIR=/tmp/rvgd1`; delete both at the end).
**Range:** **`c211b0a547096403f8a918d0e5eeaab6c33ca04f..HEAD`** (your prompt names HEAD): the whole story on top of the small-fixes branch it stacks on. Your own detached `git clone --shared` of `/home/justin/Leorna/leorna-client` at HEAD.
**Contract:** `evidence/1k5ntzu0vgd/plan-approved.md` (AC1 to AC6, all D-decisions) with `justin-decisions.md` and `later-changes.md`. **History:** `builder/`, `join/` (`gates/`, `mutants/`, `acs/`, `join-notes.txt`), `live-first/report.md` (first live run, 14 of 14 copies equal), `follow-ups.md` (not findings).

## Look hardest at: a message lost, doubled, wrong, or one that was taken back and still shows
- **Joining the files of one chat:** Codex 0.179.0 writes a new file each time the person goes back. Order, where each part ends, the file still being written, two files with the same start, a part in the archive folder, a moved or renamed folder, a compaction before, at and after the join, going back twice to the same message, to the first message, nothing sent after it, helper threads, an attachment or paste at the join, a chat with 20 parts, a chat over 32 MiB together.
- **Chats Leorna can't join** (first part missing, cut short, changed at the join, `/fork`, the old mark): the exact sentence, no file, nothing sent, nothing opened; and never the opposite: a good chat refused.
- **The server:** taken-back text gone after the next run, numbers only go up, the run after that sends nothing; an upload stopped in the middle; two runs at once; a chat uploaded by an older version; Upload now, Continue, Share, the hook, the limit offer, the Ubuntu window: the same list everywhere.
- **Private and "new chats only":** a mark made with the id of any part covers the whole chat; no part of it is ever sent; `leorna private` and `leorna switch` show a chat with several files as one line (the new rule of 0258c2d in the branch below).
- **The other rules it met in the merges** (d942ae8, d5c37f2 and the earlier ones): words beside a "yes" in Claude Code, plans, the last-message time (AC16 of 1k5ntzu0vj1), slow lines: both sides' meaning is kept.
- **Speed:** what is read per chat for a list (finding 9 of `evidence/ctxsw-live-joined-2/report.md`: a folder with 1.5 GB of chats shows no list): does this story read more than before?
- **Tests:** each AC's own test fails for the stated reason on the base; expected values are literals; nothing passes because it is skipped; each placeholder or "or" in a criterion has two values in its own test. Rerun at least 12 of the builders' breaks and at least 12 of your own.

## Gates in your clone
`make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over the range, page tests, AC1 to AC5 by exact name (real servers: own `*_test` database, one pair `rvgd1-*`, ClickHouse database created first, `docker rm -fv` at the end), AC6 with the real tools only without internet (`nonet*.sh` in `evidence/1k5ntzu0vgc/planner/tools/`; made-up text). `make check` and the full end-to-end run come later, after one more merge from below: name them as open, don't run them. Nothing native on Windows.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check breaks first with `evidence/1k5ntzu0vge/builder/tools/scratch/tc/main.go`. `GOTMPDIR=~/.cache/rvgd1/t`. Every test program gets an empty HOME: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH.

## Skills (load each one in full, say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `privacy-compliance-guard`, `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. `review-1/review.json`: `{"round": 1, "scope": "full", "from": "c211b0a547096403f8a918d0e5eeaab6c33ca04f", "head": "<HEAD>", "findings": [{"id": "R1-n","severity","file_line","claim","scenario"}]}` with full commit ids; empty when clean. P0 to P2 need a concrete real-use scenario or a test that can't fail; small finds are P3 (Justin wants no new cards). `feature-dispatch/references/review-loop.md` has the format and wins if this line differs.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone> --base c211b0a547096403f8a918d0e5eeaab6c33ca04f /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgd`; quote its last line.
3. Return `{verdict, ac_status[], findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`; live parts `not_run`.

## Rules
Never push, post, rebase, or touch a live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), his Leorna app or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
**skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
