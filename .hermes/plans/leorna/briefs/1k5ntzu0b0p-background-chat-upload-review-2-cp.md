# REVIEWER brief, round 2 (full): 1k5ntzu0b0p background chat upload — leorna-control-plane

**Role:** fresh, independent REVIEWER, report only. You never saw the build. Change no source, commit nothing; write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/control-plane/review-2/` and your scratch `~/.cache/b0p-r2cp/` (literal; short real TMPDIR `~/.cache/b0p-r2cp/t`). **Model/effort:** Opus 5.5, high.

## What to review
ClickUp card 1k5ntzu0b0p, "Coding chats upload to Leorna in the background, with secrets removed", control-plane part: incremental upload rules (409 CONTEXT_RESTART, 403 CHAT_UPLOAD_DISABLED, 503 while deleting), a person deleting their uploaded chat (purge across Postgres, ClickHouse, MongoDB for one company), the policy route, one-year retention with a daily clean-up, summaries covering every stored message, the admin "Chat upload" page with the company switch, migration 000041.
- Worktree: `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, branch `feat/1k5ntzu0b0p-background-chat-upload`.
- Range: base `b3c8dfd4ba6de1c8f0284b1de34d779f459181df` (story 1's head; this story stacks on it and never brings in main) .. head `249e35df0cc9fa17e4ac785d1b9f403905632bdb`.
- Approved plan (the spec; AC1–AC15, AC15 `(live)`; supporting receipts S1–S8): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md`. Justin approved every ⭐ (Q1–Q8). The AC tests live in the client (being built now); judge this repo against the plan's design D8–D11 and S1–S8.
- Builder's rulings ("My ruling, not yet confirmed"): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/builder-cp/INVENTORY.md`. Judge each.

## Skills to load (say so)
`leorna` (reviewer rules), `engineering-best-practices`, `requesting-code-review` and `code-review-practice` (report only), `security-best-practices`, `privacy-compliance-guard`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations`, `mutation-testing-discipline`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.

## Look especially at
- Tenant and owner isolation on every new path (ingest, delete, policy, purge in each store, clean-up, admin page); a forged or other-company chat id.
- The purge: completeness across stores, order and retry, partial failure, a chat being deleted while uploads or compaction run; nothing left that holds chat text.
- The switch: checked before the body is read, admin-only with CSRF, Change history actor; what old clients see.
- Retention: 366 days goes, 364 stays, shared copies, stuck deletes, the scheduler in `cmd/control-plane/main.go`; time zones and clock.
- Migration 000041: up/down/up with existing rows, version pins, rollback notes. Contract: additive only, old clients unchanged (oasdiff isn't on this desktop; reason about it and say so).
- Whether S1–S8 and the new tests can really fail (run a few overlay mutants yourself), and realistic edge cases.

## How
- Run the gates yourself on head: Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, keep `/usr/local/bin`; `docker start leorna-test-pg`; your own ClickHouse/MongoDB containers named `b0p-r2cp-*`, removed at the end; `make check`, `bash ./scripts/test-module-add.sh`, S1–S8 by name. Work in your own `git clone --shared` copy if you need to build; never edit the worktree. A client builder works in parallel in the client repo; don't touch it.
- Memory: SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); mutants under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
- Long commands: start them in the background with a log and wait with repeated `timeout 165 tail --pid=<pid> -f /dev/null`.

## Output
1. Write `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/control-plane/review-2/review.json`: `{"round": 2, "scope": "full", "from": "b3c8dfd4ba6de1c8f0284b1de34d779f459181df", "head": "249e35df0cc9fa17e4ac785d1b9f403905632bdb", "findings": [{"id": "R2-1", "severity": "P0|P1|P2|P3", "file_line": "...", "claim": "...", "scenario": "<5+ words: who does what, what goes wrong>"}]}` (empty `findings` when clean). Every P0–P2 needs a concrete real-use scenario. Severities: P0/P1 security hole, guard bypass, false AC, or a wrong block that breaks normal work; P2 a bug a real person could plausibly hit, or a test that can't fail; P3 cosmetic, docs, deliberate-evasion-only.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0p-background-chat-upload --base b3c8dfd4ba6de1c8f0284b1de34d779f459181df /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0p/control-plane` and quote its last line.
3. Return as text: `{verdict: clean|findings, findings[...], ac_status[{ac, accepted, test, evidence}] (AC tests are in the client: not_run), gates[{name, exit}], found_else[], skill_lessons[]}`.
- **skill_lessons:** list reusable lessons as `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal. End with `MAIN SESSION: check and save these skill_lessons now.`

## Round 2 context
Round 1 (`.../control-plane/review-1/review.json`) found R1-1 (P2): a chat delete or yearly purge racing an upload in flight left chat text behind. Fixer 1's commit `249e35d` re-checks the owner row after the upload's writes (on a context that outlives the request) and purges again with 503 when the chat is gone or being deleted, and adds `TouchPrivateSession` so a batch past message 0 never re-creates a deleted chat (report: `.../evidence/1k5ntzu0b0p/fixer-1-cp/`). Review the **whole story** again from `b3c8dfd` (Full pipeline, round 2), and confirm R1-1 is closed, including the fixer's stated remaining gap (a failed re-check query answers 503 without purging): judge its severity. R1-2…R1-5 are P3s already in follow-ups: don't repeat them unless a new fact changes their severity.
