# FIXER brief 5 (tests only, very small): 1k5ntzu0v99, Continue and Share find chats inside Ubuntu — leorna-client

**Role:** fresh FIXER. **Model:** Opus 5.6, effort high. **Tests only, no product file.** Review 4 is clean, but it named four small test gaps of the kind the blind check refuses. Close them now, so that the next check finds nothing. If a case shows that the product is wrong, stop and tell the main session.
**Read:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/review-4/review.json` and its `breaks/TABLE.tsv`, `breaks/page.txt`; contract `plan-approved.md` beside it.
**Where:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v99-wsl-continue-chat`, branch `feat/1k5ntzu0v99-wsl-continue-chat`, head `7b64206cfaab69524c966625ef55c8caebcd3f62`. Evidence: `evidence/1k5ntzu0v99/fixer-5/`. Never `main`, never rebase.

## Add
1. **R4-1**, `scripts/handoff-ui.test.cjs:276`: a list with two chats of one system (`{...wslChats[1],id:wslChats[1].id.replace('@Debian','@Ubuntu'),place:'WSL: Ubuntu'}`), expect its line.
2. **R4-2**, `desktop/wsl_chats_ac_test.go:395`: a fifth row, folder `C:\work\app` with a chat in Ubuntu (`/mnt/c/work/app`); AC6's list of message counts gets its fifth number.
3. **R4-3**, `scripts/handoff-ui.test.cjs:288-304` and `scripts/team-handoff-ui.test.cjs:299`: "the sentence goes away" also with a sentence naming Debian.
4. **AC2, not a finding yet:** its `D:` row with the two tools swapped (Codex in Ubuntu, Claude Code in Debian), so that `r4-debclaude` fails.
Each: the reviewer's break passed before and fails now, graded by the line that names the case; run each changed test three times, once with `-shuffle=on`. Nothing else: no new tests, no renamed cases, no weaker assertion.
Commit `test(1k5ntzu0v99): …`, one commit.

## Load
One turn: `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <script>` in a background run, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; type-check first with `evidence/1k5ntzu0vge/builder/tools/scratch/tc/main.go`; page tests need no turn. `TMPDIR=/tmp/v99f5`, `GOTMPDIR=~/.cache/v99f5`, deleted at the end. Every test program gets an empty HOME: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`; commit from a shell with the normal HOME. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH.
**Gates on the new head, in the same turn:** `make lint`, `go vet ./...`, both Windows vets, gofmt, gitleaks over the commit, authorship, page tests, AC1 to AC4, AC6 and AC7 alone by exact name with `-race`, `make check` once. AC5's files don't change: not needed.

## Skills (load, say so)
`leorna` (fixer rules), `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `git-commit-rules`; both `references/repeat-mistakes.md` files and `gates.md`.
## Rules
Identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder), never `CLAUDE.md`, no `.github/`. Never push or post, no live server, nothing native on Windows, never Justin's real `~/.claude`/`~/.codex`, never `claude`/`codex` with the real HOME. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`.
## Return
`{status, head, commits[], fixed[{case, test, line, breaks}], ac_status[], gates[{name, exit}], differs_on_joined[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
