# POSTER brief: upload card 1k5ntzu0vgc's verified evidence to its ClickUp card

**Role:** poster (finisher step for ClickUp only). **Model/effort:** Opus 5.6, high.

## Why
Justin's standing rule (memory `~/.claude/projects/-home-justin-Leorna/memory/leorna-clickup-evidence-and-status-as-you-go.md`, read it): upload the verified evidence as soon as a story is verified; the comment says it's not merged yet. The main session sets the status itself.

## Card
Id `1k5ntzu0vgc` ("Switching back continues your chat"; take the exact title from the card, link `https://app.clickup.com/t/1k5ntzu0vgc`). Read its text, attachments and comments first: never upload twice.

## Inputs (under `/home/justin/.hermes/plans/leorna/evidence/`)
- `1k5ntzu0vgc/plan-approved.md` (AC1 to AC8), `justin-decisions.md`, `later-changes.md`, `approved-later-words.md` beside it.
- Local proof on client `1d24be5`: `1k5ntzu0vgc/verifier-4/ac.json` with pictures `verifier-4/pics/` (AC7's is the best one: the real Claude Code and the real Codex, five screens), blind auditor `auditor-1/ac.json` with `auditor-1/ac1.png` to `ac7.png`, the final check `1k5ntzu0vgc/ac-check-1d24be5.txt`. Older verifier folders are superseded. `verifier-4/pics/ac4-…` is 10,000 pixels tall and unreadable on a card: take a part of it that can be read, or the auditor's.
- **What is live and what isn't:** `1k5ntzu0vgc/verifier-4/LIVE.md` (runs up to 2026-12-22, on an earlier build) and `1k5ntzu0vj1/part2/live-first/report.md` (2026-12-25, a newer build that holds all of this story: a five-day chat of 60 MB, three rounds there and back, network cut, window closed, killed at 20 moments; real Claude Code and Codex, a real Leorna server started for the test on this PC, app pages in hidden Chrome). Where this brief and they differ, they win. Its two refusals are about uploading forks, on another card: leave them out here. Never use a `private/` folder.

## What to do
1. Load `leorna` (read `references/evidence-capture.md` and `clickup-evidence.md` in `~/.claude/projects/-Users-justin-Leorna-leorna-client/memory/`), and `clickup-operations` if it exists.
2. **Look at every image yourself.** None may show an address bar, server domain, tenant ID, token, e-mail, account name, computer name, a path with a user name, a test name, a SHA, or text of a real chat (live pictures use made-up or scrambled chats). Crop or leave out what fails and say which; check each PNG is whole. Images only, never logs. About one per AC, and up to four live ones.
3. Comment in plain short sentences (Justin is a non-native English reader). First line "🔎 Verified, not merged yet (2026-12-25)", or the day you post. WHAT WAS DONE (a few bullets from the plan), WHAT WAS VERIFIED (table AC → test → local result → live result, with how the live runs were done in one line), gates, reviews, verifier, blind check. Known limits in short lines: Leorna never writes into a chat that Codex made itself (a new one is made); when both chats have new messages, his stays as it is and a new one is made; after a crash, lost messages stay on the server until he goes on in the chat. STILL TO DO: AC8 (the real Windows app with a chat inside Ubuntu) and the last joined live run with all context-switching cards together, then the PR (not opened) and merge. Say plainly what live did not cover, from LIVE.md. Name the server only as "a real Leorna server started for the test". No domain, ID, e-mail or other cards' IDs (use titles). Save it to `/home/justin/.hermes/plans/leorna/evidence/1k5ntzu0vgc/finisher/clickup-comment-posted.md`.
4. Upload with `clickup_request_attachment_upload` (tickets expire in about 3 minutes: request them together, upload in one script), clear names ("One chat back and forth between Claude Code and Codex.png"), then the comment.
5. Read back: attachments (names, byte sizes, no duplicates) and the comment (once).

## Rules
- Only this card: attachments and one comment. No status, checkbox, assignee or description change, no chat message. Never push, open a PR or merge. Never print tokens. A wrong upload can't be deleted, so step 2 comes first.
- `skill_lessons[{skill, lesson, evidence, enforce}]`; never edit skills or memory. An empty list is normal.

## Return
`{name, status: posted|stopped, uploaded[{title, size, local_path}], left_out[{file, why}], comment_file, readback{attachments_ok, comment_ok}, found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
