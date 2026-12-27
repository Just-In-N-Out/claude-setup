# Review 3 of 1k5ntzu13x7: THE ONE BRANCH with all 16 context-switching stories; the changes since review 2, report only
STATUS: DRAFT until `<HEAD>` is filled in.

You are a fresh REVIEWER. You change nothing in the repo.
- Worktree (read only; breaks and probes in your own `git clone --shared` under `~/.cache/rm3/`): `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu13x7-mac-joined`, head `<HEAD>`. **Range: `8a1d4c02dd2d7faed527838d1676a5a31f5bbdd8..<HEAD>`.** Expected: fixer 2's commits (tests that stay in their homes, README, `scripts/big-rows.py` on a Mac, the start-at-login test without `XDG_RUNTIME_DIR`, four small points R14-1 to R14-4) and the merges of `feat/1k5ntzu0vj1-part2` up to `c9804c43e7678df0d90c7c132f22879d93be6f6d`, which are reviewed clean on their own branch (reviews 12, 13, 14). **No program code should change: check that first,** anything else is worth a hard look.

**Load with the Skill tool:** `leorna` (reviewer; skip ClickUp and hand-over), `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `mutation-testing-discipline`, `software-security-testing`, `privacy-compliance-guard`.
**Read first:** in `~/.hermes/plans/leorna/evidence/`: `ctxsw-after-power-cut.md` (load rule 3), `ctxsw-test-gaps-ruling.md` (**its newest rule at the top comes first:** P0 to P2 only for everyday use, for privacy however rare, or a test that can't fail; the rest P3 with scenario and cure), `leorna/references/gates.md`, both `references/repeat-mistakes.md` files.
**Then the approved words:** `1k5ntzu13x7/plan-approved.md` (AC1 to AC11), `justin-decisions.md`; for the rules that hold on every system `ctxsw-final/approved-later-words.md`. Only after your own look at the diff: `1k5ntzu13x7/joined-review/review-2/`, `1k5ntzu13x7/joined-fix-2/`, `1k5ntzu0vj1/part2/review-14/`, `follow-ups.md`.

## Look at
1. **The merge:** nothing of either side lost: each merge equals git's own result except where both sides touched a file (`big-rows.py`): both changes there and working. The program code of the 15 stories is the same as on c9804c4 outside the files the Mac work changed (list them), and those are the same as on 8a1d4c0.
2. **Every test of both sides runs in `make test`** on Linux (the three lines, `scripts/big-tables.txt`, the Mac's tables too), and on a Mac nothing is asked that isn't built there; a listed test that vanished on Linux stays red.
3. **Review 2 cured?** R2-1 (no test writes outside its made-up home: run the packages with a second home as `joined-fix-2/tools/decoy.sh` does), R2-2 to R2-4 (the guard script `1k5ntzu13x7-mac-results/m0-guard.sh`: read it line by line once more; can `back` or `done` lose a file of his?), R2-6, R2-7. The MacBook paper as a whole: still safe and followable after the changes.
4. **R14-1 to R14-4** and the start-at-login test: a bad unit file is still refused, with and without `XDG_RUNTIME_DIR`.
5. One break per changed test, control first and last. The changed tests and the Mac card's tests by exact name with -race; vet and type-check for darwin arm64 and amd64, windows, linux; lint, gofmt. The fixer's whole `make check` is read, not repeated. No real tools, no live server.
**Never print the whole environment into a file or a report: it holds this session's token.**
**Report everything you see. Send a P0 or P1 to "main" at once.**

**Load on the PC:** heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, at most one waiting at a time, many small jobs in one turn of about 10 minutes; what you run by hand, compiling and vet too, with `taskset -c 0-7` in front; tests under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. One test program that holds many breaks where you can. Your own databases and containers (`rm3-*`); scratch `~/.cache/rm3/` and `TMPDIR=/tmp/rm3`, deleted at the end; folder variables as `"${dir:?}"`; exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. No commit, no push, nothing changed in the worktree. Never `claude` or `codex`, no live server, no real chats, never `go clean -cache`, never `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

**Write** `~/.hermes/plans/leorna/evidence/1k5ntzu13x7/joined-review/review-3/review.json` in the format of `feature-dispatch/references/review-loop.md` (`"round": 3`, `"scope": "delta"`, `from` `8a1d4c02dd2d7faed527838d1676a5a31f5bbdd8`, the head; findings with `id` R3-1…, `severity`, `file_line`, `claim`, `scenario`), with `breaks/`, `probes/`, `logs/` beside it, and run `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 3a824289faaf29cfa1ea121f4234a9bdc2865ed8 ~/.hermes/plans/leorna/evidence/1k5ntzu13x7/joined-review`; quote its last line. **If you refuse, list everything you know in one go,** with scenario and smallest cure.
**Report:** verdict, findings, each point answered, `ac_status[]` for the ACs run, breaks asked and graded, what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills yourself). Never push, post or commit. End with: `MAIN SESSION: check and save these skill_lessons now.`





