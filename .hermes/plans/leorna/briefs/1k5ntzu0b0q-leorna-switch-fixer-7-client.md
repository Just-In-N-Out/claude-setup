# FIXER 7 brief: 1k5ntzu0b0q leorna switch — client, auditor 3's AC4 gap and a plan-mutant cross-check

**Role:** FIXER for Leorna story `1k5ntzu0b0q` (story 3 of 5), client. **Model/effort:** Opus 5.5, high. Blind auditor 3 (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/auditor-3/ac.json`, `auditor-3/mut/`, `auditor-3/probe/`) accepted AC1–AC3 and AC5–AC10 at `4dd5bd4` and did not accept AC4. `ac-check.sh`: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/ac-check-4dd5bd4.txt`. Test-only; the code is already right. Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/plan-approved.md`.

## AC4 — the download step
AC4 says when the server "answers with an error", nothing is written into Codex and nothing starts. The plan's mutant M10 ("the write happens before the download succeeded") survives `TestAC4WithoutTheServerNothingIsWrittenOrOpened` alone (`auditor-3/mut/a4-M10b-writebeforedownload.log`, EXIT=0): its four cases (offline, 503 on upload, no sign-in, upload off) never reach the download. Only the uncited sibling `TestSwitchUploadsAgainWhenTheServerLostTheChat` kills it.
- Add a fifth case to AC4's test (keep its name): after the upload goes through, `h.network.failNext("/v1/client/context/sessions/"+id, http.StatusServiceUnavailable, "", 1)`; assert exit 1, the whole D4 server line, no new Codex file, no start; then the same command switches. The auditor's probe is ready: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/auditor-3/probe/zz_auditor_probe_test.go`.
- M10b must die in AC4 alone; it must survive the 4dd5bd4 test.

## Plan-mutant cross-check (so this is the last such gap)
Fixer 6's clause sweep was by clause; this gap came from the plan's **mutant list** instead. Go through every mutant the approved plan assigns to an AC (M1–M19 and any others named in the plan's test sections) and run each against **that AC's cited test alone** on the new head. Any that survives (and isn't a documented equivalent) gets an assertion in that AC's test. Write `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/fixer-7-client/PLAN-MUTANTS.md`: mutant → AC → result → kill line.

## How
1. Load `leorna` (FIXER), `engineering-best-practices`, `receiving-code-review`, `test-driven-development`, `mutation-testing-discipline`. Read both `repeat-mistakes.md` files and `gates.md`.
2. Worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0q-leorna-switch`, head `4dd5bd46058d027b0cca8ff61ca70d81a43df689`. Never merge, rebase or bring in `main`. Commits `test(1k5ntzu0b0q): …`; identity from `~/.gitconfig`; no AI attribution lines; no `.github/`; never commit `CLAUDE.md`; `gitleaks dir` changed test files before committing. All mutant receipts run on the **committed** head and record that HEAD.
3. Gates on the new head: `make check` (e2e variables as in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/builder/INVENTORY.md`), `make lint audit` (`go vet` + `make lint` at each commit), `node --test scripts/*-ui.test.cjs`, Windows (plain and `desktop production`) and macOS vet with the stub overlay, vet without Linux-only test files, `gitleaks git --log-opts=55184f9..HEAD`, AC1–AC10 each alone by exact name (AC9 through interop). Control plane: your own `git clone --shared` at `249e35df0cc9fa17e4ac785d1b9f403905632bdb`, built with `env -u GOWORK GOFLAGS= go build ./cmd/control-plane`. Own containers/databases `b0q-f7-*` / `b0q_f7*`, removed at the end with `docker rm -fv`; scratch/TMPDIR `~/.cache/b0q-f7/` (literal); Go 1.27.5 first, keep `/usr/local/bin` and node; `docker start leorna-test-pg`. Mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`; delete your Go cache folder, never `go clean -cache`. Windows-native runs only in scratch places with the Windows state recorded before and after; interop failures under load: rerun alone. Stop every process you start.
4. Evidence in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0q/fixer-7-client/` (PLAN-MUTANTS.md, TABLE.md, mutants, gates), with a new terminal screenshot for AC4.

## Rules
- Never push, open a PR, merge or post. Never touch the live server, Justin's real tool homes, sign-in, PATH, Run key, Startup folder or Credential Manager.
- earlyoom: SIGTERM/143/137/"Killed" may be a kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- **skill_lessons:** `[{skill, lesson, evidence, enforce}]`; never edit skills or memory; empty is normal.

## Return
`{name, status: ready-for-next-review|stopped, summary, head, commits[], clauses_added[], plan_mutants[], gates[{name, exit}], ac_runs[], mutants[], shots[], windows_state, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
