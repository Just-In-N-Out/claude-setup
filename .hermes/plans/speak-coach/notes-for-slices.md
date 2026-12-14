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

## From slice F2 (head d3741f8; merged with A into speak-coach-v1 at 1b9e103)
- B: use scriptWords(text) from src/speech/words.ts for word indexes; speech:position.index points into that list (hyphens/dashes split words, punctuation-only pieces dropped). A session with scriptText gets the ScriptPipeline; B's own "script" kind hides F2's stand-in "Read a script" kind automatically.
- B and C, live events: speech:position goes out on every audio batch with waitingMs from the last progress. Fillers and repeats go out as said (ids <sid>:live:<n>); a block goes out once the word after the gap is final. At stop the final events go out with live:false (ids <sid>:<type>:<ms>); those are saved. Fillers added by the loose listen appear only in the final events.
- C: recompute figures with metrics(words, events, rules) from src/speech/analyse.ts (dismissed events left out; repeat count = number of events). Audio key <id>:audio lines up with session time. Script session on the fake mic saves 4 fillers, 3 repeats, 2 blocks, 150–168 wpm.
- D: findBlocks(words, {sessionId, rules, script, startAt}) treats startAt as the drill's "Go"; followWords gives the script indexes.
- E: call FreePipeline.markTurnStart() when a turn begins; to hold the instance, register a pipeline with priority above 10 that creates the FreePipeline. Import src/speech/hf-env.ts first in E's worker (local models only, bundled ORT wasm, wasm cache off: with it on the CSP blocks its blob: import). Use pickDevice(navigator.gpu) from src/speech/gpu.ts. Possible problem on a real GPU: ONNX Runtime's asyncify code has one `new Function` that may throw under the CSP on WebGPU; fall back to the processor (can't be tested headless; the partner model is the most likely to hit it).
- Engines are shared: sharedVosk() and sharedWhisper() from src/speech/engines.ts.
- First session after a page load: stop() waits up to 15 s for models still loading.
- Every slice's browser tests: closeFirstRunNote (tests/e2e/helpers/app.ts) is safe on any profile; call it after any goto.
- Fake-mic tests: the clip starts when the page opens the microphone, not when the test clicks; time a stop from an in-app sign the mic is open, or leave a few seconds of margin. Every clip has ~0.8 s of silence first.
- Mic gain control is off (autoGainControl:false) on purpose: on, it cost a filler.
- P3 (F2): its spec's readFirstRunNote wrapper is now redundant, comment stale.

## From slice E (head 12d56c6) — for the join (I)
- Medium, found by E: all 5 tests in tests/e2e/room.spec.ts fail on 1b9e103 (the F2+A merge): the default kind became speech-core's "Read a script", whose Start stays disabled until text is typed, and room.spec's startSession clicks Start without choosing a kind. Suggested fix: startSession clicks `kind-free` before Start (check again once B's own script kind lands).
- Pipeline: partner's feature.ts claims priority 30 and delegates otherwise; another slice registering ≥30 without delegating would break partner sessions.
- B's strip must render nothing in partner sessions (the partner strip owns top-centre there).
- Headphones question: B, D and E each ask their own (E: `partner.headphones`); consider unifying.
- Orders used: settings 50, toolbar 60 (PartnerDone).
- partnerTurns rows {sessionId, turns[{who, text}]} via src/features/partner/store.ts (C's review can show them).
- AC20 tips: seed `partner.use` = built-in (or the 135M TEST_MODEL), `rules.endOfTurnS` = 0, then press Space.
- AC22: partner setup, room and settings were axe-clean in a throwaway check.
- Low: tests/unit/scripts/fetch-models.test.ts can time out in afterAll under heavy load; passes alone.
- AC18 test timeout 150 s (66 s under load 21; normally 11–14 s).

## From slice D (head a7cd350) — for the join (I)
- Every session now passes the nervousness question before the room and after End, so specs that start/end sessions must skip it. Patch: /home/justin/.hermes/plans/speak-coach/evidence/speak-coach-v1/builder/d/joinfix.diff (git apply -p1 on a7cd350): adds skipNervousQuestion(page) to tests/e2e/helpers/app.ts and calls it after Start and End in base.spec (host), speech-core.spec (runSession, endAndRead), room.spec (startSession, both Ends). B, C and E specs that start or end sessions need it too. The diff also carries the room.spec startSession `kind-free` click (the A/F2 merge fix; pick that or F2 changing its default kind).
- P2 (pre-existing at 1b9e103): room.spec "recording: ending the session while recording…" expects only <id>:video and <id>:video-start media keys, but F2 also saves <id>:audio; also hit the 15 s "Session saved." timeout under load (free pipeline waits for Whisper).
- afterSession steps run in feature-folder alphabetical order (delay, nervousness, recording, then B/C/E). SessionRun.patch merges shallowly: whoever writes aids must spread {...session.aids}.
- Settings keys: user.name (shared; drill writes it), drill.ownIntro, drill.setupSeen, delay.ms (default 75), headphones.confirmed (meant to be shared with B/E's headphones prompt: unify with E's partner.headphones).
- Orders: delay toolbar 50; nav Warm-up 10, Drill 20. (E's PartnerDone toolbar is 60, settings 50.)
- Drill data in drillAttempts and wordStats; drill sessions never saved to sessions. "Words I block on" also reads non-dismissed block events from script sessions.
- practice-aids.spec waitForSaved accepts #/review/<id> (once C adds it) or "Session saved.".
- Low: an early npm test run on 1b9e103 had 1 file fail to load under load; reruns green.

## From slice B (head 2e3fa8f) — for the join (I)
- P2 (A layout, exposed by B's strip): in a script session with a shared screen the tile column overlaps (stage 471 px, tiles 137 px in 108.6 px rows). Proposed fix in src/features/room/room.css: `.call-stage[data-sharing="true"] .call-tiles { grid-auto-rows: max-content; }` (column then scrolls). A real person hits it whenever they read a script and share their screen.
- P2 (A test vs F2): room.spec "recording: ending the session while recording…" expects only <id>:video and <id>:video-start, but F2 saves <id>:audio for every session (src/speech/live.ts:20, free-pipeline.ts:121). Decide: A's test filters to video keys (F2's audio save is planned behaviour).
- room.spec startSession must choose its kind (`kind-free`); with that the sharing test passes in a scratch run.
- F1 shared change proposed (src/app/practice.tsx, Choose): a kind button resets the setup even when already chosen; proposed `onClick={() => { if (k.kind !== kind) { setKind(k.kind); setOpts(null); } }}` (B works around it).
- Low: F1 host can't let a setup turn Start off: with script text cleared the session still starts as kind 'script' with no text (onReady has no "not ready" value).
- Low: the waiting state can show at the start of the very first script session while Vosk loads (reduced by prewarming).
- Settings `headphones.confirmed` is shared (B and D use it; E uses `partner.headphones`: unify on `headphones.confirmed`).
- session.aids.readAlongVolume (0–1, 0 if off) written by afterSession SaveReadAlongVolume, which spreads session.aids (D's delayMs survives).
- The 'script' kind keeps label "Read a script" and textarea "Script text" and replaces F2's stand-in.
- Toolbar orders: Record 10, Share 20 (A), Script 30, Read-along 40 (B), Delay 50 (D), PartnerDone 60 (E).
- Read-along starts the next phrase only after the position passes the current phrase's end (AC6's wording, followed; the plan's Approach said "within two words of the end").

## From slice C (head bf505d4) — for the join (I)
- AC7 needs a change to F2's files: /home/justin/.hermes/plans/speak-coach/evidence/speak-coach-v1/builder/c/deviation-f2-live-fillers.diff (applies to bf505d4): (a) src/speech/script-pipeline.ts: the loose listen's partials/finals also go through a second Follower, live fillers deduplicated per script slot; (b) src/features/speech-core/feature.ts: preload sharedVosk().load() at app start (setTimeout 0), since on a fresh page the model loads after the mic opens and queued audio is fed in a burst (first partial at 7.19 s). Loading the model before opening the mic breaks F2's unit test "script pipeline stopped before the model loads still hears everything said". With the patch: AC7 passes, units 90/90. B's teleprompter timing benefits from (b) too.
- tests/e2e/review.spec.ts helper startScriptSession uses F2's stand-in kind (kind-script + textbox "Script text"); B's real script kind keeps those labels, so check it still works after B merges.
- The review page shows <p role=status>Session saved.</p> for the session that just ended; the host now goes to #/review/<id>. base/room/speech-core tests wait for that status.
- Nav: Review 30 (#/review), Progress 40 (D: Warm-up 10, Drill 20). Settings sections: Pause cue 30 (cues.on, default true), Your data 80 (E: partner 50).
- Delete everything clears sessions, words, events, media, partnerTurns, drillAttempts, wordStats; keeps scripts and settings.
- Chart colours validated (dataviz) on Paper #F3F6F4: after/single #24876A, before #8C62C9 (dashed). P3: the token --calm #2F7D6B reads grey as a chart line.
- P3: F2's follower can send a filler first seen in a final at a stale script position as a late live event; C's 2 s recency rule hides it from the cue.
- Builder C's reusable trees: ~/.cache/speak-coach-v1-c-builder/base-ec1c749 and branchpoint-1b9e103.

## From fixer X, round 1 (head 2a41f3a)
- vosk-model-small-en-us-0.15 has no words.txt: its 152,217-word table is the OpenFst symbol table right after the 65-byte header of graph/Gr.fst; src/speech/vocabulary.ts reads it (0.64 s). Grammar words outside the table are dropped silently at logLevel -2.
- Follow-ups: the drill waits 2 s of quiet after the last word (a >2 s block inside the last word after a running guess reached the end is still cut off); the vocabulary read refetches the 41 MB archive per page (/models is no-cache: a small cached word file from `npm run models` would be cheaper); a card of only unknown words is judged "No words heard"; no undo for a dismissed mark; the room's can't-hear notice sits over the camera tile.

## From fixer Y, round 2 (head c030692)
- Follow-ups (P3): R1-201 test's `duration ≤ 16` bound is load-sensitive (bound it by the chunks present at reload); skipNervousQuestion's 5 s toBeHidden can fail under IO load; Progress `whole` format with a top below 1 labels the top "0" (unreachable by real data).
- git fsck after the 2026-12-14 restart: "refs/heads/speak-coach-v1-b: invalid reflog entry 3f7790a" (reflog only, from the 2026-12-13 repair), no object damage.

## From fixer X, round 2 (head a1f6747)
- One shared rule for words the model can't hear: ScriptMatcher passes such a word on the [unk] Vosk gives for it; PipelineDeps.vocabulary feeds followers, liveBlocks, analyse (AnalyseOptions.hearable) and the drill.
- Follow-ups (P3): AC4 test reads stripSamples().at(-1) right after 13 words show (flake under load; use expect.poll); a part-word stammer on an unhearable last word can be named '[unk]' in the drill outcome text.
