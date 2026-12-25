# POSTER brief: upload card 1k5ntzu0vge's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.6, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified; the comment says it's not merged yet. The main session sets the status itself.

## Card
[Import a teammate's chat into Ubuntu](https://app.clickup.com/t/1k5ntzu0vge), id `1k5ntzu0vge`. Read its text, attachments and comments first: never upload twice.

## Inputs (all under `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vge/`)
- Approved plan (AC wording, test names): `plan-approved.md` (AC1 to AC7), `justin-decisions.md` and `later-changes.md` beside it.
- Local proof on client `c38197c`: `verifier-5/ac.json`, blind auditor 2 `auditor-2/ac.json` with pictures `auditor-2/ac1.png` to `ac6.png`, `ac-check-c38197c.txt` (6 of 7, AC7 live). Older verifier and auditor folders are superseded.
- **What is live and what isn't: `verifier-5/LIVE.md` is the source.** Live runs were on EARLIER builds; "private before the first byte" and linked folders have never run live with the real tools. Live pictures only from the folders `LIVE.md` names, and only when the chat text is made up or scrambled.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and `clickup-operations` if it exists.
2. **Look at every image yourself.** None may show an address bar, server domain, tenant ID, token, e-mail, account name, computer name, a path with a user name, a test name, a SHA, or text of a real chat (live pictures use made-up or scrambled chats). Crop or leave out what fails and say which; check each PNG is whole. Images only, never logs. About one per AC, and up to three live ones.
3. Comment in plain short sentences (Justin is a non-native English reader). First line "🔎 Verified, not merged yet (2026-12-24)". WHAT WAS DONE (a few bullets from the plan), WHAT WAS VERIFIED (table AC → test → local result → live result; AC1 to AC6 locally on the final build, the live column on the earlier builds, clicks done by an agent on Justin's PC with his OK), gates, reviews, verifier, blind check. Also checked on the real Windows share with made-up homes: linked folders, and the chat file readable by its owner only. Known limits in one or two lines: a link Windows cannot follow ends with a clear sentence and nothing is imported; a second click on Import while the page waits opens nothing. STILL TO DO: the last joined live run with all context-switching cards together, then the PR (not opened) and merge. Say plainly what live did not cover: the final build itself, private-first writing and linked folders with the real tools, and AC7 (one click-through in the real app). Name the server only as "Justin's own test server". No domain, ID, e-mail or other cards' IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vge/finisher/clickup-comment-posted.md`.
4. Upload with `clickup_request_attachment_upload` (tickets expire in about 3 minutes: request them together, upload in one script), clear names ("Import page lists the tools of the chosen Ubuntu.png"), then the comment.
5. Read back: attachments (names, byte sizes, no duplicates) and the comment (once).

## Rules
- Only this card: attachments and one comment. No status, checkbox, assignee or description change, no chat message. Never push, open a PR or merge. Never print tokens. A wrong upload can't be deleted, so step 2 comes first.
- `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
