# Review 14 of part 2 of 1k5ntzu0vj1 (small fixes): the cure of review 13, report only

You are a fresh REVIEWER. You change nothing in the repo.
- Worktree (read only; breaks and probes in your own `git clone --shared` under `~/.cache/rp14/`): `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0vj1-part2`, head `c9804c43e7678df0d90c7c132f22879d93be6f6d`. **Range: `07249d60d364a68fca8ed002039117773767d701..c9804c4`**, one commit, four files (`scripts/in-memory.sh`, `scripts/big-rows.py`, two tests of `internal/chattest`): check that first.

**Load with the Skill tool:** `leorna` (reviewer; skip ClickUp and hand-over), `engineering-best-practices`, `requesting-code-review`, `code-review-practice`, `mutation-testing-discipline`, `privacy-compliance-guard`.
**Read first:** in `~/.hermes/plans/leorna/evidence/`: `ctxsw-after-power-cut.md` (load rule 3: 8 processors), `ctxsw-test-gaps-ruling.md` (its newest rule at the top comes first: P0 to P2 only for everyday use, for privacy however rare, or a test that is missing, skipped or can't fail; the rest P3 with scenario and cure), `ctxsw-known-being-fixed.md`; `leorna/references/gates.md`, both `references/repeat-mistakes.md` files (leorna, feature-dispatch).
**Only after your own look at the diff:** `1k5ntzu0vj1/part2/review-13/review.json` with its probes, `builder-3/fast/`, `builder-3/final/github-differences.txt`.

## Look at (very small: about 15 minutes, at most one turn in the queue)
1. **R13-1 cured in the surroundings GitHub has:** `env -i`, an empty HOME, no `-exec`: `t.TempDir()` and `os.MkdirTemp("")` in memory, Go's build files on the disk. The way is a copy of the person's Go settings file with a build folder in it, named by GOENV: is every setting of his kept (proxy, private modules, flags, toolchain), is his own file never written, does GOENV=off or a GOENV of his own hold, a missing or read-only settings file, a path with a space? Does the copy, which can hold a private address, go away at the end and have rights only for him?
2. **Test programs that start Go themselves or read GOENV:** does the new variable change what a test of the product sees or proves?
3. **R13-3 and R13-4** cured: `.IGNORE`, a second `test:` recipe, a TERM to `big-rows.py` alone.
4. **The new test:** can it fail for the right reason, and does it skip with a reason where there is no `/dev/shm` instead of passing silently (GitHub's own computer: would it skip or run there)?
5. `check-github.sh` (in the builder's evidence folder, not in the repo): is it like GitHub now? What stays different and would make the time wrong by a lot?
6. `internal/chattest` once by name with and without -race in clean surroundings; gofmt, vet, lint for what changed.
**Not yours:** the time itself (the builder measures it now), the Mac's `missing()` cure (on another branch), real tools, a live server, a whole `make check`. **Never print the whole environment into a file or a report: it holds this session's token.**
**Report everything you see. Send a P0 or P1 to "main" at once.**

**Load on the PC:** heavy runs only through `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/planner/tools/turn.sh` with `TURN_WAIT=10800`, never `TURN_FIRST` or `TURN_ALONE`, at most one waiting at a time, many small jobs in one turn of about 10 minutes; what you run by hand, compiling and vet too, with `taskset -c 0-7` in front; tests under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` with a short `-timeout` and an empty HOME (`empty-home.sh` in the same folder); start test programs with `env --default-signal=INT,QUIT,HUP`, never under `nohup`. One test program that holds many breaks where you can. Your own databases and containers (`rp14-*`); scratch `~/.cache/rp14/` and `TMPDIR=/tmp/rp14`, deleted at the end; folder variables as `"${dir:?}"`; exit 137, 143 or "Killed": check `journalctl -u earlyoom` first. No commit, no push, nothing changed in the worktree. Never `claude` or `codex`, no live server, no real chats, never `go clean -cache`, never `git stash`. Split slow commands into independent parts and run them side by side when memory allows. Don't end your turn while a run of yours is your only next step.

**Write** `~/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part2/review-14/review.json` in the format of `feature-dispatch/references/review-loop.md` (`"round": 14`, `"scope": "delta"`, `from` `07249d60d364a68fca8ed002039117773767d701`, the head; findings with `id` R14-1…, `severity`, `file_line`, `claim`, `scenario`), with `breaks/`, `probes/`, `logs/` beside it, and run `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo <worktree> --base 1d24be5aff27ed7700692cc22ecabcdb912700ac ~/.hermes/plans/leorna/evidence/1k5ntzu0vj1/part2`; quote its last line. **If you refuse, list everything you know in one go,** with scenario and smallest cure.
**Report:** verdict, findings, each point answered, `ac_status[]` for the ACs run, breaks asked and graded, what you left behind, `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal; never edit skills yourself). Never push, post or commit. End with: `MAIN SESSION: check and save these skill_lessons now.`





