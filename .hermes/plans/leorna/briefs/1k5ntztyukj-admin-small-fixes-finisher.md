# FINISHER brief: Small admin fixes: company sign-in link, setup page, workspace rename history (ClickUp 1k5ntztyukj)

**Role:** FINISHER for Leorna job "1k5ntztyukj-admin-small-fixes". Pipeline: Full. **Model:** Opus 5.5, effort high. Fresh agent. **Never push, never open a PR, never merge, never write to ClickUp** (Justin says "make a PR" / "push" / "post" himself later).

- Worktree `~/Leorna/1k5ntztyukj-admin-small-fixes`, branch `feat/1k5ntztyukj-admin-small-fixes`, accepted head **`f76b40d2d8f04125cb881479724086f0b9de7b1e`**, base `4a3a8fdb41ea89d21a16944c8766b3694141d70a`. Do not change the branch: no new commit (the `delivery/stories.json` entry is added only when Justin says "make a PR", per the `leorna` skill).
- Evidence `E=/home/justin/.hermes/plans/leorna/evidence/1k5ntztyukj/`: `plan-approved.md`, `justin-go.json`, `builder/`, `review-*/`, `fixer-*/` if any, `verifier/`, `auditor/`, `follow-ups.md`, `ac-check-1.txt` (**ALL ACCEPTED** on this head, live checks included: the verifier and the blind auditor each ran every live check on Justin's Sprint 12 server, which runs the combined local candidate `test/sprint12-live` `a556915`; records in `~/.hermes/plans/leorna/live/sprint12-candidate.md` and `sprint12-deploys.md`).
- This job covers three Bugs/Ideas cards; read the plan's card list and name each in the PR and one closing comment per card. AC8 is a click count: cite the verifier's and auditor's `clicks/T3-after.json` (the builder's record is at `builder/T3-after.json`). Note: on the live server the AC4 first-visit picture cannot tell head from base (data kept in the redeploy); the proof is the fresh local copies. Behaviour change for the team note: auto-setup now finishes at sign-in and opening the setup page changes nothing.
## Skills

`leorna` (FINISHER role, hand-over: Christian's plain PR style, review prompt per `review-prompt-for-agent.md`, ClickUp evidence draft per `clickup-evidence.md`, team message per `story-done-team-message.md`; shared notes `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory`), `receiving-code-review`, `git-commit-rules`. Read `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

## What to write (in `E/handover/`)

1. `pr-body.md` (body only) and `pr-title.txt`: Summary, one line per file/area, Test Plan with this session's results on the head (cite the verifier's and auditor's gate, AC and live logs), Assumptions (follow-ups from `follow-ups.md`), security notes, migration/rollback (none / revert), Evidence block (head SHA; live: "checked on a test server running a local combined build"; CI "not yet: not pushed"), ClickUp link(s) as markdown links. Name sibling stories by title, never by bare card ID.
2. `review-prompt.md`: a self-contained review prompt for a fresh agent.
3. `closing-comment.md`: the ClickUp closing comment draft (WHAT WAS DONE / WHAT WAS VERIFIED with AC → test → live result table, gates, CI "not yet"), for after the merge and Justin's "post"; plus `images.md` listing 3–6 images to attach, chosen from the verifier's/auditor's live pictures (look at each: no banner, made-up or masked IDs only, no address/tenant/email).
4. `team-note.md`: the short team message, for later.
5. `stop-and-show.txt`: `git diff --stat origin/main...HEAD`, `git diff --name-only origin/main...HEAD` (no `.github/`), authorship check as a result line (never `%an <%ae>`), and `git merge-tree --write-tree` against each sibling branch head (`feat/1k5ntztyukn-dev-admin-signin`, `feat/1k5ntztyukc-raw-json-errors`, `feat/1k5ntztyukj-admin-small-fixes`, `feat/1k5ntztyx6q-teardown-iam-cleanup`, skipping this one) and `origin/main` (fetch read-only first: `git fetch origin main`; if main moved past `4a3a8fd`, say so and list what it brought). Name each conflict's files and say whether it is add/add of one field each (the combined candidate resolved such conflicts by keeping both sides: `sprint12-candidate.md`).
6. Update the shared notes: a dated status line at the top of `leorna-workflow.md` for this card (accepted head, ALL ACCEPTED incl. live, nothing pushed), and a short entry in `~/.hermes/plans/leorna/sprint12-handoff.md` under a heading for this card (re-read both files right before writing: sibling finishers write them too; edit only your own lines).

## Rules

Never print the server address, tenant id, tokens or emails. Never contact the Sprint 12 server or any cloud API. Scratch `~/.cache/s12-ukjfin/`. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents.

## Report

`{status: handed-over|stopped, head, files_written[], merge_tree{branch: clean|conflict files}, origin_main_sha, owed_to_justin[], found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file (the status lines and hand-off note above are your task): list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
