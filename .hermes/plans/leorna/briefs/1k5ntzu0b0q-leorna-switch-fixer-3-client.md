# FIXER 3 brief: 1k5ntzu0b0q leorna switch — client, verifier 2 finding V2-F1 (AC7 10-minute window) plus a sweep of every stated number

**Role:** FIXER for Leorna story `1k5ntzu0b0q` (story 3 of 5), client. **Model/effort:** Opus 5.5, high. **Tests only**: change production code only if a test shows the product is actually wrong (then say so and why).

## Finding V2-F1 (P2), verifier 2 at `b4e8dd9` (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/verifier-2/ac.json`, mutants and exact from/to text in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/verifier-2/mutants/` and `mutants/sources/N1-MUTANT.txt`, `N2-MUTANT.txt`)
AC7's clause "when two or more chats of this folder changed in the last **10 minutes** a short numbered list is shown" is not pinned at 10 minutes by `TestAC7SwitchTakesTheNewestChatOfThisFolder`: `recentWindow = 30 * time.Minute` (N1) and `6 * time.Minute` (N2) both pass it; only the sibling `TestLocateListsTheChatsChangedInTheLastTenMinutes` catches them. Fix inside the AC7 test, through the command: one pair at about 3 min and 9m59s (the list of 2 is shown, literal lines) and one pair at about 3 min and 11 min (no list; the newest is taken). Show N1 and N2 pass the old test and fail the new one.

## Sweep, so the next verifier doesn't find another one
1. For **every number** AC1–AC10 state in the approved plan (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/plan-approved.md`: caps, time windows, sizes such as 256 KiB, counts such as "asked once"), mutate the production constant narrower and wider (under the cap, `-overlay`, no file edits) and run each mutant against the cited AC test alone. Where one passes, strengthen that AC test the same way (fixture on both sides of the bound, literal expectations). Record every number, both mutants and the killing line in `TABLE.md`.
2. **AC10:** the plan's "What each test asserts" says the AC10 test covers a malformed result line, but builder mutant M18 (script starts a tool on a malformed result line) passes `TestAC10TheWSLCommandSwitchesThroughTheWindowsProgram`; only `TestWSLScriptStartsNoToolOnAMalformedResult` catches it. Add that case to the AC10 test so it matches the plan's test notes, and show M18 now fails it.
Keep every existing assertion; never weaken one. Don't touch AC4/AC5 beyond what a sweep mutant forces.

## How
1. Load `leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`. Read both `repeat-mistakes.md` files and `~/.claude/skills/leorna/references/gates.md`.
2. Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0q-leorna-switch`, head `b4e8dd9`. Never merge, rebase or bring in `main`. Commits `test(1k5ntzu0b0q): …`; identity from `~/.gitconfig`; no AI attribution lines; no `.github/`; never commit `CLAUDE.md`; `gitleaks dir` changed test files before committing. Stories 4 and 5 are built in other worktrees: never touch them.
3. Gates on the new head: `make check` (e2e variables as in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/fixer-2-client/bin/`; `export` every variable used inside `bash -c`), `make lint audit`, Windows vet with the stub overlay, untagged darwin vet, the vet without Linux-only test files, `gitleaks git --log-opts=55184f9..HEAD`, AC1–AC10 each alone by exact name (AC9 through interop in scratch places), and AC7 three times under load. Control plane from your own `git clone --shared` at `249e35df0cc9fa17e4ac785d1b9f403905632bdb`. Own containers/databases `b0q-f3-*` / `b0q_f3*`, removed at the end; scratch/TMPDIR `~/.cache/b0q-f3/` (literal); Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first, keep `/usr/local/bin` and node. Mutants and heavy runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Stop every process you start.
4. Evidence in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/fixer-3-client/`, with new terminal screenshots for every AC whose test changed (result lines and exit only).

## Rules
- Never push, open a PR, merge or post. Never touch Justin's real tool homes, sign-in, PATH, Run key, Startup folder or Credential Manager (record the Windows state before and after any native run).
- earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
`{name, status: ready-for-next-review|stopped, summary, head, commits[], numbers_swept[{ac, number, narrower, wider, killed_at}], mutants_before_after[], gates[{name, exit}], ac_runs[], shots[], windows_state, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
