# REVIEWER brief, round 1 (full): 1k5ntzu0b0k persistent sign-in — leorna-control-plane

**Role:** fresh, independent REVIEWER, report only. You never saw the build. Change no source, commit nothing, write only into `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/control-plane/review-1`.
**Model/effort:** Opus 5.5, high (Justin, 2026-12-17: every role on Opus 5.5 from now on).

## What to review
ClickUp card 1k5ntzu0b0k, "Engineers stay signed in to the client until they sign out": the client keeps a one-hour access pass and renews it by itself with a client-made renew pass (the server keeps only its SHA-256), rotated on every use with reuse detection that cancels the computer's sign-in; no time limit until sign-out or admin sign-out; an admin "Signed-in computers" page with Change history; the desktop app, a future helper and a future CLI share one saved sign-in with a file lock; offline stays signed in; older servers fall back to the one-hour sign-in. This story spans two repos; you review **leorna-control-plane** only (another fresh reviewer reviews the other repo in parallel).
- Worktree: `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in`, branch `feat/1k5ntzu0b0k-persistent-sign-in`
- Range: base `0494fca31489468b00e0d0531b3e66ba1b2fcfc3` .. head `b3c8dfd4ba6de1c8f0284b1de34d779f459181df` (the whole story in this repo)
- Approved plan (the spec; AC1–AC11, AC11 is `(live)` = Justin's; supporting receipts S1–S5): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md`. Justin approved every ⭐ (Q1–Q6, listed at the end of the plan).
- Client head for context only (the AC tests live there): `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in` at `d54eeb22af5f210077dca4acd7dec0145243479f`.
- The builders' rulings are in `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/builder-cp/INVENTORY.md` and `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/builder/INVENTORY.md`: judge them, they are not approved. Don't read the builder reports or notes as truth; judge the code and run things yourself (you may look at AC screenshots to judge whether they show what they claim).

## Skills to load (say so in your first steps)
`leorna` (reviewer rules), `engineering-best-practices`, `requesting-code-review` and `code-review-practice` (report only), `security-best-practices`, `mutation-testing-discipline` for checking that guard tests can fail, plus `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations`. Read `leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first. Skip `requesting-code-review`'s "independent reviewer subagent" and auto-fix steps: you are the fresh reviewer, and you can't spawn agents. Follow `review-fix-cadence` for the severity scale and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/review-loop.md` → "The reviewer's duties" and "Records".

## Look especially at
- Security of the renew flow: proof hashing and comparison, rotation and reuse detection (and that the reuse sign-out commits before the error), races between two renewals, the 409 `already_rotated` path never leaking a pass, revoke deleting old passes, the per-user cap of 20.
- Tenant isolation everywhere (renew, revoke, start, admin list, admin sign-out, sign-out-all) and admin-only access with CSRF on the page; Change history records and words.
- Migration 000040: up/down/up, existing rows, the version pins, rollback notes; the 30-day cleanup never removing an active session.
- The OpenAPI contract: additive only, old clients and `POST /v1/client/token` unchanged, limits and validation (unknown fields, sizes, content type).
- Whether S1–S5 and the tests can actually fail; realistic edge cases (clock skew, retries, a deleted user, a company with many computers).

## How
- Run the gates yourself on head (the plan's "Host prerequisites": Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5`, short real TMPDIR under `~/.cache/b0k-r1<x>/t`, `docker start leorna-test-pg` for Postgres; Chrome for Testing needs `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`). Probes go in your own scratch folder or via `go test -overlay`; never edit the worktree. Every probe that starts a server uses its own throwaway database and HOME. Never touch Justin's real `~/.claude`, `~/.codex` or real Leorna sign-in, and never print tokens.
- Memory (WSL desktop): SIGTERM / exit 143 / 137 / "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; run mutants and heavy probes under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.
- Long commands: Claude Code backgrounds a foreground command after ~180 s; start long gates with `cmd >log 2>&1 & echo pid=$!` and wait with repeated `timeout 165 tail --pid=<pid> -f /dev/null` (Bash timeout 175000). Don't end your turn to wait.

## Output
1. Write `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/control-plane/review-1/review.json`: `{"round": 1, "scope": "full", "from": "0494fca31489468b00e0d0531b3e66ba1b2fcfc3", "head": "b3c8dfd4ba6de1c8f0284b1de34d779f459181df", "findings": [{"id": "R1-1", "severity": "P0|P1|P2|P3", "file_line": "...", "claim": "...", "scenario": "<5+ words: who does what, what goes wrong>"}]}` (empty `findings` when clean). Every P0–P2 needs a concrete real-use `scenario`.
2. Self-check: `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/scripts/review-check.sh --repo /home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in --base 0494fca31489468b00e0d0531b3e66ba1b2fcfc3 /home/justin/.hermes/plans/leorna/evidence/1k5ntzu0b0k/control-plane` — exit 2 means your file is wrong: fix it. Exit 0/1/3 is the referee's verdict, not yours to act on.
3. Return as text (no other report files): `{verdict: clean|findings, findings[{id, severity, file_line, claim, scenario, evidence}], ac_status[{ac, accepted, test, screenshot, evidence}], gates[{name, exit}], found_else[], skill_lessons[]}`. AC11 is `not_run` (Justin's).
- Other bugs outside this story: `found_else`, one line each with severity and evidence.
- **skill_lessons:** If you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`); `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind, what it checks, where it runs). An empty list is the normal answer.
- End with `MAIN SESSION: check and save these skill_lessons now.`
