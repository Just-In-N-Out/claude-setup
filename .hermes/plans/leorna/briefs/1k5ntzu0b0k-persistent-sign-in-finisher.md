# FINISHER brief: 1k5ntzu0b0k persistent sign-in — hand-over (no push, no post)

**Role:** FINISHER for Leorna story `1k5ntzu0b0k` (Engineers stay signed in to the client until they sign out), pipeline Full. **Model/effort:** Opus 5.5, high.

## State (accepted)

- `ac-check.sh --reviews` printed `READY FOR THE USER: 10 of 11 ACs proven on 8170bb8; live ACs owed to the user: AC11` (`~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/ac-check-2-8170bb8.txt`). Verifier round 2 (`verifier-2/`) and blind auditor round 2 (`auditor-2/`) accepted AC1–AC10. AC11 (live) is owed to Justin.
- **Client:** worktree `/home/justin/Leorna/leorna-client/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in`, branch `feat/1k5ntzu0b0k-persistent-sign-in`, head `8170bb8c48b53d260c67c0ae2808b6dcf3ce8802`, base `b9e59335d1a4e8fb6ea84c79d02259bc6834078f` (local `feat/context-autoswitch` = Yan's draft PR #55, no upstream). Reviews: round 1 (one P2, fixed `a1491e5`), round 2 clean, round 3 (AC5 test fix `8170bb8`) clean.
- **Control plane:** worktree `/home/justin/Leorna/leorna-control-plane/.claude/worktrees/1k5ntzu0b0k-persistent-sign-in`, branch `feat/1k5ntzu0b0k-persistent-sign-in`, head `b3c8dfd4ba6de1c8f0284b1de34d779f459181df`, base `0494fca31489468b00e0d0531b3e66ba1b2fcfc3`. Review round 1 clean.
- Plan: `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/plan-approved.md` (Justin's answers at the end of the working copy `~/.hermes/plans/leorna/1k5ntzu0b0k-persistent-sign-in.md`). Deferred P3s: `evidence/1k5ntzu0b0k/follow-ups.md`.

## Justin's rules for this story (override defaults)

- **Never merge or bring `main` into these branches, and never rebase onto `main`** (Justin, 2026-12-18: the five context-switching stories stack on each other; story 2 will branch from these heads). Skip the `leorna` skill's bring-main-in and rebase steps; don't run merge-tree against `main` as a gate either (you may report, read-only, whether GitHub `main` has moved since the bases).
- **No new commits are expected.** The heads above are accepted; any commit you make changes the accepted head and would need a fresh review, verifier and auditor. So do not commit. If you find something that needs a code change, stop and report it.
- Never push, open a PR, merge or post to ClickUp. The client branch sits on Yan's unmerged draft PR #55: say in the PR text how the client PR should be opened (base `feat/client-user-friendly-ui-20261216` while #55 is open, or `main` after it merges).

## What to produce (the `leorna` skill, Doing a story → step 6 hand-over)

1. Load skills and say so: `leorna` (FINISHER role), `engineering-best-practices`, `receiving-code-review`, `git-commit-rules`, `github`. Read `leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first.
2. Pre-flight per repo (read-only): `git status --porcelain` empty; every story commit authored `Justin Issa` with the Leorna address and no AI attribution lines; no `.github/` path in `git diff --name-only <base>...HEAD`; no `CLAUDE.md` tracked. Report the diff stat (`git diff --stat <base>...HEAD`) per repo. Don't print email addresses into evidence (report "authors: 1 identity, Leorna OK").
3. Write the PR text per repo in Christian's plain style (Summary paragraph, one line per file/area, Test Plan with results from the accepted evidence, short Assumptions list; control plane also: ClickUp link, security/migration/rollback notes with migration 000040's down-first rollback, Evidence block with head SHA). Name other stories by title or PR number, never by bare card ID. Files: `~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0k-client.md` and `~/.hermes/cache/scratch/leorna-pr-1k5ntzu0b0k-control-plane.md` (body only, no `Title:` line; give the titles in your report).
4. A self-contained review prompt for a fresh agent (format: the `leorna` memory note `review-prompt-for-agent.md`), covering both repos.
5. The ClickUp evidence draft (format `clickup-evidence.md`): the closing comment (WHAT WAS DONE / WHAT WAS VERIFIED with an AC → test → result table, gates, and AC11 as NOT VERIFIED / owed to Justin) and the list of image files to attach, chosen from `verifier-2/` and `auditor-2/` (images only, never logs; check each image has no URL, domain, tenant ID, token, device code or email). Remember: it is posted only after the PR is merged.
6. The short team message (`story-done-team-message.md`), marked "send after merge".
7. The `steps_for_justin` list: AC11 live checklist (from the plan's "Live checklist"), and the words he can say next ("make a PR", "post" after merge).

Write the drafts into `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/finisher/` (and the two PR files above). You may add one dated story-status line to the shared `leorna-workflow.md` notes (the `leorna` skill keeps story state there); the `skill_lessons` rule (never edit skills or memory yourself) covers skills and lessons only.

- Runaway memory: SIGTERM/143/137/"Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`).
- Scratch: `~/.cache/b0k-finisher/` (literal).

## Return

`{name, status: ready|stopped, stage, summary, pr_titles{client, control_plane}, pr_files[], diff_stat{client, control_plane}, review_prompt_file, clickup_draft_file, clickup_images[], team_message_file, steps_for_justin[], found_else[], skill_lessons[]}`. `status: ready` means code-reviewed and AC1–AC10 accepted with AC11 live acceptance pending; say exactly that in `stage`. skill_lessons: list only (`{skill, lesson, evidence, enforce}`). End with `MAIN SESSION: check and save these skill_lessons now.`
