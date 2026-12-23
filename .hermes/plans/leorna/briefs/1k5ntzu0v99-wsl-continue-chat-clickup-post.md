# POSTER brief: upload card 1k5ntzu0v99's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.6, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified; the comment says it's not merged yet. The main session sets the status itself.

## Card
[Ubuntu chats in Continue and Share](https://app.clickup.com/t/1k5ntzu0v99), id `1k5ntzu0v99`. Read its text, attachments and comments first: never upload twice.

## Inputs
- Approved plan (AC wording, test names): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/plan-approved.md` (AC1–AC8), decisions in `justin-decisions.md`.
- Local proof on client `2c8f927`: verifier 3 `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/verifier-3/ac.json`, blind auditor 3 `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/auditor-3/ac.json` with pictures `auditor-3/ac1.png` … `ac7.png`. Older verifier/auditor folders are superseded.
- Live proof of AC8 (real Leorna app on Justin's Windows PC, real Ubuntu, real tools, his own test server, 2026-12-23, build `167210a`, which contains this card's code): `/home/justin/.hermes/plans/leorna/evidence/ctxsw-live-now/v99-ac8.md` and the pictures it names in `/home/justin/.hermes/plans/leorna/evidence/ctxsw-live-now/pics/1k5ntzu0v99/`. The `9-` to `12-` pictures come from a test build (a certificate stand-in): leave them out.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and `clickup-operations` if it exists.
2. **Look at every image yourself.** None may show an address bar, server domain, tenant ID, token, e-mail, account name, computer name, a path with a user name, a test name, a SHA, or text of a real chat (live pictures use made-up or scrambled chats). Crop or leave out what fails and say which; check each PNG is whole. Images only, never logs. About one per AC, and up to six for AC8.
3. Comment in plain short sentences (Justin is a non-native English reader). First line "🔎 Verified, not merged yet (2026-12-23)". WHAT WAS DONE (a few bullets from the plan), WHAT WAS VERIFIED (table AC → test → local result → live result; AC1–AC7 locally, AC8 live, its clicks done by an agent on Justin's PC with his OK), gates, reviews, verifier, blind check. STILL TO DO: the last joined live run with all context-switching cards together, then the PR (not opened) and merge. Say plainly what live did not cover, from `v99-ac8.md`. Name the server only as "Justin's own test server". No domain, ID, e-mail or other cards' IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v99/finisher/clickup-comment-posted.md`.
4. Upload with `clickup_request_attachment_upload` (tickets expire in about 3 minutes: request them together, upload in one script), clear names ("AC8 private chat refused by Share (live).png"), then the comment.
5. Read back: attachments (names, byte sizes, no duplicates) and the comment (once).

## Rules
- Only this card: attachments and one comment. No status, checkbox, assignee or description change, no chat message. Never push, open a PR or merge. Never print tokens. A wrong upload can't be deleted, so step 2 comes first.
- `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
