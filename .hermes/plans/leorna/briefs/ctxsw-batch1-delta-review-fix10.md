# REVIEWER brief (short delta, combined batch head): two page fixes and the last strict tests after 908ba7d — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing; write only into the three review folders below and your scratch `~/.cache/dr16/` (`TMPDIR=/tmp/dr16`; delete both at the end). **Model:** Opus 5.6, effort high. All paths under `/home/justin/.hermes/plans/leorna/`.

## What to review
**`908ba7d4c12f8189d00ab699256bd65e45d888ff..HEAD`** (your prompt names HEAD) on `feat/1k5ntzu0jhu-ctxsw-batch1-fix10`, story base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Your own detached `git clone --shared` of `/home/justin/Leorna/leorna-client` at HEAD.
- **Product code, two page fixes:** `cf0ec92` (What uploads page, `chat-upload.js`: an answer asked for before a click no longer overwrites what the click saved) and `de45ab1` (usage-limit card, `limit-offers.js`: the same fault). Nothing else may change product code: check that.
- **Tests:** the gaps the verifiers named in jjv (AC1, AC2, AC3, AC6, AC8), jhu (AC1, AC3, AC4) and jhv (AC8, AC9), and a hang in `chatupload/e2e_harness_test.go`.
- Fixer: `briefs/ctxsw-batch1-fixer-10-combined.md`, `evidence/ctxsw-batch1/fixer-10/`. The verifiers' lists: `evidence/1k5ntzu0jjv/verifier-7/`, `evidence/1k5ntzu0jhu/verifier-6/`, `evidence/1k5ntzu0jhv/verifier-6/`. Contracts: `evidence/<id>/plan-approved.md` with `justin-decisions.md` and `later-changes.md`; for cf0ec92 the plan of 1k5ntzu0b0u.

## Look at
1. **The page fixes:** two clicks quickly, a click while an answer is on its way, an answer that fails, answers in the wrong order, the page hidden and shown again, two windows of the app, the click itself refused by the program: does the page end with what is really stored, every time? Does it ever stay old for good because an answer was dropped? The same pattern in the other pages' scripts (`grep` for the same shape): name it, P3 unless a person hits it.
2. **The tests:** each new assertion says what the approved plan says, with literals; none got weaker or vanished; each place × each state has its case (this computer and inside WSL; answered, partly, leftover). Rerun at least 12 of the fixer's breaks (all of the page fixes') and at least 8 of your own, graded by the named line.
3. **The harness:** a server that can't start ends the test at once, and a normal stop still works.
**Gates** in your clone: `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over the range, page tests, the changed criteria tests alone by exact name. `make check` and the full end-to-end run: confirm the fixer's logs on HEAD (exit, date, names against counts); run them only if they are missing.
A P0–P2 needs a concrete real-use scenario or a test that can't fail; anything else is P3. Justin wants no new cards.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, everything in one or two turns, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. One ClickHouse/MongoDB pair (`dr16-*`), removed with `docker rm -fv`. Every test program gets an empty HOME: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. Real tools only without internet (`nonet*.sh`). Nothing native on Windows, no window.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. Three review files, each `{"round": N, "scope": "delta", "from": "908ba7d4c12f8189d00ab699256bd65e45d888ff", "head": "<HEAD>", "findings": [...]}` (`feature-dispatch/references/review-loop.md` has the format): `evidence/1k5ntzu0jhu/review-16/` (N 16, ids R16-n), `evidence/1k5ntzu0jhv/review-14/` (N 14, R14-n; the offers page fix belongs here), `evidence/1k5ntzu0jjv/review-13/` (N 13, R13-n). A finding on cf0ec92 goes into the jhu file, named as story 0b0u.
2. Self-check for each card: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone> --base 3f83b0c923cb247b65cecd2138328b96e1e843a7 evidence/<id>`; quote the three last lines.
3. Return `{verdict, ac_status[], findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`; live parts `not_run`.

## Rules
Never push, post, rebase, or touch a live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), his Leorna app or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
**skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
