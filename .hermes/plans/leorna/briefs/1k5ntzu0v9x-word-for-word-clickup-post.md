# POSTER brief: upload card 1k5ntzu0v9x's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.6, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified; the comment says it's not merged yet. The main session sets the status itself.

## Card
[Word-for-word switch](https://app.clickup.com/t/1k5ntzu0v9x), id `1k5ntzu0v9x`. Read its text, attachments and comments first: never upload twice.

## Inputs
- Approved plan (AC wording, test names): `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/plan-approved.md` (AC1 to AC9), `justin-decisions.md` and `later-changes.md` beside it.
- Local proof on client `69b1054`: `verifier-2/ac.json`, blind auditor 1 `auditor-1/ac.json` with pictures `auditor-1/ac1.png` to `ac8.png`, `ac-check-final.txt` (8 of 9, AC9 live). Older verifier folders are superseded.
- **What is live and what isn't: `verifier-2/LIVE.md` is the source.** All live runs were on EARLIER builds and used copies of a long chat, never Justin's own; the comment says so. Pictures of the real switch on his Windows and in Ubuntu, 2026-12-23: `/home/justin/.hermes/plans/leorna/evidence/ctxsw-live-now/pics/1k5ntzu0v9x/1-` to `8-*.png`. **Never upload `5-windows-back-to-claude-lines.png`** (it shows private things). Check in each of the others that the chat text is scrambled or made up, else leave it out.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and `clickup-operations` if it exists.
2. **Look at every image yourself.** None may show an address bar, server domain, tenant ID, token, e-mail, account name, computer name, a path with a user name, a test name, a SHA, or text of a real chat (live pictures use made-up or scrambled chats). Crop or leave out what fails and say which; check each PNG is whole. Images only, never logs. About one per AC, and up to seven live ones (the real switch both ways, Windows and Ubuntu).
3. Comment in plain short sentences (Justin is a non-native English reader). First line "🔎 Verified, not merged yet (2026-12-24)". WHAT WAS DONE (a few bullets from the plan), WHAT WAS VERIFIED (table AC → test → local result → live result; AC1 to AC8 locally on the final build, the live column on the earlier builds, clicks done by an agent on Justin's PC with his OK), gates, reviews, verifier, blind check. One known limit in one line: an AI answer that is exactly "No response requested." is hidden by Claude Code after switching back. STILL TO DO: the last joined live run with all context-switching cards together, then the PR (not opened) and merge. Say plainly what live did not cover: the final build itself, `leorna switch` while the chat is made private during a long first send, and AC9: Justin switching his own long chat; the other owed items of `LIVE.md` in one or two short lines. Name the server only as "Justin's own test server". No domain, ID, e-mail or other cards' IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0v9x/finisher/clickup-comment-posted.md`.
4. Upload with `clickup_request_attachment_upload` (tickets expire in about 3 minutes: request them together, upload in one script), clear names ("Codex shows the first message at the top, Windows (live).png"), then the comment.
5. Read back: attachments (names, byte sizes, no duplicates) and the comment (once).

## Rules
- Only this card: attachments and one comment. No status, checkbox, assignee or description change, no chat message. Never push, open a PR or merge. Never print tokens. A wrong upload can't be deleted, so step 2 comes first.
- `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
