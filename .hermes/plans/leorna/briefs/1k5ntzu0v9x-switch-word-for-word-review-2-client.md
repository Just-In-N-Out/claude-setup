# REVIEWER brief, round 2 (full): 1k5ntzu0v9x, a switched chat is copied word for word — leorna-client

**Role:** fresh, independent REVIEWER, report only. **Model:** Opus 5.6, effort high. Write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/review-2/` and your scratch `~/.cache/r9x2/` (`TMPDIR=/tmp/r9x2`; delete both at the end).
**Range:** the whole story on the joined branch, **`3f217e229fbaa36876336169026d2ca54f705147..HEAD`** (your prompt names HEAD; 3f217e2 is card 1k5ntzu0v99, reviewed clean). Your own detached `git clone --shared` at HEAD.

**Everything in `/home/justin/.hermes/plans/leorna/briefs/1k5ntzu0v9x-switch-word-for-word-review-1-client.md` applies** (contract, what to look at, tests, load, skills, output, rules) with these changes:
- `review.json` has `"round": 2`, `"from": "3f217e229fbaa36876336169026d2ca54f705147"`, your HEAD, ids `R2-n`; self-check with `--base 3f217e2…`.
- **Read first:** `review-1/review.json`, `fixer-1/` (report, the table of every kind of line and every origin, `later-changes.md` beside it), `builder-join/`, and the live runs `evidence/ctxsw-live-joined-2/part-a.md` and `part-b.md`.
- **Decided since:** a plan the person accepted, sent back or left with Esc is in the copy at its place, as a message of the AI, with the words the person typed; every other tool step stays out. Messages from other agents, also queued ones, are never the person's. Files over 32 MiB work in every route (J1 to J3 are done: judge them now).
- **Start from the fixer's table of kinds and origins:** for each row, does the code do what the row says, for both tools, in the reader, the terminal copy, Continue, Share, Import and the correction on the server? Look for a kind that no row names: the tools' own newest versions are installed in scratch homes (`gates.md`); compare with what the tool itself draws when it opens the chat.
- **A plan twice or lost:** plan mode left and entered again, a plan edited by the person before accepting, two plans in one chat, a plan before and after a summary, a plan in a chat another agent started, "clear context", Codex's `Plan` items, a cut-off file in the middle of a plan.
- **The merge with card 1k5ntzu0v99:** every route into and out of Ubuntu uses the same reader, limit and names.
- Rerun at least 12 mutants of fixer 1's and at least 10 of your own. The full `make check` and end-to-end run on HEAD are in `fixer-1/gates/`: confirm them, don't rerun.
- Load as in this newer rule: heavy steps with `TURN_WAIT=10800 …/turn.sh` in a background run, one waiter at a time, many small jobs in one turn of about 10 minutes, type-check mutants first (`gates.md`), every test program with an empty HOME of its own. Nothing native on Windows while `evidence/ctxsw-batch1/SCREEN` exists.
- Justin wants no new cards: small finds are P3.
