# FIXER 1 brief: 1k5ntzu0b0p background chat upload — control plane, review-1 finding R1-1

**Role:** FIXER for Leorna story `1k5ntzu0b0p`, control-plane part. **Model/effort:** Opus 5.5, high.

## The finding to fix (from a fresh review, round 1, at head `539b8b4db9b17e64563611c70486ed963ba5ec1d`)
Full record: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/control-plane/review-1/review.json`, probes `review-1/web_probe_test.go` and `review-1/pg_probe_test.go`, log `review-1/run1.log`.

**R1-1 (P2): a chat delete or expiry purge racing an upload in flight leaves chat text behind.** `internal/web/context_ingest.go:90-145`, `internal/web/context_chat_upload.go:46-58`, `internal/knowledge/retention/service.go:99-106`. An upload resolves the chat (`ResolveOrCreatePrivateSession`, line 98), then writes messages, pack and summary (132-145) with no lock and no re-check. A delete or purge completing in between removes the stores and the owner row first, so the upload's messages land afterwards under the old storage id with no owner row: delete 204, upload 200, messages stay in ClickHouse for good, and the nightly summary job digests them. Second interleaving: the delete finishes between the restart check (line 90) and line 98, so a batch starting past message 0 creates a new chat with no beginning. Scenario: Ada deletes a chat she pasted something private into while the background helper is uploading that chat's newest messages; the server says deleted, yet those messages stay. Reviewer's smallest fix: hold the owner row's lock across the upload's writes (the delete's `SELECT … FOR UPDATE` and the clean-up's mark then wait), or re-check the row after the writes and purge again when it is marked or gone. Choose the safer one that also closes the second interleaving; keep the approved plan's design (D8–D10) and the contract unchanged.

P3s (R1-2…R1-5) are recorded in follow-ups; fix them only if one falls out of the same change for free (R1-2, the clean-up's mark re-checking expiry, may); say which.

## How
1. Load `leorna` (FIXER), `engineering-best-practices`, `receiving-code-review` (verify the finding first: reproduce with the reviewer's probe), `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `privacy-compliance-guard`, `backend-data-migrations`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.
2. Worktree: `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, branch `feat/1k5ntzu0b0p-background-chat-upload`, head `539b8b4`. Never merge, rebase or bring in `main` (stacking rule). Plan (read-only): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md`.
3. Test first: a regression test for each interleaving (turn the reviewer's probe into a real test in the repo; it must fail on `539b8b4` for the stated reason), then the fix, then kill a mutant that removes the lock/re-check. Commits `fix(1k5ntzu0b0p): …`. Identity from `~/.gitconfig`; no AI attribution lines; no `.github/`; never commit `CLAUDE.md`; leave `deploy/local/` alone.
4. Gates on the final head: `make check`, `bash ./scripts/test-module-add.sh`, S1–S8 by name (real Postgres, ClickHouse, MongoDB: your containers named `b0p-f1cp-*`, removed at the end). Host: Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first, keep `/usr/local/bin`; `docker start leorna-test-pg`; scratch/TMPDIR `~/.cache/b0p-f1cp/` (literal). Mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
5. Evidence: `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/fixer-1-cp/` (RED and GREEN logs, gate logs with real exit codes, mutant results). The client builder works in parallel in the client repo against `539b8b4`: don't touch it; report the new head so it can be used later.

## Rules
- Never push, open a PR, merge or post. No server domains, tenant IDs or tokens anywhere.
- Other problems: `found_else`. **skill_lessons:** `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.
- **Runaway memory:** SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).

## Return
`{name, status: ready-for-next-review|stopped, summary, finding_verdicts[{id, valid, fixed, commit, test}], p3_fixed[], head, commits[], gates[{name, exit}], mutants[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
