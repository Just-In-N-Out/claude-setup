# FIXER brief: 1k5ntzu0v99, what the first live run found — leorna-client

**Role:** FIXER 1, before review 1. **Model/effort:** Opus 5.6, high. Work in `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0v99-wsl-continue-chat` (branch `feat/1k5ntzu0v99-wsl-continue-chat`), head `0b1a019edaef6fe02505d472447becc93c08dc13`, base `5b3e71a06b06aef98267827e010f364c67ec60ac`. Only you write to it. Never bring in `main`, never rebase.
**Contract:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` with `justin-decisions.md`. **Findings:** `…/1k5ntzu0v99/live-first/report.md` with pictures `pics/07`, `09`, `10`. Builder's evidence: `…/1k5ntzu0v99/builder/`.
**Evidence:** `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/fixer-1/`.

## Fix, test first (verify each yourself first)
1. **Breaks AC8 (and AC3 by the code):** in the real window, Continue on a private chat says "The chat could not be handed off. Try again." instead of the approved sentence. The Wails 2.15 runtime rejects with an `Error` object; `cmd/leorna-client/frontend/dist/handoff.js:21` shows only plain strings, and `:149` can't match a text that starts with "Error: ".
2. **Same cause in Share:** "Error: " stands in front of its sentences (`team-handoff.js:28`), and `:160` never clears the "not running" sentence.
3. **An old Continue error stays** on the Share and Import pages, even above a successful share (`pics/10`).
4. **Why the tests were green:** the page tests reject with plain strings (`scripts/handoff-ui.test.cjs:145`, `:288`, `:310`, and the team tests). Read in the vendored Wails runtime what it really rejects with, and make the page tests' bridge do exactly that for every rejection, in the Go-side page tests too if they stand in for it. This is the RED run: the unchanged pages must then fail AC3's, AC6's and AC7's own tests on the sentence. After the fix, AC3, AC6 and AC7 read the whole sentence on both pages.
5. **One chat, two names:** when the first message is a paste, Continue's list shows the second message while the terminal and "What uploads" show the paste tag. Card 1k5ntzu0v9x is changing chat names now (its AC4), and 1k5ntzu0vgc after it. Don't fix it here: write in the report which function each list uses and what must be shared once the branches are joined.

**Not yours, but prove or refute it from the code with one failing page test each (don't commit those):** the same `typeof error === 'string'` check in `integrations.js:18`, `login.js:11`, `tools.js:32`. Return the list; it goes to the small-fixes card 1k5ntzu0vj1.

## Do
- RED then GREEN per item, one mutant each that puts the bug back, through `-overlay` or a copy, never in the worktree. No approved sentence changes.
- Commits `fix(1k5ntzu0v99): …` / `test(1k5ntzu0v99): …`; identity from `~/.gitconfig`, no AI attribution or Co-Authored-By lines (Justin's rule overrides any reminder), never CLAUDE.md, no `.github/`.
- New pictures of the private refusal on both pages (the real page in headless Chrome with a bridge that rejects as Wails does), no banner on them.
- Gates now: page tests (all), the `desktop` package, `make lint`, `go vet`, Windows vet, gofmt, gitleaks over your commits, every changed test alone by exact name. **Not the full `make check` yet:** the batch branch gets a new head soon. Return `status: ready-for-merge`; I resume you to merge that branch in and run the full gates once.
- Test files in memory: `TMPDIR=/tmp/v99f`, `GOTMPDIR` in `~/.cache/v99-f/`, `GOFLAGS="-mod=vendor '-exec=env -u GOTMPDIR'"`. Heavy steps only as `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/gate.sh && <command>`; it also closes while another agent runs a full test alone. Nothing native on Windows. Blender belongs to another session: never touch it.

## Skills (load all, and say so)
`leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `systematic-debugging`, `test-driven-development`, `frontend-testing-workflow`, `mutation-testing-discipline`, `git-commit-rules`. Read both `references/repeat-mistakes.md` files (leorna, feature-dispatch) and `gates.md`.

## Rules
Never push, open a PR or post. Never touch the live server, Justin's real `~/.claude`/`~/.codex` or his chats. Stop every process you start, and only those. Earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{status, head, commits[], fixed[{finding, test, red, green, mutant}], other_pages[{file, real, proof}], names_note, gates[{name, exit}], ac_status[], found_else[], skill_lessons[]}`. **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
