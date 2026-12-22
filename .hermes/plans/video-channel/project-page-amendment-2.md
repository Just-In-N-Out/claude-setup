# Project page, amendment 2: criteria that stay right when the work moves on

Planner, 2026-12-21 23:28, read at commit `600c4f8`. Changes `project-page.md` and `project-page-amendment-1.md`; where they differ, this file wins.
Part 1 holds as it is. **Part 2 counts only if Justin says "fix"** to the two open findings of review 3. If he does not, leave part 2 out of the approved copy;
amendment 1's wording of those two criteria then stays.

## Why
Amendment 1 wrote one moment into the criteria ("fixes are still being made", `final-2.mp4`). The film is now at `final-5.mp4` and its newest review says
"Ready: nothing left to fix". The criteria below name the proof to follow, not today's words. They are as strict as before: a page that falls behind fails.

## Part 1: always

**What the page has to say, by proof.** "Newest" is the highest number: `videos/001-igloo/out/final-<n>.mp4`, and the highest
`evidence/igloo-v2/review-<n>/` that has a `report.md`. `final.mp4` is only a working file.

| Proof | The page says | Label |
|---|---|---|
| Newest film review asks for changes | a complete version exists, picture fixes are still being made, not posted | Being built |
| Newest film review says "Ready: nothing left to fix" (true today) | a complete version exists, the picture work is done, the owner still has to say yes, not posted | Being built |
| Uploader code only in its own folder, `../video-channel-youtube/tools/youtube.py` (true today) | tried only against a made-up YouTube, never connected to a real account, has uploaded nothing | Being built |

- AC2 (proposed): The igloo video and the upload tool carry the labels and state sentences that the table above gives for the newest film review and for the place of the uploader's code; the page gives the length of the film its frames come from, and says that the video is not posted, that the tool has uploaded nothing and that nothing is posted automatically; a newer review, another verdict or uploader code in the main folder makes a test fail until the page is right again. Tests: `AC2 unfinished things are labelled` and `up to date: the labels and the date fit the state of the work`
- AC7 (proposed): Every picture comes from `brand/` or a kept film of the igloo, none from `references/`; all four frames come from the newest kept film, and a newer or changed film makes a test fail; each picture is at most 130 KB and all of `public/` at most 700 KB. Tests: `AC7 pictures are ours and small` and `up to date: the length, the shape and the frames are those of the newest film` and `up to date: no newer film is waiting`

From my reading, today's page and tests at `600c4f8` already fit both. I ran nothing. No new code is planned for part 1.

## Part 2: only if Justin says fix

**R3-1, answers.** A list of forbidden words alone will always miss one, so the rule is about the form, and a person sees the result:
- A drafted sentence is kept only by exactly "yes", and dropped only by exactly "leave out" where that is allowed. Capitals and a full stop do not matter.
- Any other words for a decision or a drafted sentence count only as full sentences: a capital at the start, a full stop at the end, at least four words.
- Whatever the kind of answer, wording that shows it is undecided keeps it open: "to be decided", "not sure", "don't know", "ask", "pending", "not yet", "maybe" and the like.
- `check` prints every accepted answer with its pages, as the reader will see it, above the last line. So a strange but well-formed sentence is seen by Justin before
  anything goes online. The tool cannot know whether an answer is true or wise.

**R3-2, finished work.** `check` compares the homepage with the proof instead of expecting one fixed state. Two more rows for the table:

| Proof | The page says | Label |
|---|---|---|
| Newest film review is ready, and Justin's yes is on record | the video is finished, not posted | Finished |
| Uploader code is in the main folder, `tools/youtube.py` | built and tested against a made-up YouTube, never connected to a real account, has uploaded nothing | Built, not connected |

- His yes is on record as `evidence/igloo-v2/owner-yes.md`: the date, his words, the film's name and its SHA-256. The main session writes it, only after he has said it.
  A yes for another film does not count.
- With the finished row, the entry "The finished igloo video" leaves the section "What is not there yet".
- When a proof has moved on and the page has not, `check` says `NOT READY` and names both. When the page is updated, no change to the tool is needed.
- A missing uploader folder is a fault only when `tools/youtube.py` is missing too.
- The first real sign-in, upload or post is outside these rows. It needs its own amendment, and until then the page may not claim it.
- The sentences about the tool in both policy drafts ("is being built", "not finished") must match the same row. This also closes R3-4. The drafts in `docs/policy-drafts/` and the
  templates change together, or the test for AC10 fails.

Criteria for part 2, replacing the ones with the same number in amendment 1:

- AC12 (proposed, only if Justin says fix): One answer in `answers.json` fills every place that uses it on both pages; only an exact "yes" keeps and only an exact "leave out" removes a drafted sentence; other words for a decision or a drafted sentence count only as full sentences; empty, placeholder, example, bracketed, undecided or half answers stay open, among them every example named in finding R3-1. Test: `AC12 one answer fills every place`
- AC13 (proposed, only if Justin says fix): `check` lists every open detail, prints every accepted answer as it will be read, and names each fault: private data, a link out of the folder, an unplanned file, a link on the disk, finished pages that are missing, unlinked or out of date, and a homepage that does not match the newest proof; it exits 0 with `READY` only when none is left, which must also be possible, without a change to the tool, when the film is finished and the uploader's code is in the main folder and the homepage says so. Test: `AC13 the check refuses until everything is settled`

**Tasks, test first, in `tools/site.mjs`, `tests/legal.test.mjs` and `tests/page.test.mjs`:**
1. In the test for AC12: every quoted answer from R3-1 stays open, for a decision, a confirm and a fact; "Yes", "yes." and a full own sentence still work as today.
2. In the test for AC13, on temporary copies with made-up proof files: each table row with the right page gives READY; each row with the page of the row before it gives
   NOT READY; a yes for another film, a missing yes, and no uploader code anywhere give NOT READY; the accepted answers are in the output.
3. Then the tool. Remove the exception for R3-2 from the test `up to date: the labels and the date fit the state of the work`.
4. A fresh review of the fix commits, then the verifier and the auditor.
