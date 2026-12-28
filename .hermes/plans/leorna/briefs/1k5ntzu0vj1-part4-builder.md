# BUILDER brief: 1k5ntzu0vj1 part 4, the known small bugs (leorna-client), Mini pipeline

**Role:** BUILDER, fresh. Paths under `/home/justin/.hermes/plans/leorna/`.
**Contract, read-only:** `evidence/1k5ntzu0vj1/part4/plan-approved.md` (frozen). Justin said "Go start jt" to it on 2026-12-28, AC33 to AC44 with Q1 A and Q2 A. The amendments of older criteria are installed (`evidence/1k5ntzu0vj1/part4/amendments/old-new.diff`). `part4/planner/probes/prototype.patch` is a sketch, not code to commit.
**Where:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined`, branch `feat/1k5ntzu13x7-mac-joined`, from `893049328d96e048e0b452be4d9fe147ed6aa3ae`. Only you write there. Never `main`, no rebase, **no push** (this branch is on GitHub for the CTO to review; new pushes need Justin's word), nothing under `.github/`.
**Your evidence:** `evidence/1k5ntzu0vj1/part4/builder/`.

## FIRST: memory on the PC (2026-12-28 14:30)
Windows has under 1 GB of memory left because a program of Justin's (SignalRgb, 25 GB) leaks; he is asked to quit it, we never stop it. Until Windows has **10 GB of commit free**, do only light work: read, write tests and code, `gofmt`, one package's named tests at a time with `-p=1` under a 2 GB cap. No whole suites, no -race, no `make check`, no containers, no Chrome, no Windows builds. Look with one short `powershell.exe` call (Win32_OperatingSystem, FreeVirtualMemory) at most every 10 minutes, tell "main" once when only heavy work is left, and take the heavy steps as soon as there is room.

## Do
Tasks 1 to 8 of the plan in that order, one commit each, one line to "main" per commit. First per task: the new test red on the base for its own reason, then the smallest code.
- Sentences and values in tests are literals from the plan, never product constants; every sentence of a criterion is held by that criterion's own cited test (`words.md`: sentence, subtest, line). One break per clause, K21 to K41, killed at its line in the cited test alone, control first.
- An approved older test that goes red beyond the plan's table: tell "main" before you touch it.
- **Task 1 is privacy:** the test counts every request to the server by path while uploads are paused, switched off by the company and not chosen, with a private chat in each state; both older promises (a helper thread's old copy goes; a private chat's old copy is reported) are shown to hold in the first round with uploads on.
- **Task 5 touches the Windows registry:** first the small try that the test's writes really land in a made-up place; Justin's own entries equal before and after (`win-state.py`), and never delete a registered entry of his real app outside the approved live run.
- Mac files: change by reading, check with vet. No real Mac work.
- The CTO's guide last, as its own commit, only the lines the plan names plus the new code head and the state of the rows cured; nothing private in it.
- At the end on one head: the cited tests of AC33 to AC44 and of every criterion under "Which stories are judged again" by exact name with -race, all packages, page tests, lint, vet for Linux, Windows and macOS, gitleaks, authors, whole `make check` (own turn). Pictures as the plan names them, result only, each looked at.
- Then build the Windows app and tool and the Ubuntu tool of that head as in `evidence/ctxsw-live-final/RUN.md` (builds), into new folders beside the old ones, with sha256. Don't open them.
- `live-steps.md`: L1 (changed) to L13 ready to run by a fresh agent, with the exact lines, and the server on this PC with its made-up certificate: how it is made, trusted and removed again. Prepare only; trusting it waits for Justin at the live run.

## How
**Skills (load all, say so):** `leorna` (BUILDER; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard`, `git-commit-rules`. Read `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md` and `leorna/references/gates.md` before you start.
**The sections "Load on the PC", "Tools and privacy" and "Commits" of `briefs/1k5ntzu0vj1-part3-builder.md` hold word for word**, with scratch `~/.cache/p4x/` and `TMPDIR=/tmp/p4x`. A tester for Codex 0.180.0 works beside you (`~/.cache/c180/`): one queue for heavy steps.
## Return
`{status: ready-for-review, head, commits[], ac_status[{ac, status, test, picture}], breaks{killed, of}, older_tests_changed[], gates[], builds[{path, sha256}], deviations[], follow_ups[], skill_lessons[{skill, lesson, evidence, enforce}]}`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
