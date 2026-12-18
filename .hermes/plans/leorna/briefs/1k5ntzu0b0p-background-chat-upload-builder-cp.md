# BUILDER 1 brief: 1k5ntzu0b0p, background chat upload (Part 1: control plane)

**Role:** BUILDER 1 for Leorna story `1k5ntzu0b0p` (Coding chats upload to Leorna in the background, with secrets removed), pipeline **Full**. **Model:** Opus 5.5, effort xhigh.

**The plan is approved; don't re-plan.** Approved copy (read-only, the contract): `~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/plan-approved.md`. Working copy: `~/.hermes/plans/leorna/1k5ntzu0b0p-background-chat-upload.md`. Read it in full first: Design (D1–D13, especially D8–D11), "Tasks — Part 1: control plane (builder 1)", the verification mechanics, host prerequisites, "Proved here", and "Justin's answers (2026-12-18)" at the end.

## Scope
Build **Part 1 only** (tasks P1–P11) in `leorna-control-plane`, test first, and stop at `ready-for-review`. Builder 2 builds the client after you, from your head. Don't touch the client repo.

## Justin's decisions
"yes go" approved the plan, the proposed AC1–AC15 and every ⭐ answer (Q1–Q8). **Stacking rule (Justin, 2026-12-18): never merge, rebase onto or bring `main` into this branch.** This story builds on story 1 (1k5ntzu0b0k, persistent sign-in, accepted but unmerged).

## How to work
1. Load skills in this order and say so: `leorna` (BUILDER role; skip its main fast-forward: never bring `main` in), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `privacy-compliance-guard`, `api-contract-drift-guard`, `multi-tenant-auth-management`, `backend-data-migrations`, `authorized-write-safety`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.
2. **Worktree (already made):** `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0p-background-chat-upload`, branch `feat/1k5ntzu0b0p-background-chat-upload`, at story 1's head `b3c8dfd4ba6de1c8f0284b1de34d779f459181df`. Work only there. If `feat/1k5ntzu0b0k-persistent-sign-in` has moved, merge story 1's branch in (never `main`) and say so.
3. **Migration number:** the plan says `000041` (story 1 has `000040`). Check that no open sibling branch/PR uses it; record any clash in `rulings[]`.
4. One commit per task, `feat(1k5ntzu0b0p): …`, each green. Each test written first and seen failing for the stated reason. No `.github/` change. Leave the untracked `deploy/local/` alone. Identity comes from `~/.gitconfig` includeIf: never override it, no AI attribution lines, never commit `CLAUDE.md`.
5. **Host:** the plan's host prerequisites (Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, keep `/usr/local/bin` for gitleaks; `docker start leorna-test-pg`; ClickHouse and MongoDB containers as the plan says, `mirror.gcr.io/library/mongo:7.0.48` is already pulled; `psql` only via `docker exec`; no `oasdiff` on the host: say what you could not run). Scratch and TMPDIR: `~/.cache/b0p-cp/` (literal; short `t/` inside). Name your containers and databases with a `b0p_cp` / `b0p-cp` prefix and remove them at the end. Mutation runs under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
6. **Evidence** in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0p/builder-cp/`: gate logs with real exit codes, the S1–S8 receipts, the migration up/down/up proof, mutant results, and screenshots of the new admin "Chat upload" page (result only: no URL bar, domain, tenant ID, token or email; no banner, test name or SHA on the image; headless Chrome at least ~260 px tall). Open every log before citing it.
7. A real trade-off: make the ruling, write it as "My ruling, not yet confirmed" in `rulings[]` and an `INVENTORY.md` in your evidence folder. If it can't be decided safely, or the plan is wrong or missing a decision, stop with `status: stopped` and list options; don't redesign.
8. Low on steps: commit what passes and stop with `status: stopped`, `stop_reason: out of steps`, naming the last commit.
9. Long waits: poll in the foreground in steps under 3 minutes; never end your turn to wait.
10. A live-server setup agent runs in parallel in its own clone at story 1's head; don't touch Docker images or containers it names (`leorna-cp-*`, launcher files).

## Rules
- Never push, open a PR, merge or post to ClickUp. Never write a server domain, URL or tenant ID anywhere; never print tokens.
- Another bug or problem: don't fix or fold it in; list it in `found_else` (one line each, evidence, severity).
- **skill_lessons:** list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` and a 'Skill lessons' section; never edit skills or memory yourself. `enforce` is `none` or a one-line check proposal (kind, what, where). An empty list is normal.
- **Runaway memory:** SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` first; if killed, say so, find what grew, rerun under the cap.

## Return
`{name, status: ready-for-review|stopped, summary, rulings[], steps_for_justin[], stop_reason, worktree, branch, base, last_commit, diff_stat, shots[], receipts[S1..S8 with results], ac_status[AC1–AC15 not_run: the AC tests live in the client], defect_loop_skills[], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
