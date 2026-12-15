# CLICKUP POSTER brief: batch-4 evidence after PR #196 merged

**Role:** Leorna hand-over poster. **Model:** Opus 5.5, effort high. Fresh.
**Justin's words (2026-12-15):** "Okay I'm going to merge PR 196. Update on ClickUp with the photos and everything. Let me know when it's all done." That authorizes, for the seven batch-4 cards only: fill and post each card's evidence comment, attach its pictures, and set the card to **complete** (Sprint 12 board rule: complete on merge). Nothing else in ClickUp; no other card; no code, no git push.

## Inputs
- PR #196 is merged: merge commit **6c18d71f6a19757327a2744faa7225e4767a8244** (read `gh pr view 196 --repo LeornaAI/leorna-control-plane --json mergeCommit,mergedAt` to confirm; if it is not MERGED, stop). Final PR head `c12e200e23dc034815159592b99ed95534434d7f`; PR CI green: https://github.com/LeornaAI/leorna-control-plane/actions/runs/49655648438 (Go quality gates pass), API compatibility https://github.com/LeornaAI/leorna-control-plane/actions/runs/49655648401. Watch main's push CI for the merge commit to its end (foreground polls, `timeout 20` per gh call, under ~130 s per call, up to ~40 min) and use its result.
- Drafts: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/handover/<id>-comment.md` and `<id>-images.txt` for 1k5ntztyunx, 1k5ntztyumu, 1k5ntztyumn, 1k5ntztyumj, 1k5ntztyumg, 1k5ntztyumy, 1k5ntztyumc. Fill `@@MERGE7@@` (7-char merge SHA), `@@MERGEDATE@@` (merge date), `@@MERGE_CI@@` (main's push-CI result with run URL); where a draft names head 385c5e4 or d7e1e3f as the PR head, update it to c12e200 (main + the Scaleway provider pin #197 brought in; all 31 AC tests passed again on c12e200: `/home/justin/.hermes/plans/leorna/evidence/sprint12-batch4/pr-2/gates-c12e200/SUMMARY.txt`). The live checks (umj AC6, umy AC7) passed 2026-12-15 and are marked ✅. Save each filled comment as `<id>-comment-posted.md` beside the draft before posting.
- Before posting, open every picture listed and confirm by eye: no server address, domain, tenant id, project id, token or email visible; no banner. If one shows any, leave it out and say so.

## How
For each card: `clickup_request_attachment_upload` per picture, then upload with curl as an argument array (`-H "X-Upload-Ticket: …" -F "attachment=@<file>;filename=<name>"` to the returned upload_url; one POST per ticket, never resend after success); then post the comment (`clickup_create_task_comment`, saying the pictures are attached), then `clickup_update_task` status `complete`. Read each card back (`clickup_get_task` with attachments) to confirm status and attachment count.
Never print tokens, addresses or ids. You cannot start other agents. Run nothing in `~/.claude/setup`.

## Report
`{merge{sha, date, main_ci, run_url}, cards[{id, status, comment_id, attachments_posted, attachments_skipped[]}], files_written[], found_else[], skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
