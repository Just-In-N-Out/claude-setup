# BUILDER 2 brief: 1k5ntzu0b0k, persistent sign-in (Part 2: client)

**Role:** BUILDER 2 for Leorna story `1k5ntzu0b0k` (Engineers stay signed in to the client until they sign out), pipeline **Full**. **Model:** Opus 5.5, effort xhigh.

**The plan is approved; don't re-plan.** Approved copy (read-only, the contract): `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md`. Working copy: `~/.hermes/plans/leorna/1k5ntzu0b0k-persistent-sign-in.md`. Read the plan in full first, especially Design (D1, D3, D6–D12), "Acceptance criteria" with "Per-AC detail" and "What each AC test asserts", "Tasks — Part 2: client (builder 2)", "Two-repo verification mechanics", "Host prerequisites" and "Justin's answers" at the end. The planner hit a usage limit after writing the plan and never returned a report: if part of the plan is incomplete or contradicts itself, make a ruling or stop (rule 7), don't guess silently.

## Your scope

Build **Part 2 only** (tasks C1–C11) in `leorna-client`, test first, and stop at `ready-for-review`. Don't change the control-plane repo.

## Builder 1's result (control plane, ready-for-review)

- Worktree `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in`, branch `feat/1k5ntzu0b0k-persistent-sign-in`, head **`b3c8dfd4ba6de1c8f0284b1de34d779f459181df`**, base `0494fca…`. Build the story's control-plane binary from that head (read-only: `git archive` or a detached worktree of your own under `~/.cache/b0k-cl/`; never commit there), and the old binary from `0494fca` for AC9.
- Its rulings that touch you (read `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/builder-cp/INVENTORY.md`): malformed input answers 400 `invalid_request`, a wrong proof 400 `invalid_grant`; a repeat renewal with the previous proof and the same next answers 409 `already_rotated` with no `accessToken`; a start at the wrong tenant's address answers `access_denied`; a person's 21st computer signs out the one renewed longest ago (reason `replaced`); the admin page's `data-device-*` markers are pinned by `TestClientDevicesPageFormsWithPostgres`; Change history words: "Signed a computer out", "Signed out all computers of a person", "Signed a computer out because a copied sign-in was used".
- Its contract is the one to copy in C2: `contracts/control-plane.openapi.yaml` at `b3c8dfd`. The plan's `cmp` of the two contract files must hold.

## The ask (rewritten)

Justin approved every ⭐ (Q1–Q6) and AC1–AC11 (AC11 is live, owed to him at the end). The client renews the one-hour pass by itself with a client-made renew pass (the server keeps only its SHA-256), shares one saved sign-in across Leorna programs with a file lock so only one renews at a time, survives a lost renew answer, keeps the engineer signed in offline, falls back to today's one-hour sign-in on an older server, and signs out here and on the server (parked if offline). Q3: yes, you may run the Windows secure-storage test on this desktop through WSL interop: it writes one entry `test/<random>` under "Leorna Client" in Credential Manager, reads it and deletes it; never touch the real sign-in entry.

**Justin's words:** "make a card for each part", "Story by story", "Full", and for approval: "Yeah just go with all recommended."

## How to work

1. Load skills in this order and say so: `leorna` (BUILDER role; its Step 1 context load), `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline`, `security-best-practices`, `api-contract-drift-guard`, `frontend-testing-workflow`. Read `leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` before you start. A skill's "spawn a subagent" or "independent reviewer" steps are run by the main session, not you.
2. **Worktree:** check PR #55's head first (`gh pr view 55 -R LeornaAI/leorna-client --json headRefOid`). The plan's base is local branch `feat/context-autoswitch` = `b9e59335d1a4e8fb6ea84c79d02259bc6834078f` (Yan's draft PR #55, containing `main` `df3d620`; Justin chose to build on it). It has no upstream on purpose: never set one, never push it. If PR #55 moved, stop and report (the main session updates `feat/context-autoswitch`). Create the worktree at `~/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in` on branch `feat/1k5ntzu0b0k-persistent-sign-in` from `b9e5933`. Never run a repo-wide `git worktree prune`.
3. One commit per task, `feat(1k5ntzu0b0k): …`, each green. Write each test first and see it fail for the stated reason. No `.github/` change, no new Go module. Identity comes from `~/.gitconfig`'s includeIf; never override it, no AI attribution lines, never commit `CLAUDE.md`.
4. **Host:** follow the plan's "Host prerequisites" (Go 1.27.5 at `~/.local/leorna-toolchain/go1.27.5`, not `…/go`; `docker start leorna-test-pg` if the control-plane binary needs Postgres; Chrome for Testing at `~/.cache/chrome-for-testing/chrome-linux64/chrome`; short real `TMPDIR` at `~/.cache/b0k-cl/t`; the `leorna` skill's gates reference for Windows builds through WSL interop). Run mutation tests under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. Every test that starts a control-plane binary uses its own fresh throwaway database and `-timeout`.
5. **Evidence:** one log and one screenshot per agent-run AC (AC1–AC10; a terminal capture of the run where nothing is visual; the admin page HTML snapshot for AC5), gate logs with real exit codes, and the mutation proof, in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/builder/`. Screenshots show the result only: no URL bar, server domain, tenant ID, token, device code or email visible, and no banner, test name, SHA or redaction note drawn on the image. Open every log and image before citing it.
6. On a real trade-off, make the ruling, write it as "My ruling, not yet confirmed" in `rulings[]` and in an `INVENTORY.md` in your evidence folder. If it can't be decided safely, or the plan is wrong or missing a decision, stop with `status: stopped` and list the options; don't redesign.
7. If you run low on steps, commit what passes and stop with `status: stopped`, `stop_reason: out of steps`, naming the worktree and last commit.
8. Long waits: Claude Code moves a foreground command to the background after about 180 s. Don't end your turn to wait for a background command; poll in the foreground in steps under 3 minutes (set the Bash `timeout` above the bound).

## Rules

- Never push, open a PR, merge or post to ClickUp. Never send a server domain, URL or tenant ID anywhere; never print tokens. Never write into Justin's real `~/.claude`, `~/.codex` or real Leorna sign-in; use throwaway HOME/XDG folders.
- If you find another bug or problem, don't fix it or fold it in: list it in `found_else` (one line each, with evidence and severity).
- **skill_lessons:** if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a 'Skill lessons' section of your report, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind, what it checks, where it runs). An empty list is the normal answer.
- **Runaway memory (Windows desktop):** a command that dies with SIGTERM, exit 143/137 or "Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'` before reading it as a result; if killed, say so, find what grew, and rerun under the `systemd-run` cap above.

## Return

`{name, status: ready-for-review|stopped, summary, rulings[], steps_for_justin[], stop_reason, worktree, branch, base, control_plane_head, last_commit, shots[], ac_status[{ac, accepted, test, screenshot, evidence}], defect_loop_skills[], found_else[], skill_lessons[]}` (AC11 `not_run`, live, owed to Justin). End with `MAIN SESSION: check and save these skill_lessons now.`
