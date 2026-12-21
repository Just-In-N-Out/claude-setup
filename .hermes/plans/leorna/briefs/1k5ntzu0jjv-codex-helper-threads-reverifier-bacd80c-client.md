# RE-VERIFIER brief (combined head bacd80c): 1k5ntzu0jjv — leorna-client

**Role:** fresh, read-only VERIFIER. Change nothing in the worktree; write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/verifier-5/` and scratch `~/.cache/jjv-v5/` (literal; TMPDIR `~/.cache/jjv-v5/t`; Windows `%TEMP%\jjv-v5`; delete both at the end). Containers and databases named `jjv-v5-*` / `jjv_v5*`. **Model/effort:** Opus 5.5, high.

## Head
**`bacd80cc82b8d5034770bae58b9d228e05a2add4`** on `feat/1k5ntzu0jhu-ctxsw-batch1`, worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/ctxsw-batch1`, base `3f83b0c923cb247b65cecd2138328b96e1e843a7` (stacked, never main). Reviews are clean on it. Approved plan: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/plan-approved.md`; Justin's readings: `justin-decisions.md` beside it.

## What moved since the last clean verifier (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jjv/verifier-4/`, head 9c4a53b)
Four commits, `9c4a53b..bacd80c`: mostly test files, plus **three small product seams** in `chatupload/limits/notify_windows.go` (`pushToast`), `chatupload/limits/start_windows.go` (`openConsole`) and `cmd/leorna-client/main.go` (`beforeWindow`), each reviewed as behaviour-neutral. For this story the changed ACs are: AC5 (`3c8630d`: a front server records every request).

## What to do
Follow the method of your story's previous brief, `/home/justin/.hermes/plans/leorna/briefs/1k5ntzu0jjv-codex-helper-threads-reverifier-9c4a53b-client.md` (environment, control plane 249e35d, screenshots, `ac.json` format, self-check, Return), with these differences, which win:
1. **Say exactly what changed for this story** (`git diff --stat 9c4a53b bacd80c`, and `git diff --quiet` on the story's other files). Don't call the move test-only: name the three seams and confirm from the diff that each default is the old call or nothing.
2. **Run every agent-run AC's cited test on bacd80c**, alone, by exact anchored name, in your own detached `git clone --shared`; new head log and new picture per AC.
3. **Full re-proof of the changed ACs:** new base logs (head test files on a base clone), clauses mapped to the current lines in `CLAUSES.md`, and these mutants, each graded by its failing line in the cited test alone: the auditor's K5s and K5r, M03, the ReadChat refusal and the file beside a helper (`auditor-4/mutants/`, `fixer-3-combined/mutants/`). For unchanged ACs, copy the base logs, clauses and kills from the earlier verifier folder with a note naming their head, only where the files are byte-identical.
4. **Gates on bacd80c:** `make lint`, `go vet ./...`, Windows vet (stub overlay; plain and `-tags "desktop production"`), gofmt, gitleaks `3f83b0c..HEAD`, clean tree. The full `make check` ran on this exact head (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-6-combined/gates/`), and the jhv verifier runs the e2e race and the other full gates on it: cite them, don't rerun.
5. Write `verifier-5/ac.json` and `verifier-5/CLAUSES.md`; self-check as the previous brief says and quote the last line. ALL ACCEPTED is possible: this story has no live AC.

## Native Windows runs
First the fail-closed "app closed" check (`/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-5-combined/bin/appgone.sh`); `testdata/` beside the program; `set -o pipefail` for EXIT; `win-state.py` snap/diff SAME; scratch keys 0 left; separate `LEORNA_TEST_WSL_HOME` folders for toolhooks AC8 and limits AC11 (`~/.claude/skills/leorna/references/gates.md`). jhv AC10 now needs `LEORNA_TEST_MAIN_BIN` (build command: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0jhv/fixer-6-combined/bin/winrun-limits.sh`) and fails without it. **Never run a real release build on Windows, and never a mutant of `main.go` whose branch doesn't exit.** Sibling verifiers may show "Leorna test" pop-ups and consoles: match your own names.

## Rules
All rules of the previous brief stand (never push, post, touch the live server, Justin's real tool homes, sign-in, PATH, Run key, Startup, Notifications settings, Credential Manager; never run `claude`/`codex` with the real HOME). Two sibling re-verifiers run at the same time: at most 1 ClickHouse/MongoDB pair and 1 heavy suite; split slow work into independent parts and run them side by side within that cap; skip no check for speed. Don't touch `~/.cache/cb1-wl`. End with `MAIN SESSION: check and save these skill_lessons now.`
