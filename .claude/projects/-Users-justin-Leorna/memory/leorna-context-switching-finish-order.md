---
name: leorna-context-switching-finish-order
description: "Justin's order for finishing context switching: faster tests, all stories on one branch, big recorded live run, recheck of every story on the final version, live run, video"
metadata:
  type: project
---

Justin, 2026-12-26: "after you're done with this faster testing, combine all the stories into one, and then do the big live run on screen recording and all. Check all stories one more time on final version. Do a live run on them, and then we make a video and all."

The order, for the 16 context-switching cards:
1. Finish the faster tests (GitHub's check has to fit its time limit) and their review.
2. Combine all stories into one branch. 15 are already on `feat/1k5ntzu0vj1-part2`; the Mac card (1k5ntzu13x7) joins once its review is clean.
3. Big live run on his screen, his own live test server, real terminals, with a screen recording.
4. Check every story once more on that final version.
5. Live run on the stories there: whatever changed since step 3, or was not shown yet.
6. The video, sent only to him.

**Why:** he wants one version that is proven as a whole and seen working live before it is shown to anybody.

**How to apply:** don't stop between the steps to ask whether to go on. Still ask for or announce the time right before an agent takes his screen, never push or open a PR without "make a PR", and never upload the video. A code change after step 4 means the stories it touches are checked again. Run list: `~/.hermes/plans/leorna/evidence/ctxsw-live-joined-2/next-joined-run.md`; state: `~/.hermes/plans/leorna/ctxsw-batch1-handoff.md`. See [[leorna-live-server-for-agent-checks]], [[leorna-context-switching-stacked-no-main]], [[update-videos-short]].

2026-12-27, his words: "forget the mac and run everything live, pause the mac stuff." The Mac card (1k5ntzu13x7) is paused until he brings it up again; its code stays in the joined branch, and the finish order goes on without the MacBook test.
