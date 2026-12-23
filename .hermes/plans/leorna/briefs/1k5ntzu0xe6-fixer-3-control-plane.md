# FIXER brief 3 (tests and half a sentence, no product code): taking back a share deletes the copy (ClickUp 1k5ntzu0xe6) — leorna-control-plane

**Role:** fresh FIXER. **Model:** Opus 5.6, effort high. Paths under `/home/justin/.hermes/plans/leorna/`.
**Why:** review 3 is clean (`MOVE ON` at 6899815). Before the verifier and the blind check start, the last holes in the tests are closed in one go, so that these two run once. **Contract:** `evidence/1k5ntzu0xe6/plan-approved.md` with `justin-decisions.md`. **Findings:** `evidence/1k5ntzu0xe6/review-3/review.json` (R3-1 to R3-3) with `review-3/logs/`. **Your evidence:** `evidence/1k5ntzu0xe6/fixer-3/`.

## Where
Worktree `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0xe6-revoke-deletes-copy`, branch `feat/1k5ntzu0xe6-revoke-deletes-copy`, head `689981526243ea5ca6265666bbd1923e49f010e9`. Only you write there. Never `main`, never rebase.

## Do
1. **R3-2:** a case in `TestALateShareRequestBringsNothingBack` with a store that fails to delete: the first upload is marked and not yet deleted, the late request answers 404, 0 shares. It fails without `AND deleting_at IS NULL`.
2. **R3-3:** the store of an upload gets its full 10 s (a lower bound that a busy PC cannot turn red: compare the deadline the store receives, not the wall clock). It fails with 5 s.
3. **R3-1:** half a sentence in `internal/knowledge/README.md:120-122`: a repeat that sent the messages again makes a new share. No code change.
4. **The complete table** for AC1 to AC5 and AC7 to AC9 in `fixer-3/pairings.md`: each placeholder, "or", "each" and "every" of the approved words × the values and pairings the AC's own test uses (each store PostgreSQL, ClickHouse, MongoDB; each limit; first cut, last cut, both × 2, 3, 4 bytes; uploaded, continued, summarized; two companies; active, taken back, older than a year; first try, retry). For every hole, the smallest test line; add it when it costs little. The blind check that follows refuses exactly these holes: a mutation that only an uncited sibling test catches counts as a hole.
One commit, `test(1k5ntzu0xe6): …` (the README line may be in it). If a new test shows that the PRODUCT is wrong, stop and tell the main session at once.

## Prove
Each new case fails with its break, named line; `git diff` shows no product file. **Gates on the final head:** gofmt, vet, lint, contract check, gitleaks over your commit, the story tests by name with `-race` and real PostgreSQL (three times, once with `-shuffle=on`), and **plain `make -k check` once** (the verifier needs one green plain run too). A red test: first look at gaps over 9 s in `~/crashlog/linux-<date>.log` during the run and at `sync=` in `docker logs leorna-test-pg`; then rerun that test alone, and report both.

## Load, skills, rules
Everything in `briefs/1k5ntzu0xe6-fixer-2-control-plane.md` under "Load", "Skills" and "Rules" applies, with scratch `~/.cache/xe6f3/`, `TMPDIR=/tmp/xe6f3` (memory: small files only, look at its size after every killed or red run), containers `xe6f3-*`. In every script write folder variables as `"${dir:?}"`. The rehearsal agent works at the same time with `xe6l-*` and `~/.cache/xe6l`: don't touch them.

## Return
`{status, head, commits[], table_holes_closed[], table_holes_left[], breaks, ac_status[], gates[{name, exit}], found_else[], skill_lessons[{skill, lesson, evidence, enforce}]}` (an empty list is normal). End with `MAIN SESSION: check and save these skill_lessons now.`
