# REVIEWER brief, round 1 (full): 1k5ntzu0v9x, a switched chat is copied word for word — leorna-client

**Role:** fresh, independent REVIEWER, report only. Change no source, commit nothing. **Model:** Opus 5.6, effort high. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/review-1/` and your scratch `~/.cache/r9x1/` (`TMPDIR=/tmp/r9x1`; delete both at the end).

## What to review
The whole story: `d0266371f0e55a5b0b87474860375864b61dadf9..af6784a32e1a781f4959fef7bc8ad4d8b2d57263` (19 commits, 75 files, about 6,000 added lines). Work in your own detached `git clone --shared` of `/home/justin/Leorna/leorna-client` at `af6784a`: the story's worktree is being changed right now (a builder joins it with 1k5ntzu0v99 and closes J1 to J3).
- **Contract:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/plan-approved.md` (AC1 to AC9, AC9 is live) and `justin-decisions.md`.
- **History:** `builder/INVENTORY.md`, `clause-sweep.md`, `mutants.md`, `live-steps.md`; live runs `evidence/ctxsw-live-joined/report.md` (on 4c1f1bc) and `evidence/ctxsw-windows-diagnosis/diagnosis.md` problem 1.

## Look at: this is the main thing Justin wants, so look for a lost, doubled, wrong or invented message
- **Readers (`toolconnector/claudecode`, `toolconnector/codex`):** which lines count as shown; queued messages, pastes, slash commands, `/compact` once and twice, tool calls between sentences, images, a line that is cut off or still being written, messages taken back (before, after and across a summary), forks and side questions, helper threads, a chat written by several tool versions. Compare with real tool files' shapes in the planner's and builder's receipts, not only with the tests.
- **What the AI gets:** the newest part up to 256 KiB plus the newest summary; never an older summary, never a hole; what happens at each limit's exact edge.
- **The copy file:** valid for Claude Code 2.1.310, 2.1.325 and the newest, and Codex 0.164.0 and 0.179.0; links between lines, ids, times, `copyFormat`; a copy switched back and forth many times; an old-format copy.
- **Upload and correction:** a chat an older Leorna uploaded is corrected on the server without a doubled or missing message, also when it stops halfway; positions and counters; taken-back messages.
- **Secrets and privacy:** the secret check runs on every new text path (tool notes, names, summaries, old shares); private and paused chats.
- **What the terminal says** is true: numbers, singular, the 3 seconds, Ctrl+C, `--no-open`.
- **Speed and memory** with a 70 MB file.
- **Tests:** each AC's own test fails for the stated reason on the base; expected values are literals; nothing passes because it is skipped or because both sides use the product's own reader. Rerun at least 12 of the builder's 102 mutants of your choice and at least 8 of your own on the points above.
- **Known, not findings:** the 32 MiB limit in the Ubuntu route, one name function and README (J1 to J3, being fixed), the sentence "you see all of it", the default answer in the list, the command text for PowerShell, offers (card 1k5ntzu0vj1 part 1, approved), Codex chats that went back (card 1k5ntzu0vgd), switching back into the same chat (1k5ntzu0vgc), a switch while the tool is still answering (vj1).
- **Gates** in your clone: `make lint`, `go vet ./...`, Windows vets, gofmt, gitleaks over the range, all page tests, AC1 to AC7 by exact name. The full `make check` and the end-to-end run were done on this head: open `builder/gates/` and `builder/logs/`, confirm they are real (exit, date, head, tally), don't rerun them. AC8 needs the real tools in a scratch home (`/var/tmp/v9x-old-claude/2.1.310` holds the old Claude Code): run it once if a turn is free.

## Load
The PC is short of memory and seven agents share it. Heavy steps only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` (pipeline: `turn.sh bash -c '…'`; 75 = no turn yet: read code meanwhile), at most about 15 minutes a turn, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`.

## Skills to load (say so)
`leorna` (reviewer rules), `requesting-code-review`, `code-review-practice` (report only), `security-best-practices`, `privacy-compliance-guard`, `mutation-testing-discipline`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md` first.

## Output
1. `review-1/review.json`: `{"round": 1, "scope": "full", "from": "d0266371f0e55a5b0b87474860375864b61dadf9", "head": "af6784a32e1a781f4959fef7bc8ad4d8b2d57263", "findings": [...]}` (findings `{"id": "R1-n","severity","file_line","claim","scenario"}`; empty when clean; P0–P2 need a concrete real-use scenario or a test that can't fail). `feature-dispatch/references/review-loop.md` has the format and the severities; it wins if this line differs.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <your clone at af6784a> --base d0266371f0e55a5b0b87474860375864b61dadf9 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x`; quote its last line.
3. Return: `{verdict, ac_status[], findings[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`. AC9 is `not_run`.

## Rules
Never push, post, rebase, or touch the live server, the story branches, Justin's real `~/.claude`/`~/.codex` or chats (never run `claude`/`codex` with the real HOME, not even `--version`), his Leorna app or anything on Windows. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
