# FIXER brief 4: 1k5ntzu0v9x, a repeat sends a chat that was made private or deleted in the meantime — leorna-client

**Role:** fresh FIXER. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/`.
**Contract:** `evidence/1k5ntzu0v9x/plan-approved.md` (AC1 to AC9) with `justin-decisions.md`; the private rule of 1k5ntzu0b0u ("It is never uploaded."). **Findings:** `evidence/1k5ntzu0v9x/review-3/review.json` (R3-1 to R3-4), probes and logs in `review-3/proof/` (`.go.txt`), surviving breaks in `review-3/mutants/`. **Your evidence:** `evidence/1k5ntzu0v9x/fixer-4/`.

## Where
Your own new worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v9x-fix4`, branch `feat/1k5ntzu0v9x-switch-word-for-word-fix4`, made from the head of `feat/1k5ntzu0v9x-switch-word-for-word-fix3` (fixer 3: 20d97f6, a test-only commit may follow; take the newest when you start and merge a later one before your gates). Add `CLAUDE.md` nowhere. Never `main`, never rebase.

## Fix (verify each first)
1. **R3-1 (P2, privacy):** whether the chat may be sent is asked once, before the first request; every new try, half and later batch sends without asking again. So a chat marked private, deleted from Leorna, or no longer allowed by the company while a try is failing is still sent.
   - One rule in one place: **before every single request that carries chat text or shares it, on every route a person starts (Upload now, `leorna switch` both ways, Continue, Share, Import where it sends), "still allowed?" is asked again from the current state**, also between two batches of a long chat, between the halves, and before the share request after the upload. A mark made while a request is on its way can't stop that request; say so in a comment, and look at what the server then holds: what does "Keep private" and "Delete from Leorna" do today with a chat of which a part was just uploaded? It must end the same way as without the repeat.
   - What the person sees: the existing sentence of that route for a private or deleted chat; no new words. If a route has none, ask the main session with the exact place.
   - Cost: no extra request to the server per try unless today's check already needs one; the switch must not get slower on a good line.
   - Other permissions with the same shape: signed out (the review says it holds: keep it), uploads turned off by the company, the project no longer the person's, uploads paused. One table in your report: permission, asked where, asked again before each request, test.
2. **R3-3 (P3):** the company-rule question whose answer is cut off in the middle is asked again like any other broken line.
3. **R3-4 (P3):** tests for the seven surviving breaks.
4. **R3-2 (P3):** Continue's 2 minutes for everything against 120 s per call: if a small change makes Continue behave as README says, do it; else a line in `follow-ups.md`.
Tests: the reviewer's four probes with assertions, one per route, plus Continue; each fails when the mark did not take (a probe whose mark was refused proves nothing); the server fake says exactly which requests came after the mark. Real server for one case each of private and deleted. Red first on your base, one break per new clause. Commits `fix(1k5ntzu0v9x): …` / `test(1k5ntzu0v9x): …`.

## Added 2026-12-22, 17:55 (fixer 3 saw it again; Justin's scope rule: what loses a message is fixed now)
**An answer saved before the question it answers goes missing from the copy** (`follow-ups.md`, "first answer missing when saved before its question"). With real Claude Code 2.1.310 and an AI that answers at once, the new chat's file has the answer's line above the question's line; the reader takes that for going back to the start and leaves the answer out. Reproduction: fixer 3's scene in `evidence/1k5ntzu0v9x/fixer-3/` (its message names it). Test first:
- A question that an earlier line already names as its parent never counts as going back. A real going back writes a new id, so none may be hidden: prove it with the rewind cases of AC1 and with the reviewer's 1,500 made-up chats (`review-4/tools/`), extended by this order.
- **Where the answer stands in the copy is decided by what Claude Code itself shows** when that same file is closed and opened again (2.1.310 and 2.1.355, both without internet): the copy equals the screen, also in its order. If Claude Code doesn't show it either, the copy leaves it out and the follow-up is closed with that proof.
- If it takes more than a few lines in the reader, stop and tell the main session. `rules` and `copyFormat` stay unless a copy made before this fix would now be reopened with the loss: then say so before changing them.

## So that it does not come back (Justin, 2026-12-22: "make sure that the agent does not do that same mistake again")
This is the second time this kind of mistake got through, because each fix closed the one path the reviewer had shown. So before you write the fix:
1. List **every place in the client that sends chat text or asks for a share** (`git grep` for the callers, the helper that sends in the background and the usage-limit offer included), and every place where a permission is read once and used later. Not only the routes named above.
2. For the reader: list every rule that takes the ORDER of lines in a tool's file for the order of the talk, in the Claude Code reader and in the Codex reader, and try each with the lines swapped the way a fast answer, a second window or a killed program can leave them.
3. One test guards the whole class: it fails when a new route sends without asking again (for instance a single function every sending goes through, and a test that nothing else calls the server's upload).
Your report has the list: each place or combination, right or wrong today, the test that holds it. A test that would also pass on the old code doesn't count: say for each one what it printed on the old code.

## Load
Heavy steps only as `TURN_WAIT=10800 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh <command>` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. A turn waits about an hour: type-check everything first with `evidence/1k5ntzu0vge/builder/tools/scratch/tc/main.go`. `TMPDIR=/tmp/v9f4`, `GOTMPDIR=~/.cache/v9f4`, both deleted at the end. Every test program gets an empty HOME: `GOFLAGS="-mod=vendor '-exec=/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/empty-home.sh'"`; commit from a shell with the normal HOME. Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH. No busy loops, never `go clean -cache`. Test tools only without internet (`nonet*.sh`), made-up text only.
**Tell the main session the commit id as soon as the fixes' own tests are green** (four branches above need it). **Gates on your final head:** lint, vet, both Windows vets, macOS vet, gofmt, gitleaks and authorship over your commits, page tests, AC1 to AC8 by exact name, `make check`, and the full end-to-end `./chatupload` with `-race` and real servers in one piece (own `*_test` database, one ClickHouse/MongoDB pair `v9f4-*` with the ClickHouse database created first, removed with `docker rm -fv`): this is the full run for the card's final head, so agree with fixer 3 through the main session who runs it. Nothing native on Windows.

## Skills (load all, and say so)
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Identity from `~/.gitconfig`; no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder); never `CLAUDE.md`, no `.github/`. Never push, open a PR or post; no live server; never open Justin's real chats or homes; never run `claude`/`codex` with the real HOME, not even `--version`. Stop only what you start. SIGTERM/143/137/"Killed" may be an earlyoom kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. Small finds go to `evidence/1k5ntzu0v9x/follow-ups.md` (Justin wants no new cards).

## Return
`{status: ready-for-review, head, commits[], permission_table, fixed[{id, test, red, green, breaks}], rejected[], rulings[], ac_status[], gates[{name, exit}], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
