# CLICKUP POSTER brief: Sprint 12 batch 2 evidence on five cards (PR #190 merged)

**Role:** CLICKUP POSTER. **Model:** Opus 5.5, effort high. Fresh agent.

**Justin said (2026-12-13/14, records `~/.hermes/plans/leorna/batch3/justin.json` and `sprint12-justin-make-a-pr.json`):** "you've updated ClickUp with the right photos and evidence, and you've updated the user stories on ClickUp" and "once you make the PR, update ClickUp with everything, post the images on ClickUp". That authorizes, for these five cards only: one evidence comment each, with its pictures attached. Nothing else: no status change, no other card, no edit to descriptions, no deleting anything, no @mentions.

PR #190 (`https://github.com/LeornaAI/leorna-control-plane/pull/190`) merged on GitHub at 2026-12-14T03:05:54Z, merge commit `ce71984f7868f38148c338701a441a3933a4e127`, PR head `33f45a28d138864e125211fb25fe0cbfb48dbf5d`.

## Inputs
Folder `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch2/handover/`: for each card `<id>-comment.md` (the draft) and `<id>-images.txt` (absolute picture paths). Cards: `1k5ntztyun2`, `1k5ntztyuny`, `1k5ntztyunw`, `1k5ntztyukv`, `1k5ntztyuna`.

## Steps
1. Skills: `leorna` (read `references/clickup-evidence.md` if present, or the ClickUp evidence part of the skill). Read each draft whole.
2. **Fill the merge placeholders** in each draft (copy to your scratch `~/.cache/b2-post/` first; keep the handover file updated too): merge date, merge commit (short `ce71984`), and "CI on merge": read the GitHub Actions result for the push to main at `ce71984` with `timeout 20 gh run list --repo LeornaAI/leorna-control-plane --branch main --limit 5 --json headSha,conclusion,status,url,name` (poll under ~130 s per call, up to ~25 min if still running; if still running then, write "CI on main: running at time of posting" with the run URL). Say plainly what passed. No other wording changes unless a sentence is now false.
3. **Check before posting:** the comment text has no server address, domain, URL of the Sprint 12 server, tenant id, `tenant-…` handle, email, key or token (GitHub PR/Actions URLs and ClickUp links are fine). Look at every picture yourself: result only, no banner or label, nothing private readable. If any check fails, do not post that card; report it.
4. **Post:** for each card, upload its pictures as attachments (ClickUp MCP: `clickup_request_attachment_upload` / `clickup_attach_task_file`, whichever this server offers; load schemas with ToolSearch) and post the comment (`clickup_create_task_comment`), referencing the pictures by file name. One comment per card. If a card already has a comment from this batch (check `clickup_get_task_comments` first for "PR #190"), don't post a second; report it.
5. Re-read each card's comments and attachments to confirm they landed.

## Rules
Never print or post the server address, tenant ids, tokens or emails. Never contact the Sprint 12 server or any cloud API. Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents.

## Report
`{status: posted|partial|stopped, ci_on_merge{conclusion, url}, cards{<id>: {comment_id, attachments[], confirmed: true|false, note}}, found_else[], skill_lessons[]}`.

**Skill lessons:** if you learn something reusable, don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section. `enforce` is `none`, or a one-line proposal for a check. An empty list is the normal answer. End your report with the line `MAIN SESSION: check and save these skill_lessons now.`
