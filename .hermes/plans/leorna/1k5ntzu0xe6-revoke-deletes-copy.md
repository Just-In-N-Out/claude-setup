# Taking back a shared chat also deletes the copy

Card 1k5ntzu0xe6 · bug · Sprint 13 · Full pipeline · size **S to M** · control plane first, then a small client part
Planned 2026-12-22. Code read, not run: control plane `249e35d`, client `af6784a` and `3f217e2` (both still in review).
**Added 2026-12-22: criteria 7 to 9, Share fails for good when the summary is cut inside a character.** Cause, evidence and the list of all places: `share-cut-character.md`. Control plane only, about 40 lines of code and 250 lines of tests.

**Real use: Justin shares his long chat (several days, summarized many times) with a project, sees that a teammate can import it, and takes the share back. He expects that nothing of that share is left on the server, and that his own chat is still there. An agent does exactly this in the real app, on his own server, with a copy of such a chat.**

## Questions for Justin

**Approved by Justin on 2026-12-22 ("go"): Q1 A, Q2 A, Q3 A and the six criteria.** No question is open.

**Added, approved by Justin on 2026-12-22 at 08:31 ("Yes"):** criteria 7 to 9 belong to this card, so his server is updated once; and for text it can never store the server answers 400 instead of "retry later". The live check may share a few made-up long chats on his own server and removes them afterwards, each by its exact id.

**Q1. Sharing leaves two copies on the server, not one.** One is the copy your team opens. The other is a hidden upload that the app makes first, to build the team's copy from. After that nothing uses it. It is what "Chats stored" counted on your server (124 became 126). When should the hidden one go?
- ⭐ **A. As soon as the share is made.** Then taking back has only one copy to delete, in one step that works fully or not at all. No database change.
- B. When you take the share back. The hidden copy stays as long as the share does. This needs a database change, and the delete can stop halfway.

**Q2. Shares from before this fix.**
- ⭐ **A. The team copies of shares already taken back are deleted in the first nightly clean-up, on every server.** Hidden uploads from old shares stay until the one-year limit. Only the person who shared can reach them. On your own server the agent deletes your two by hand, if it can tell for sure which two they are.
- B. Also search for old hidden uploads and delete them everywhere. The server never wrote down which uploads they are, so it must guess by text and time. A wrong guess deletes a normal uploaded chat of someone. It comes back only when that person writes in the chat again.

**Q3. Does the app say it?**
- ⭐ **A. Yes, one sentence after taking back:** "Share taken back. Your team can no longer find or import it, and the shared copy was deleted from Leorna. Your own chat was not changed." With an older server the app leaves out the part about deleting, because it would not be true.
- B. No change in the app. Smaller, but nobody is told.

## Playback

You take back a share. Your team can't open it any more, but the text stays on the server and you can't delete it. After this story it is deleted, and the app says so.

## What happens today

