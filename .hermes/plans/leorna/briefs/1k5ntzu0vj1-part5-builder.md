# BUILDER brief: 1k5ntzu0vj1 part 5, which Codex chat belongs to this terminal, and seven small review findings (leorna-client), Mini pipeline

**Role:** BUILDER, fresh. Paths under `/home/justin/.hermes/plans/leorna/`.
**Contract, read-only:** `evidence/1k5ntzu0vj1/part5/plan-approved.md` (frozen). Justin said "Go ahead and continue with the plan using your best practices." on 2026-12-28: AC45 to AC53, Q1 A. The amendments of older criteria are installed (`evidence/1k5ntzu0vj1/part5/amendments/old-new.diff`). Probes and the tried cure in `part5/planner/` are a sketch, not code to commit.
**Where:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined`, branch `feat/1k5ntzu13x7-mac-joined`, from `0b5f73c21e250eed24ad1af6c49fca3d223bc24d`. Only you write there. Never `main`, no rebase, **no push** (the CTO reviews this branch on GitHub at an older head; a new push needs Justin's word), nothing under `.github/`.
**Your evidence:** `evidence/1k5ntzu0vj1/part5/builder/`.

## Do
Tasks 1 to 13 of the plan in that order, one commit each, one line to "main" per commit. First per task: the new test red on the base for its own reason, then the smallest code.
- Sentences and values in tests are literals from the plan, never product constants; every sentence of a criterion is held by its own cited test (`words.md`: sentence, subtest, line). One break per clause, K42 to K63 (K54 was never run by the planner), killed at its line in the cited test alone, control first.
- **Task 2:** the made-up chats change first and alone; prove on the base's program that no expected answer moved. An approved older test that goes red beyond the plan's table: tell "main" before you touch it.
- **The rule is D36 and D40, nothing wider.** If a case needs another rule, stop and tell "main". He is asked, never surprised: no everyday case may take another chat silently, and no case that was right without a question before gets one, beyond those the plan names. List any you find.
- **AC49 with the real Codex 0.179.0 and 0.180.0** (`~/.cache/c180/tool179`, `tool`; keep both for the live check) and the installed Claude Code versions, only through `nonet.sh`, `nonet-codex.sh`, `nonet-claude.sh` (after `check`), made-up chats, own HOME, own socket; a scratch folder without "hook" in its name. Never his own three Codex copies.
- Mac files: change by reading, check with vet. The part that is only read for Windows gets a native test where no window opens (`flock ~/.cache/ctxsw-native.lock`, no `evidence/ctxsw-batch1/SCREEN`, `win-state.py` before and after).
- The CTO's guide last, as its own commit; every `path:line` in it read again; nothing private.
- **Every commit that adds a test file:** `make lint` and both foreign vets (`leorna/references/gates.md`), and a big test's row in `scripts/big-tables.txt`, before you go on.
- At the end on one head: the cited tests of AC45 to AC53 and of every criterion under "Which stories are judged again" by exact name with -race, all packages, page tests, lint, vets, gitleaks, authors, whole `make check` (own turn), the older real-tool tests once with 0.180.0. Pictures as the plan names them, result only, each looked at.
- Then the three builds of that head as in part 4 (`part4/builder/tools/`, new folders beside the old ones, sha256). Don't open them.
- **`live-steps.md`:** one paper for the whole live check of parts 3, 4 and 5: copy part 4's `builder/live-steps.md` and `tools/live/` into your folder, put L14 to L22 in, new builds, in an order that needs Justin's screen as short as possible and says at the top which steps need it, which not, and how long each took in a trial or is guessed. Codex 0.180.0 on Windows is among them (own folder, never his).

## How
**Skills (load all, say so):** `leorna` (BUILDER; skip its main fast-forward), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `privacy-compliance-guard`, `git-commit-rules`. Read `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md` and `leorna/references/gates.md` before you start.
**The sections "Load on the PC", "Tools and privacy" and "Commits" of `briefs/1k5ntzu0vj1-part3-builder.md` hold word for word**, with scratch `~/.cache/p5x/` and `TMPDIR=/tmp/p5x`; you are the only heavy job now. Before a heavy step look at Windows once: under 10 GB of commit free or under 15 GB free on drive C, wait and tell "main". Stop only processes whose whole command line names your own folder.
## Return
`{status: ready-for-review, head, commits[], ac_status[{ac, status, test, picture}], breaks{killed, of}, older_tests_changed[], gates[], builds[{path, sha256}], live{needs_screen_minutes, steps}, deviations[], follow_ups[], skill_lessons[{skill, lesson, evidence, enforce}]}`; empty is normal. End with `MAIN SESSION: check and save these skill_lessons now.`
