# BUILDER 1 brief: 1k5ntzu0b0k, persistent sign-in (Part 1: control plane)

**Role:** BUILDER 1 for Leorna story `1k5ntzu0b0k` (Engineers stay signed in to the client until they sign out), pipeline **Full**. **Model:** Opus 5.5, effort xhigh.

**The plan is approved; don't re-plan.** Approved copy (read-only, the contract): `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md`. Working copy: `~/.hermes/plans/leorna/1k5ntzu0b0k-persistent-sign-in.md`. Read the plan in full first, especially Design (D1–D5, D10–D12), "Tasks — Part 1: control plane (builder 1)", "Two-repo verification mechanics", "Host prerequisites" and "Justin's answers" at the end. The planner hit a usage limit after writing the plan and never returned a report: if a part of the plan is incomplete or contradicts itself, make a ruling or stop (rule 7), don't guess silently.

## Your scope

Build **Part 1 only** (tasks P1–P7) in `leorna-control-plane`, test first, and stop at `ready-for-review`. Builder 2 builds Part 2 (the client) after you, from your head. Don't touch the client repo.

## The ask (rewritten)

Justin approved the plan with every ⭐ answer (Q1–Q6): the admin "Signed-in computers" page is in this story; an admin uses "Sign out all" for a leaver (follow-up card proposed, not created); the client makes the renew pass and the server keeps only its SHA-256; two builders in a row, control plane first. Sign-in has no time limit until sign-out or admin revocation; the access pass stays one hour with scope `bundle:read usage:write`. On the control plane: contract (three new client endpoints), migration `000040`, `clientauth` rules and store, handlers, the admin page with Change history, docs and the `delivery/stories.json` entry.

**Justin's words:** "make a card for each part", "Story by story", "Full", and for approval: "Yeah just go with all recommended."

## How to work

1. Load skills in this order and say so: `leorna` (BUILDER role; its Step 1 context load), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `api-contract-drift-guard`, `multi-tenant-auth-management`, `backend-data-migrations`, `authorized-write-safety`. Read `leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` before you start. A skill's "spawn a subagent" or "independent reviewer" steps are run by the main session, not you.
2. **Worktree:** check GitHub `main` again (the `leorna` skill's step 7.1 fetch). Fast-forward the main checkout's `main` too when it's on `main` with no tracked changes. Create the worktree at `~/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in` on branch `feat/1k5ntzu0b0k-persistent-sign-in` from that SHA (plan base `0494fca…`; if `main` moved, use the new SHA and say so). A local branch `feat/context-autoswitch` exists at `0494fca` in this repo: leave it alone. Never run a repo-wide `git worktree prune`.
3. **Migration number:** before P2, check the highest migration number on GitHub `main` and on open sibling branches/PRs (`gh pr list -R LeornaAI/leorna-control-plane`, local `feat/` branches). Use the next free number on `main` (the plan says `000040`); if a sibling's open branch already uses it, keep yours and record the clash in `rulings[]`.
4. One commit per task, `feat(1k5ntzu0b0k): …`, each green. Write each test first and see it fail for the stated reason. No `.github/` change. Leave the untracked `deploy/local/` alone. Identity comes from `~/.gitconfig`'s includeIf; never override it, no AI attribution lines, never commit `CLAUDE.md`.
5. **Host:** follow the plan's "Host prerequisites" (Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5`, not `…/go`; `docker start leorna-test-pg` for Postgres tests; short real `TMPDIR` at `~/.cache/b0k-cp/t`). Run mutation tests under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
6. **Evidence:** save gate logs with real exit codes, the migration proof and the admin-page screenshots to `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/builder-cp/`. Screenshots show the result only: no URL bar, server domain, tenant ID, token or email visible, and no banner, test name, SHA or redaction note drawn on the image. Open every log before citing it.
7. On a real trade-off, make the ruling, write it as "My ruling, not yet confirmed" in `rulings[]` and in an `INVENTORY.md` in your evidence folder. If it can't be decided safely, or the plan is wrong or missing a decision, stop with `status: stopped` and list the options; don't redesign.
8. If you run low on steps, commit what passes and stop with `status: stopped`, `stop_reason: out of steps`, naming the worktree and last commit.
9. Long waits: Claude Code moves a foreground command to the background after about 180 s. Don't end your turn to wait for a background command; poll in the foreground in steps under 3 minutes (set the Bash `timeout` above the bound).

## Rules

- Never push, open a PR, merge or post to ClickUp. Never send a server domain, URL or tenant ID anywhere; never print tokens.
- If you find another bug or problem, don't fix it or fold it in: list it in `found_else` (one line each, with evidence and severity).
- **skill_lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a 'Skill lessons' section of your report, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind, what it checks, where it runs). An empty list is the normal answer.
- **Runaway memory (Windows desktop):** a command that dies with SIGTERM, exit 143/137 or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result; if killed, say so, find what grew, and rerun under the `systemd-run` cap above.

## Return

`{name, status: ready-for-review|stopped, summary, rulings[], steps_for_justin[], stop_reason, worktree, branch, base, last_commit, shots[], ac_status[{ac, accepted, test, screenshot, evidence}], defect_loop_skills[], found_else[], skill_lessons[]}` (supporting receipts S1–S5 with their results; the AC tests themselves live in the client repo, so mark AC1–AC11 `not_run`). End with `MAIN SESSION: check and save these skill_lessons now.`
