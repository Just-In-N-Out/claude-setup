# Share fails for good when the summary is cut in the middle of a character

> **Moved on 2026-12-22 into the card 1k5ntzu0xe6 (Justin: "Yes", Q1 A and Q2 A).** Its plan, `1k5ntzu0xe6-revoke-deletes-copy.md`, holds these criteria as 7 to 9 and is the one to build from. This file stays for the cause and the evidence only.

Bug · control plane only · size **S** (about 40 lines of code, about 250 lines of tests) · no app update, no database change
Planned 2026-12-22. Code read, nothing run: `249e35d` and `feat/1k5ntzu0xe6-revoke-deletes-copy` at `b7af4b4`. `internal/knowledge/normalize.go` is the same file on both, so both have the fault.

**Real use: Justin shares a long chat of several days, full of curly quotes, dashes and accents, with a project. It works the first time, whatever characters are in it, and a teammate can import every message. An agent does exactly this in the real app, on his own server, with the chats that fail today.**

## Questions for Justin

**Q1. Its own card, or part of the card "taking back a shared chat also deletes the copy" (1k5ntzu0xe6)?**
- ⭐ **A. Add it to 1k5ntzu0xe6, as criteria 7 to 9.** It is the same Share code and the same server, so your server is updated once, not twice. That card's own live check shares a long chat, and this fault can stop it.
- B. Its own card. Cleaner to follow, but it needs a second round of checks and a second update of your server.

**Q2. When the server gets text it can never store, may it stop saying "retry later"?**
- ⭐ **A. Yes, now (criterion 9).** The server says the request is not valid. Today's app then shows "could not share the chat (status 400)": plain, but true. About 20 of the 40 lines.
- B. Only fix the cut (criteria 7 and 8). Share works again, but the next fault of this kind would hide behind "retry later" too.

## Cause (confirmed by reading)

1. To share a chat, the server makes a summary of it: the first 16,384 bytes and the last 16,384 bytes of the text (`normalize.go:93-95`, limit at line 11). Chats under 32 KiB are not cut.
2. It counts bytes, not characters. A curly quote, a dash or an accent is 2 to 4 bytes. If the cut falls inside one, half a character is left. The comment at lines 80-81 says so and calls it acceptable.
3. `CreateContextShare` (`internal/web/context_shares.go:117` on `249e35d`) puts that summary in the Postgres column `context_shares.summary` (`internal/store/postgres/context_shares.go:43`). Postgres refuses text with half a character (error 22021).
4. `orgError` (`internal/store/postgres/teams.go:250-270`) turns that into a general error, the server answers 503, and the app says "chat storage is unavailable; retry later". The real reason is not in the server log either.

**Why it never heals:** the first 16,384 bytes of a chat do not change when it grows. If the first cut is bad, that chat can never be shared. A bad last cut can go away with the next message.

