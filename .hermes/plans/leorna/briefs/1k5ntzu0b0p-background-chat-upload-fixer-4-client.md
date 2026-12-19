# FIXER 4 brief: 1k5ntzu0b0p — client, R4-1 (hand-over watch armed too late)

**Role:** FIXER for Leorna story `1k5ntzu0b0p`, client part. **Model/effort:** Opus 5.5, high. Justin chose "fix" for R4-1 (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/review-4/justin.json`).

## Finding R4-1 (P2), review 4 at `eae6a64ca2637f2c88f76bf43a29dbf161e7d084`
`chatupload/process.go` `run()` reads the program file's identity (`watchProgram` → `os.Stat`, ~line 56) only after `login.FileLock` (~24), `openLog` (~40) and `OpenStore` (~41). If the program file is replaced in that gap (an update or a roll-back, `selfupdate/guard.go:107-117`), the Stat reads the new file, `os.SameFile` stays true and the helper never hands over: it keeps running old code and on Windows keeps the old file locked. Both tests (`chatupload/main_test.go:148-160`, `chatupload/ac_process_test.go:309-322`, i.e. `TestRunHandsOverWhenTheProgramIsReplaced` and `TestAC8HelperHandsOverToTheUpdatedProgram`) take "lock held" as "watch armed", so they flake under load (AC8 2/20). Full evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/review-4/review.json`, `review-4/probes/handover-window/` (overlay A: 300 ms sleep before OpenStore fails both 3/3; overlay B: same sleep with `watchProgram` first passes 3/3).

## Fix
- RED first: a test that makes the gap wide on purpose (e.g. a test hook or a slow store open, whatever fits the code's existing seams) and replaces the file inside it; it must fail on `eae6a64` every time.
- Then the smallest fix: read the identity first in `run()` (before `login.FileLock`), so "lock held" means "watch armed". Keep both existing tests' limits and assertions unchanged. If a second helper loses the lock race, it must still exit as today (check nothing leaks from reading identity early).
- Don't add `/proc/self/exe` comparison unless it is trivially small and cross-platform; if you skip it, put the remaining exec-to-first-Stat window in `found_else` as P3.
- Show the two hand-over tests pass `-race -count=20` while `go test -race ./...` runs beside them, and kill an overlay mutant that moves `watchProgram` back after `OpenStore`.

## How
1. Load `leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`, `systematic-debugging`. Read both `repeat-mistakes.md` files (`~/.claude/skills/leorna/references/`, `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/`).
2. Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, head `eae6a64`. Never merge, rebase or bring in `main`. Commits `fix(1k5ntzu0b0p): …`; identity from `~/.gitconfig`; no AI attribution lines; no `.github/`; never commit `CLAUDE.md`. Check new test files with `gitleaks dir` before committing.
3. Gates on the new head: `make check`, `make lint audit` (golangci-lint 2.14.0, govulncheck 1.7.0), `gitleaks git --log-opts=8170bb8..HEAD`, story-package Windows/darwin vet (with `./handoff/handofftest/`, not `./handoff/...`), AC8 and AC1–AC14 by exact name on head against a control plane from your own `git clone --shared` of `~/Leorna/leorna-control-plane` at `249e35df0cc9fa17e4ac785d1b9f403905632bdb` (e2e env as in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/fixer-3-client/scripts/`). Own containers `b0p-f4cl-*`, removed at the end; scratch/TMPDIR `~/.cache/b0p-f4cl/` (literal); Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first, keep `/usr/local/bin` and node on PATH; `docker start leorna-test-pg`. Mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. If a Windows-native check of the helper's start-up helps (AC8's Windows file lock), run it through WSL interop in scratch places only.
4. Evidence in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/fixer-4-client/`, with a new AC8 terminal screenshot (result lines and exit only).

## Rules
- Never push, open a PR, merge or post. Never touch Justin's real tool homes, sign-in, Run key, Startup folder or Credential Manager (check `cmdkey` count and the Run key before and after any native run).
- earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
`{name, status: ready-for-next-review|stopped, summary, head, commits[], red_test, gates[{name, exit}], ac_runs[], load_runs, mutants[], shots[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
