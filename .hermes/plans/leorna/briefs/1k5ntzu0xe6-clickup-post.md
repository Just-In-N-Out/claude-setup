# POSTER brief: upload card 1k5ntzu0xe6's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.6, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified; the comment says it's not merged yet. The main session sets the status itself.

## Card
Id `1k5ntzu0xe6` ("Taking back a share deletes the copy"; take the exact title from the card, link `https://app.clickup.com/t/1k5ntzu0xe6`). Read its text, attachments and comments first: never upload twice.

## Inputs (under `/home/justin/.hermes/plans/leorna/evidence/`)
- `1k5ntzu0xe6/plan-approved.md` (AC1 to AC9), `justin-decisions.md`, `later-changes.md` beside it.
- **Server half (AC1 to AC5, AC7 to AC9), on b712447:** `1k5ntzu0xe6/verifier-1/ac.json` with `verifier-1/pics/`, blind auditor `auditor-1/ac.json` with `auditor-1/shots/`, `ac-check-b712447.txt` (8 accepted; AC6 is the app's).
- **App half (AC6), on 3a82428:** `1k5ntzu0xe6/app/final-verifier/ac.json` with `pics/`, blind auditor `app/final-auditor/ac.json` with `pictures/ac6.png`, `ac-check-app-3a82428.txt` (AC6 accepted; the other lines there are the server's), `review-chain-3a82428.md`.
- **What is live and what isn't:** `1k5ntzu0xe6/live-local/report.md`, `1k5ntzu0xe6/live-server/` (steps, the look after the update, `night/`: the nightly clean-up on Justin's own test server), `app/final-verifier/LIVE.md`. Where this brief and they differ, they win. **`live-server/night/teams-after.png` shows a team name with a card id in it: leave it out.** Never use a `private/` folder. Numbers of Justin's own uploads stay out of the comment.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and `clickup-operations` if it exists.
2. **Look at every image yourself.** None may show an address bar, server domain, tenant ID, token, e-mail, account name, computer name, a path with a user name, a test name, a SHA, or text of a real chat (live pictures use made-up or scrambled chats). Crop or leave out what fails and say which; check each PNG is whole. Images only, never logs. About one per AC, and up to four live ones.
3. Comment in plain short sentences (Justin is a non-native English reader). First line "🔎 Verified, not merged yet (2026-12-26)", or the day you post. WHAT WAS DONE (a few bullets from the plan), WHAT WAS VERIFIED (table AC → test → local result → live result, with how the live runs were done in one line), gates, reviews, verifier, blind check. Known limits only as far as the plan, `justin-decisions.md` or `app/follow-ups.md` name them. STILL TO DO: the 13 steps in the app's own window (from `app/final-verifier/LIVE.md`) in the last joined live run with all context-switching cards together, then the PRs (not opened; this card has one part in the app and one in the server) and merge. Say plainly what live did not cover. Name the servers only as "a real Leorna server started for the test" and "Justin's own test server". No domain, ID, e-mail or other cards' IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0xe6/finisher/clickup-comment-posted.md`.
4. Upload with `clickup_request_attachment_upload` (tickets expire in about 3 minutes: request them together, upload in one script), clear names ("Taking back a share says the copy was deleted.png"), then the comment.
5. Read back: attachments (names, byte sizes, no duplicates) and the comment (once).

## Rules
- Only this card: attachments and one comment. No status, checkbox, assignee or description change, no chat message. Never push, open a PR or merge. Never print tokens. A wrong upload can't be deleted, so step 2 comes first.
- `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