**Seen live** (the checker's `evidence/ctxsw-live-joined-2/share-cut.md`, his server, 2026-12-22): one character across byte 16,384 fails 2 of 2; the same character just before or just after works 2 of 2. Uploading the same four texts works 4 of 4, so the failing step is the share itself, not the upload. A copy of a long real chat (1,273 messages) failed 4 of 4.

**Not seen:** the server's own log line, and the last cut (only the first one was tried live).

## Every place that cuts text by bytes

Places that use the faulty cut. One fix in one function repairs all of them.

| Place | What a person sees when it hits |
|---|---|
| Share: `context_shares.go:117` | Share fails, every time, with "retry later" |
| Every upload, private ones too: `context_ingest.go:127`, stored in MongoDB at 174-178 | Nothing. The upload works (4 of 4 live). Half a character may be stored in a summary that no page shows |
| Continue and hand-off answer: `context_ingest.go:230` | One or two "�" at the cut in the summary. All messages are right |
| Nightly summary without AI, also the fallback: `compaction/summarizer.go:40`, `compaction/service.go:152` | "�" in the chat's stored summary |
| Text sent to the AI for the nightly summary: `compaction/model.go:70` (cut at 48 KiB from each end) | Nothing. The AI reads "�" for one character |

Places that cut safely already: nightly titles, AI summaries and search text (`summarizer.go:91`, `model.go:122`, `memory.go:145`), item preview (`item_preview.go:220`), pack preview (`preview.go:209-216`), release notes (`release.go:162-165`), sign-in field echo (`sso/fields.go:169`), update reasons and directory names (cut by characters). Custom integration ids (`custom.go:94`) hold only plain letters and digits.

Two small ones that no chat reaches, left alone: git's error text (`upstream/git.go:266`) and Scaleway's error text (512 bytes, `iam_ensure.go:264`, `iam_http.go:193`, `projects.go:51`). At worst "�" at the end of an error message.

## Design

1. **`transcript` in `normalize.go`:** move the first cut back, and the last cut forward, to the start of a character (`utf8.RuneStart`), at most 3 bytes each. The summary never gets longer than today. Count the left-out messages from the real cuts. Correct the comment. A chat whose cuts fall between characters gets exactly the summary it gets today.
2. **Honest answer (Q2 A):** `PublishShare` turns Postgres error 22021 into a new `knowledge.ErrUnstorableText`, on the share row and on its messages. `CreateContextShare` answers 400 `INVALID_CONTEXT_REQUEST`, "This chat holds text that cannot be stored", and logs one warning with the upload's storage id, never the text. Every other database error stays 503. The contract already lists 400, so no client code is generated again.

   Not 409: the app would say "the chat changed; review it and try again", which is also wrong.

After step 1, the known way to reach step 2 is a chat title with a zero byte in it. The server checks only the title's length today.

## Acceptance criteria (all proposed)

If Justin chooses its own card, these become 1 to 3.

- AC7 (proposed): Given a chat longer than 32 KiB with a character of 2, 3 or 4 bytes across the first cut, the last cut or both, when the person shares it, then it is shared the first time, it opens with every message unchanged, and its summary has the start and the end of the chat and no broken character. Test: `TestAShareWorksWhereverTheSummaryIsCut`
- AC8 (proposed): Given the same chats, when they are uploaded, continued or summarized at night, then no stored or sent summary has a broken character, none is longer than its limit allows today, and a chat cut between characters gets exactly the same summary as before. Test: `TestNoSummaryHoldsABrokenCharacter`
- AC9 (proposed): Given a share with text the database can never store, when the person shares it, then the server answers 400 and not "retry later", no share is stored, and the log says why without the text; when the database really fails, the answer is still 503. Test: `TestAShareThatCanNeverBeStoredSaysSo`

### How each one is checked

| Criterion | Verify | Breaks its test must catch | Live check (agent) |
|---|---|---|---|
| 7 | Real routes and real Postgres. Every position inside a character of 2, 3 and 4 bytes, at each cut. The test first checks that its chat really has a character across the cut | only the first cut fixed; only the last cut fixed; moved by one byte only; broken bytes replaced with "�" instead of moving the cut; summary left empty | On Justin's server, in the real app: the chats that fail today are shared the first time. Import each into Claude Code and Codex and compare all messages |
| 8 | Same routes: the stored pack and summary, and the hand-off answer. Direct calls for the nightly summary and the AI text | fix put only in `Summarize` or only in Share; the last cut moved the wrong way, so the summary grows; the limit changed | On his server: upload one of those chats and read its hand-off answer: no "�" that the chat itself does not have |
| 9 | Real Postgres. Title with a zero byte, then a database trigger that makes the insert fail | 22021 not translated; every error turned into 400; the title written in the log | On a local server with real databases only. The app cannot send such a title, and a failing database is never tried on his server |

- Each must fail on `b7af4b4`: 7 with 503, 8 with "�" in the hand-off answer, 9 with 503.
- The tests use only names that exist today, so they also compile on the old code.

## Tasks, in build order

Base: the head of `feat/1k5ntzu0xe6-revoke-deletes-copy` (own card: a branch from that head). Never `main`.

1. Failing tests for 7 and 8, then the cut. Files: `internal/knowledge/normalize.go`, new `internal/web/context_share_cut_ac_test.go` (uses `newShareWorld`, with its own upload helper because the shared one has a fixed short text).
2. Failing test for 9, then the answer. Files: `internal/knowledge/shares.go`, `internal/store/postgres/context_shares.go`, `internal/web/context_shares.go`, the same test file.
3. One line in `internal/knowledge/README.md`, and the story record in `delivery/stories.json`.
4. Full gates once, then the deliberate breaks from the table.

**With Q1 A, build this before the first review of 1k5ntzu0xe6 and before Justin's server is updated.** `builder/live-steps.md` names `b7af4b4` as the version to install; it must name the new head.

## Live check on Justin's own server

It joins the update he approved for 1k5ntzu0xe6 and follows its rules: a database backup that is read back first, the old version kept ready, only his own server, no cloud resource deleted, only the agent's own test chats removed, by exact id.

1. Before: the checker's failures on `249e35d` count as "before", so they are not repeated. Note "Chats stored" and the number of shares.
2. After the update: share the checker's made-up chats (`tools/share-cut_test.go.txt`), one with an emoji across the last cut, and the 1,273-message Codex copy that fails today, with a new id.
3. Import each into both tools and compare message by message. Read the hand-off answer of one uploaded chat.
4. Take every share back and delete the test uploads by id. The counts must be what they were in step 1.

## Going back

No database change. Installing the old version again works; shares made in between stay readable.

## Risks

- A symbol made of several characters (a family emoji) can still be cut between its parts. It then shows as fewer people, never as "�", and Postgres takes it.
- Summaries stored earlier with a broken character stay until the chat is uploaded or summarized again. Nobody is blocked by them.

## Left out (follow-ups)

1. **A failed Share leaves its hidden upload on the server** until the one-year limit, also with 1k5ntzu0xe6, which deletes it only after a share that worked. The checker deleted its eight made-up chats by id. Its report does not say so for the failed tries with the long copy, so some may still be on Justin's server.
2. The server log hides the database's error code for every such error (`orgError`). Adding the code, without any text, would have shown this fault at once.
3. A kinder sentence in the app for the 400 answer.
4. The app has a cut by bytes too: `toolconnector/normalize.go:59`, the first line of a chat, at 120 bytes. Not checked what a person sees.

## Completion contract

All criteria pass on one reviewed head and fail on `b7af4b4`, every break in the table is caught, and the live check above is done on Justin's server. Local gates only do not count as done.
