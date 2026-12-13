# speak-coach-v1: notes from finished slices for later builders

## From slice A (head f1026ec, branch speak-coach-v1-a)
- C (review): to seek to a word said at session time t, set video.currentTime = t - await getVideoStart(sessionId) (src/features/recording/store.ts; returns 0 with no offset). Without it AC10 is off by the wait before Record.
- C / I: DownloadRecording ({sessionId, startedAt, class?}) in src/features/recording/DownloadRecording.tsx can go in the review.
- E (partner): register Alex through room.participants with kind 'partner'; seated() in src/features/room/participants.ts puts it in the first seat in a partner session; participant.speaking draws a ring (data-speaking='true'), participant.caption shows on the tile.
- B / C / D: toolbar orders used: Record 10, Share screen 20. My tile renders <SelfBadges /> top right. Test hooks: data-testid='participant' with data-kind, data-testid='shared-screen'.
- F2 / D: the recorder opens its own mic track {echoCancellation:false, noiseSuppression:true, autoGainControl:true} and stops only that track. Room tests use the 29 s session-mix clip.
- I (AC20): compositor clock is a module worker (src/features/recording/tick.worker.ts) from the app's own address. Blob URLs only for download and playback.
- Test recipe: --use-file-for-fake-video-capture=<file>.y4m replaces the fake camera, not the fake screen share; magentaCamera() in tests/e2e/room.spec.ts builds one.
- New media key <sessionId>:video-start (JSON {seconds}); unit tests in tests/unit/room/ and tests/unit/recording/.

## Found elsewhere (not fixed; relay at the end)
- Low (A): F1 host src/app/practice.tsx: leaving #/practice mid-session calls end(), but afterSession steps only run when the user comes back; nervousness after-steps are deferred on that path.
- Low (F1): saving at End that throws leaves "Saving your session…" with no error state.
- Info (A): npm audit "issues need review"; (F1) vosk-browser pulls deprecated uuid@9.
- Not built (A): recovering a recording after a mid-session crash (chunks stay in media under <id>:chunk:<n>).