| What | Where |
|---|---|
| Share uploads the whole chat under a new random id, then asks the server to share that upload | client `handoff/share.go:23-25`, `:48`, `:52` |
| The server copies the messages into `context_shares` (title, owner's name, summary) and `context_share_messages` (all text) | control plane `internal/web/context_shares.go:96-118`, `internal/store/postgres/context_shares.go:43-80` |
| The share does not remember which upload it came from | `migrations/000039_context_shares.up.sql:12-27` |
| Taking back only sets `revoked_at`. All text stays | `context_shares.go:203` |
| The nightly clean-up deletes shares by age only (one year) | `context_private_sessions.go:211` |
| The README says shared copies "are deleted with the share delete". That is not true today | `internal/knowledge/README.md:107` |

**Root cause:** `RevokeShare` hides the share and deletes nothing. And nothing ever deletes the upload it was made from.

### Everything a share leaves behind

| Copy | Stored in | Deleted by today |
|---|---|---|
| The team's copy | Postgres only: `context_shares`, `context_share_messages` | nothing, until one year |
| The hidden upload | Postgres owner row; ClickHouse messages and search vector; MongoDB pack, summary, digest, cursor, and the day and project summaries it fed | the chat delete, but the app never shows its id |

The existing chat delete (`retention.Purger.PurgeSession`, `internal/knowledge/retention/purge.go:53-74`) removes everything in the second row. Its test against real ClickHouse and MongoDB is `TestPurgeSessionRemovesEverythingForOneTenantOnly`. It does not touch the team's copy. So: reuse it for the hidden upload, and use one Postgres delete for the team's copy.

### Can a share point at your own chat?

- **The team's copy never does.** It is always a separate copy of the text, so deleting it cannot touch your chat.
- **The upload:** in every client version it has a fresh random id. The share code has had it since its first commit (`f5cee44`, 2026-12-14; `git log -S CreateContextShareWithResponse` finds no other caller).
- **The server cannot check this.** A program other than our client could share a normal uploaded chat, and Q1 A would then delete that upload. The chat on the computer is never touched. When the person writes in it again, the server asks for the whole chat (`CONTEXT_RESTART`) and it is back. The contract will say that the upload is used up.

## Design

**D1. Make the share, use up the upload.** `PublishShare` marks the upload as being deleted, in the same transaction that stores the share. It uses the existing `deleting_at` mark, limited to this company, this person and this storage id. It also does this when a retry finds the share already made. Then the handler runs `PurgeSession`, not cancelled when the client hangs up, with a limit of 20 seconds. If the purge fails, the share still answers 201 and one warning is logged, without chat text. The upload is hidden from that moment, and the nightly clean-up finishes it (it already does this for stopped deletes). No "Deleted one of their uploaded chats" line is written, because the person did not do that.

**D2. A retry still works.** `handoff.Share` always uploads again before it asks again, so a retry after a lost answer gets the same share and its new upload is used up too. A program that repeats only the second request gets 404 "Upload the chat before sharing it"; the contract says so.

**D3. Taking back deletes.** `RevokeShare` keeps all its checks and its lock. The `UPDATE … revoked_at` becomes `DELETE FROM context_shares WHERE tenant_id=$1 AND id=$2`; the messages go with it (`ON DELETE CASCADE`). The Change history line is in the same transaction. So it all happens or nothing does. The answer stays 204, with a new header `Leorna-Shared-Copy: deleted`. A second try answers 404, as today.

**D4. Old shares.** The nightly `SystemDeleteExpiredShares` also deletes rows with `revoked_at` set. The `revoked_at IS NULL` filters stay, so old rows are hidden until that night.

**D5. The app.** `handoff.RevokeShare` and the bridge return whether the copy was deleted, read from the header.

| Server's answer | The app says |
|---|---|
| 204 with the header | the sentence in Q3 A |
| 204 without it, or 404 (already taken back) | "Share taken back. Your team can no longer find or import it." |
| 5xx or no answer | "Leorna could not confirm that the share was taken back. Your team may still be able to open the chat. Try again." The chat stays in the list |
| 401, 403 | as today |

**A teammate** who already imported the chat keeps their own copy; the app says so before you confirm, as today. A teammate who is importing at that moment gets the whole chat or "this chat is unavailable or was revoked", never a part: the messages are read in one query.

**Who may take back** does not change: the sharer, or an administrator when the sharer lost access to the project.

**Project deleted:** its shares already go with it. **Sharer gone:** an administrator takes the share back, as today, or it goes after one year.

**Contract (OpenAPI), additions only:** the header on the 204, and descriptions for `sessionId` ("used up by the share") and the two operations. No new request field: an older server refuses unknown fields with 400.

| | Older server | New server |
|---|---|---|
| **Older client** | as today | everything is deleted; the old sentence shows |
| **New client** | works; the app does not claim a delete | works, with the new sentence |

**D6. A summary is never cut inside a character (criteria 7 and 8).** Today `transcript` in `internal/knowledge/normalize.go:93-95` keeps the first and the last 16,384 bytes. Half a character can be left at each cut, Postgres refuses it in `context_shares.summary`, and that chat can never be shared. Move the first cut back, and the last cut forward, to the start of a character (`utf8.RuneStart`), at most 3 bytes each. The summary never gets longer than today. Count the left-out messages from the real cuts. Correct the comment at lines 80-81. A chat whose cuts fall between characters gets exactly the summary it gets today. This one fix covers Share, every upload, the hand-off answer, the nightly summary and the text sent to the AI.

**D7. An honest answer for text that can never be stored (criterion 9).** `PublishShare` turns Postgres error 22021 into a new `knowledge.ErrUnstorableText`, on the share row and on its messages. `CreateContextShare` answers 400 `INVALID_CONTEXT_REQUEST`, "This chat holds text that cannot be stored", and logs one warning with the upload's storage id, never the text. Every other database error stays 503. Not 409: the app would say "the chat changed; review it and try again", which is also wrong. The contract already lists 400. After D6 the known way to get here is a chat title with a zero byte in it.

## Acceptance criteria (1 to 6 approved with "go", 7 to 9 added and approved 2026-12-22)

- AC1 (proposed): Given a person shares a chat, when the share is made, then the upload made for it is gone from every store, the share still opens with every message, and the person's own uploaded chat with the same text is unchanged. The same holds after a retry. Test: `TestAC1SharingKeepsOnlyTheTeamsCopy`
- AC2 (proposed): Given a shared chat, when the sharer takes it back, then no row, title, summary or message of it is left in the share tables, the sharer's own chat and other shares are unchanged, a teammate's import answers 404, and Change history shows who shared it and who took it back. Test: `TestAC2TakingBackDeletesTheSharedCopy`
- AC3 (proposed): Given the delete fails in the database, when the sharer takes the share back, then the answer is 503, nothing changed (a teammate still opens every message, no "taken back" line in Change history), and a second try works. Test: `TestAC3AFailedDeleteChangesNothing`
- AC4 (proposed): Given the upload cannot be deleted when the share is made, then sharing still succeeds, the upload is hidden at once, and the next nightly clean-up deletes it. Test: `TestAC4TheNightlyCleanUpFinishesALeftoverUpload`
- AC5 (proposed): Given shares that were taken back before this fix, in two companies, when the nightly clean-up runs, then they are deleted with their messages, and shares that are still active and younger than a year stay. Test: `TestAC5SharesTakenBackBeforeTheFixAreDeleted`
- AC6 (proposed): Given the app, when a share is taken back, then it says the copy was deleted only when the server said so, gives the shorter sentence for an older server or a share already taken back, and on a failure says it is not confirmed and keeps the chat in the list. Test: `AC6 taking back a share says what was deleted`
- AC7 (approved 2026-12-22): Given a chat longer than 32 KiB with a character of 2, 3 or 4 bytes across the first cut, the last cut or both, when the person shares it, then it is shared the first time, it opens with every message unchanged, and its summary has the start and the end of the chat and no broken character. Test: `TestAShareWorksWhereverTheSummaryIsCut`
- AC8 (approved 2026-12-22): Given the same chats, when they are uploaded, continued or summarized at night, then no stored or sent summary has a broken character, none is longer than its limit allows today, and a chat cut between characters gets exactly the same summary as before. Test: `TestNoSummaryHoldsABrokenCharacter`
- AC9 (approved 2026-12-22): Given a share with text the database can never store, when the person shares it, then the server answers 400 and not "retry later", no share is stored, and the log says why without the text; when the database really fails, the answer is still 503. Test: `TestAShareThatCanNeverBeStoredSaysSo`

### How each one is checked

| Criterion | Deliberate breaks its test must catch | Live check (agent) |
|---|---|---|
| 1 | no mark; no purge; mark not limited to this person or this chat; no mark on the retry path | "Chats stored" is N before. Share a long chat: still N. Import it: every message is there |
| 2 | back to `UPDATE revoked_at`; only the messages deleted; delete by project instead of id; no Change history line | Take it back. Search finds nothing, import is refused, "Chats stored" is N, Change history has both lines, the own chat still opens |
| 3 | error ignored; Change history line written outside the transaction; messages deleted before the transaction | On a real local server with real databases: block the delete with a database trigger, click, remove it, click again. Not on Justin's server: it would mean breaking his database |
| 4 | purge error fails the share; no mark, so nothing finishes it; upload still readable | Same local server: take away ClickHouse's right to delete, share, give it back, run the clean-up |
| 5 | age rule only; every share deleted; one company only | On Justin's server, the first night: the log line `chat clean-up finished` counts the taken-back shares (2 known today) |
| 6 | header ignored; always "deleted"; 404 shown as a failure; chat removed from the list after a failure | The real app window: the new sentence on the new server; the short one on a server at `249e35d`; the failure with the local server stopped |

Criteria 7 to 9:

| Criterion | Verify | Deliberate breaks its test must catch | Live check (agent) |
|---|---|---|---|
| 7 | Real routes and real Postgres. Every position inside a character of 2, 3 and 4 bytes, at each cut. The test first checks that its chat really has a character across the cut | only the first cut fixed; only the last cut fixed; moved by one byte only; broken bytes replaced with "�" instead of moving the cut; summary left empty | On Justin's server, in the real app: the chats that fail today are shared the first time. Import each into Claude Code and Codex and compare all messages |
| 8 | Same routes: the stored pack and summary, and the hand-off answer. Direct calls for the nightly summary and the AI text | fix put only in `Summarize` or only in Share; the last cut moved the wrong way, so the summary grows; the limit changed | On his server: upload one of those chats and read its hand-off answer: no "�" that the chat itself does not have |
| 9 | Real Postgres. Title with a zero byte, then a database trigger that makes the insert fail | 22021 not translated; every error turned into 400; the title written in the log | On a local server with real databases only. The app cannot send such a title, and a failing database is never tried on his server |

- Criteria 7 to 9 must fail on `249e35d` and on `b7af4b4`: 7 with 503, 8 with "�" in the hand-off answer, 9 with 503. Their tests use only names that exist before the fix, so they also compile on the old code.
- Criteria 1 to 5 run through the real routes with real Postgres. ClickHouse and MongoDB are the in-memory ones of `context_upload_race_postgres_test.go`, with the real purge. The real stores are covered by the existing purge test, by task 7 and by the live check.
- Every one must fail on the old code, test by test. Criterion 3 does: the old code runs no delete, so the trigger does not stop it and it answers 204.

## Tasks, in build order

**Part 1: control plane.** New worktree, branch `feat/1k5ntzu0xe6-revoke-deletes-copy` from **`249e35d`** (tip of `feat/1k5ntzu0b0p-background-chat-upload`). Why: the chat delete and the nightly clean-up exist only there, and Justin's server runs it. Never bring in `main`. It can start on "go"; no other job works in this repo's branch.

1. Tests for criteria 2 and 3 in a new file `internal/web/context_share_delete_ac_test.go` (fixture `newDeviceWebFixture`, `raceStores`; the handler needs `SetProjects` and `SetContextShares` with the real store). Red. Then D3 in `internal/store/postgres/context_shares.go:203`. Green.
2. Tests for criteria 1 and 4 in the same file. Red. Then D1: in `PublishShare`, refuse messages of more than one `SessionID`, and before **both** commits run the statement below; in `CreateContextShare`, purge after `PublishShare` succeeds (skip when `chatPurger` is nil). Green.
   ```sql
   UPDATE context_private_sessions SET deleting_at=now()
   WHERE tenant_id=$1 AND user_id=$2 AND internal_session_id=$3 AND deleting_at IS NULL
   ```
3. The test for criterion 5 calls the clean-up's own `RunOnce`, not the store function. Red. Then D4: `WHERE created_at < $1 OR revoked_at IS NOT NULL`. Green.
4. Contract: header and descriptions in `contracts/control-plane.openapi.yaml`, `make generate`, set the header in `RevokeContextShare`. `packages/contracts/roundtrip_test.go` may need the new response type.
5. Fix the README lines (`internal/knowledge/README.md:107`, `:121`), add the story to `delivery/stories.json`, run `make check` and the Postgres, ClickHouse and MongoDB tests. No migration, so no version pins move.

**Part 1b: control plane, the cut (criteria 7 to 9).** Same branch and worktree, on top of `b7af4b4`. It comes **after task 5 and before the update of Justin's server, review 1 and part 2**, although its numbers are higher.

9. Tests for criteria 7 and 8 in a new file `internal/web/context_share_cut_ac_test.go` (uses `newShareWorld`, with its own upload helper because the shared one has a fixed short text). Red. Then D6 in `internal/knowledge/normalize.go`. Green.
10. The test for criterion 9 in the same file. Red. Then D7 in `internal/knowledge/shares.go`, `internal/store/postgres/context_shares.go` and `internal/web/context_shares.go`. Green.
11. One line in `internal/knowledge/README.md`, criteria 7 to 9 in the story record in `delivery/stories.json`, full gates once, then the deliberate breaks. In `evidence/1k5ntzu0xe6/builder/live-steps.md`, replace `b7af4b4` with the new head and add the live steps below.

**Part 2: client.** Starts when part 1, with 1b, has a clean review. Base: the newest accepted joined context-switching head on that day (it will hold 1k5ntzu0v99 and 1k5ntzu0v9x; both touch the same files). Never `main`. The main session names the commit in the brief.

6. Copy the full contract file, `make generate`. The page test for criterion 6 in `scripts/team-handoff-ui.test.cjs`. Red. Then D5 in `handoff/share.go`, `desktop/handoff.go` and `team-handoff.js`. Supporting Go test in its own file: `TestRevokeShareReportsTheServersAnswer` (header, no header, 404, 503, no answer). Teach `handoff/handofftest` to take back a share. Green.
7. Real stores: `TestShareAndTakeBackLeaveNothingInAnyStore` in `chatupload`, with the helpers of `e2e_stores_test.go` against the part 1 server. Counts in Postgres, ClickHouse and MongoDB are the same before the share and after taking it back.
8. README (`### Share or import a teammate's chat`) and `handoff/README.md` ("Sharing with a teammate"). `make check` and all page tests.

**Live, part 1 (right after the builder of part 1b, before review 1).** An agent updates **Justin's own server** once, from `249e35d` to the part 1b commit, with the resume recipe in `evidence/1k5ntzu0b0k/live/install-record.md` (local image). Justin only signs in to Scaleway and picks the project, if the installer asks. Then the live checks with today's client, which already works with it. The chat is a copy of a long real one with a new id (`mkcopy.py`), and the share needs a project the signed-in person can open (the 2026-12-21 live run had one). The same person does the import, because the test sign-in has only one person; that a second person is refused stays proven by tests only.

**Live, criteria 7 to 9, in the same run.** The update keeps the rules in `justin-decisions.md`: a database backup that is read back first, the old version kept ready, only his own server, no cloud resource deleted.
- Before: the checker's failures on `249e35d` (`evidence/ctxsw-live-joined-2/share-cut.md`) count as "before" and are not repeated. Note "Chats stored" and the number of shares.
- After the update: share the checker's made-up chats (`tools/share-cut_test.go.txt`), one with an emoji across the last cut, and the 1,273-message Codex copy that fails today, with a new id. Import each into both tools and compare message by message. Read the hand-off answer of one uploaded chat.
- Then take every share back and delete the test uploads, each by its exact id. The counts must be what they were before.
- Criterion 9 runs on the local server with real databases only.

**Live, part 2.** The real app window with both parts, then the full list again on the reviewed heads.

## Security and privacy

- Every statement names the company; the mark also names the person. Nobody can use up or delete another person's upload.
- Less text is stored, for less time. The hidden upload also no longer reaches the nightly summaries, which can go to the AI service.
- **What stays, on purpose:** the Change history lines, and the first one holds the chat's title (`context_shares.go:81-82`). Copies that teammates imported. ClickHouse and database backups let go of deleted data later, not at once.
- Logs: storage ids and counts only, never a title or text.

## Migration and going back

No migration. The old server runs on the same database, so going back is installing `249e35d` again. Deleted shares do not come back. If the old version runs for a while, shares taken back in that time are cleaned up after the next update.

## Risks

- **Sharing takes a little longer**, because it waits for the purge (at most 20 seconds). Measure it live with the long chat.
- **The answer is lost and the purge failed too:** a retry answers 503 until the clean-up has run. The share itself exists and is in the team list. Accepted.
- **The purge removes the day and project summaries the upload fed.** This is how the chat delete works today. With Q1 A it is rare, because the upload is gone before the night.
- **A symbol made of several characters** (a family emoji) can still be cut between its parts. It then shows as fewer people, never as "�", and Postgres takes it.
- **Summaries stored earlier with a broken character** stay until the chat is uploaded or summarized again. Nobody is blocked by them.

## Assumptions

- Nobody but our client shares chats through this API.
- `revoked_at` stays in the table, unused by new code. Removing it is not worth a migration.
- "Revoke my share" keeps its name on the button.

## Left out (follow-ups)

1. An upload whose share was never finished (the app closed in between) stays hidden for up to a year.
2. A nightly summary being written at the same moment as a purge can leave one behind. The chat delete has the same gap.
3. Change history shows "shared" and "taken back" with their technical names (`context.share`, `context.share.revoke`), because `audit_words.go` has no words for them.
4. A sharer who lost access to the project cannot take back their own share. An administrator can.
5. A failed Share leaves its hidden upload on the server until the one-year limit.
6. The server log hides the database's error code (`orgError`, `internal/store/postgres/teams.go:250-270`). Adding the code, without any text, would have shown the cut fault at once.
7. A kinder sentence in the app for the 400 answer.
8. The app cuts by bytes too: `toolconnector/normalize.go:59`, a chat's first line at 120 bytes. Not checked what a person sees.

## Completion contract

Done when all nine criteria are accepted on one reviewed head per repo, each with its test, a picture and its live result; the live report says which part ran on Justin's server and which on the local one; and the server holds the same number of chats as before the checks. Pushing, PRs and bringing in `main` wait for Justin's word, as for the other context-switching stories.
