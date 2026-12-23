# REVIEWER brief, round 2 (full): 1k5ntzu0vge, "Import a teammate chat" works for Ubuntu folders — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/`. Write only into `evidence/1k5ntzu0vge/review-2/` and your scratch `~/.cache/rvge2/` (`TMPDIR=/tmp/rvge2`; delete both at the end).
**Range:** **`04780ecb13fe51e3bef2500d321c4ffab71ed246..HEAD`** (your prompt names HEAD): the whole story on top of the "switching back" branch it stacks on. Your own detached `git clone --shared` of `/home/justin/Leorna/leorna-client` at HEAD.
**Contract:** `evidence/1k5ntzu0vge/plan-approved.md` (AC1 to AC7, all D-decisions) with `justin-decisions.md`. **History:** `builder/`, `builder-2/`, `live-first/report.md` (first live run: every imported chat equal, up to 1,280 messages), `fixer-1/`, `follow-ups.md` (not findings).

## Look hardest at: a wrong, half or doubled chat in Ubuntu, a leak, or an import that hangs or says something untrue
- **What arrives:** the whole share, each message once and in order, in Codex and in Claude Code, long and summarized chats, old-style shares, a second import, an import into a chat the person has written on in; what a slow or broken line, a server that stops, Ctrl+C and a killed program leave behind (whole or nothing, never half).
- **Where it arrives:** only the picked Ubuntu system, the picked folder, that system's tool home; `\\wsl.localhost` and `\\wsl$` in any letter case, a linked folder, a space, a quote and a semicolon in the folder name, `CODEX_HOME`/`CLAUDE_CONFIG_DIR` elsewhere, a tool used in both Windows and Ubuntu, two systems, a stopped or silent system (never started by a look), a link in the way of a file.
- **The command and the note:** nothing of the chat, its title or the share's id on a command line, in a file name, a log or a sentence; quoting for `wsl.exe` and `sh` (try to break out with a folder name); who can read the note, on Windows and in Ubuntu; the note is gone afterwards, old ones after an hour; the words typed twice; someone else's note.
- **May he still read it:** a share taken back, access lost or signed out between the click, the download and each new try: nothing is written, and the sentence is the right one.
- **Fixer 1's part (1806879..HEAD):** the slow line ("The connection is slow. Trying again…"), Ctrl+C at every step, the Windows wording. The merge 1806879 had conflicts in `chatupload/switch.go`, `desktop/handoff.go`, `handoff/share.go` (`fixer-1/merge.md`): is each side's meaning kept, and does nothing of the switch, Share or Continue behave differently now?
- **Known, not findings:** two switches at the same moment can both write into one Claude Code chat (being fixed in the branch below; but say whether an IMPORT can meet the same race), Codex's "2 warnings", the lint line `chatupload/switch_back.go:83`, everything in `follow-ups.md`.
- **Tests:** each AC's own test fails for the stated reason on the base; expected values are literals; nothing passes because it is skipped. **Give the complete table:** each placeholder, "or", "each" and "exactly" of AC1 to AC6 × the values and pairings its own test uses (both tools, both systems, both spellings, Linux folder and drive, both directions), with the smallest test line for each hole. The blind check that follows refuses exactly these, and one complete list now saves several rounds. Rerun at least 12 of the builders' and fixer's breaks and at least 12 of your own.

## Added for round 2 (2026-12-23), head `63e95aa136cb4e65cb33eda17e2655c1c59c9057`
- Round 1's findings are in `evidence/1k5ntzu0vge/review-1/review.json` (one P2, R1-1, nine P3): is each closed, or in `follow-ups.md` with a reason? Judge the head yourself, not the fixer's words.
- **New since round 1:** the closed import window (`command/wsl.go`), the test repairs (`8eb4d0b`, `3bda82a`, `63e95aa`: did any case get weaker or drop out?), and merges from below up to 1k5ntzu0vgc's `4477ecf`. The cards below have their own reviews: read of them only what this story touches and how each merge was resolved.
- **Privacy, hardest:** the copy an import writes, against the rule in `evidence/1k5ntzu0vgc/later-changes.md` (a copy's upload choice is saved before the copy is written). Importing one's own share of a chat that is private now gives a new normal chat: decided, not a finding. Killed right after writing keeps mode 644: known follow-up.
- `evidence/1k5ntzu0vgc/review-2/` is another reviewer's running work: don't open it.

## Gates in your clone
`make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over the range, page tests, AC1 to AC6 by exact name (real servers: own `*_test` database, one pair `rvge2-*`, ClickHouse database created first, `docker rm -fv` at the end). The story's fixer runs `make check` (4 processors) and the whole end-to-end run on this head: don't repeat them. **Write no final `review.json` before the main session tells you both are green**; send a P0 to P2 finding the moment you have it.

## Load
Windows is very short of memory today: read first, few and small runs.
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check breaks first with `evidence/1k5ntzu0vge/builder/tools/scratch/tc/main.go`. `GOTMPDIR=~/.cache/rvge2/t`. Every test program gets an empty HOME: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH.

## Skills (load each one in full, say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `security-best-practices`, `privacy-compliance-guard`, `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. `review-2/review.json`: `{"round": 2, "scope": "full", "from": "04780ecb13fe51e3bef2500d321c4ffab71ed246", "head": "<HEAD>", "findings": [{"id": "R2-n","severity","file_line","claim","scenario"}]}` with full commit ids; empty when clean. P0 to P2 need a concrete real-use scenario or a test that can't fail; small finds are P3 (Justin wants no new cards). `feature-dispatch/references/review-loop.md` has the format and wins if this line differs.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone> --base 04780ecb13fe51e3bef2500d321c4ffab71ed246 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vge`; quote its last line.
3. Return `{verdict, ac_status[], findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`; live parts `not_run`.

## Rules
Never push, post, rebase, or touch a live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), his Leorna app or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
**skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
