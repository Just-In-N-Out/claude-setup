# FINISHER brief: Launcher teardown deletes the project's IAM apps, keys and policies (ClickUp 1k5ntztyx6q)

**Role:** FINISHER for Leorna job "1k5ntztyx6q-teardown-iam-cleanup". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh agent. **Never push, never open a PR, never merge, never write to ClickUp** (Justin says "make a PR" / "push" / "post" himself later).

- Worktree `~/Leorna/1k5ntztyx6q-teardown-iam-cleanup`, branch `feat/1k5ntztyx6q-teardown-iam-cleanup`, accepted head **`ea9234714d9ae6af37074d30faaf3f735a848320`**, base `4a3a8fdb41ea89d21a16944c8766b3694141d70a`. Do not change the branch: no new commit (the `delivery/stories.json` entry is added only when Justin says "make a PR", per the `leorna` skill step 7.8).
- Evidence `E=~/.hermes/plans/leorna/evidence/1k5ntztyx6q/`: `plan-approved.md`, `justin-go.json`, `builder/`, `review-1/`, `fixer-1/`, `review-2/`, `verifier/`, `auditor/`, `follow-ups.md`, `ac-check-1.txt` (**READY FOR THE USER: 9 of 10 ACs proven on ea92347; live ACs owed to the user: AC10**).

## Skills

`leorna` (FINISHER role, step 6 hand-over: Christian's plain PR style, review prompt per `review-prompt-for-agent.md`, ClickUp evidence draft per `clickup-evidence.md`, team message per `story-done-team-message.md`; shared notes `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory`), `receiving-code-review`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

## What to write (in `E/handover/`)

1. `pr-body.md` (body only, no Title line) and `pr-title.txt`: Summary, one line per file/area, Test Plan with this session's results on ea92347 (cite the verifier's and auditor's gate logs), Assumptions, security notes (it deletes cloud objects: list the five guards), migration/rollback notes (none / revert), Evidence block (head SHA; CI run "not yet: not pushed"), ClickUp link as a markdown link. **AC10 NOT VERIFIED until Justin's delete.** Name sibling stories by title, never by bare card ID.
2. `review-prompt.md`: a self-contained review prompt for a fresh agent.
3. `closing-comment.md`: the ClickUp closing comment draft (WHAT WAS DONE / WHAT WAS VERIFIED with AC → test → result table, gates, CI "not yet", live: AC10 NOT VERIFIED until the sprint-end delete), plus `images.md` listing 3–5 images to attach, chosen from the verifier's/auditor's pictures (look at each: no banner, made-up IDs only, no address/tenant/email).
4. `team-note.md`: the short team message, for later.
5. `stop-and-show.txt`: `git diff --stat origin/main...HEAD` (three dots), `git diff --name-only origin/main...HEAD` (no `.github/`), authorship check printed as a result line (never `%an <%ae>`), and `git merge-tree --write-tree` against each sibling branch head (`feat/1k5ntztyukn-dev-admin-signin`, `feat/1k5ntztyukc-raw-json-errors`, `feat/1k5ntztyukj-admin-small-fixes`) and against `origin/main` (fetch read-only first: `git fetch origin main`; record the SHA; if main moved past `4a3a8fd`, say so and list what it brought).
6. **The installer for AC10:** build the Windows installer from `ea92347` with `scripts/dist.sh` in a `git archive` copy (`VERSION=s12-x6q-ea92347`), copy it to `/mnt/c/Users/Admin/AppData/Local/Leorna-S12-20261209/bin-x6q/leorna-installer.exe` (create the folder; never touch `bin\`), and write `E/live/installer.json` `{version, built_from, sha256, path, built_at}`. **Do not start it.** Then write `E/live/ac10-steps.md`: the exact steps for the sprint-end delete (agent: read-only audit before with the plan's L2 helper `E/live/check-iam-after-delete.py`, start this installer, Justin: sign in if asked, pick the Sprint 12 project, type `delete`, click Delete instance; agent: audit after, compare) and the warning that today's `bin\` installer must never be used for it. Note it must run **after** the three sibling jobs' live checks.
7. Update the shared notes: a dated status line at the top of `leorna-workflow.md` for this card (accepted head, READY FOR THE USER, AC10 owed, nothing pushed), and a short entry in `~/.hermes/plans/leorna/sprint12-handoff.md` (create if missing) under a heading for this card.

## Rules

Never print the server address, tenant id, tokens or emails. Never contact the Sprint 12 server or any cloud API; never start the installer. Scratch `~/.cache/s12-4fin/`. Windows desktop memory: SIGTERM/143/137/"Killed" may be an earlyoom kill: check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents.

## Report

`{status: handed-over|stopped, head, files_written[], installer{sha256, path}, merge_tree{sibling: clean|conflict files}, origin_main_sha, owed_to_justin[], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file (the status lines and hand-off note above are your task, not lessons): list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
