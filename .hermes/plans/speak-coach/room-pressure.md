# room-pressure: make the practice room put me on the spot

Planner: Fable 5.2 high, 2026-12-15. Repo `/Users/justin/speak-coach`, `main` at `33fa7cc` (clean). Skills loaded: `engineering-best-practices`, `implementation-planning`, `ux-frontend-workbench`. Nothing was built, branched or committed. No test was run by the planner (the brief asked to read, not run): the base tallies are the builder's task 0.

## Questions for Justin

The plan below is written as if the recommended option (marked) were chosen for each.

1. **Which sessions get room pressure?**
   - A. Free talk only **(recommended)**
   - B. Free talk and script sessions (a bigger job)
   Why A: a script session listens only for the script's words, so an answer to "what do you think?" is not heard properly and the teleprompter loses its place. Partner sessions stay as they are: Alex's roles are the other job.
2. **How is the pressure stepped up?**
   - A. Levels 1 to 5, plus Custom on/off switches **(recommended)**
   - B. On/off switches only, no levels
3. **May the others nudge you while you are silent ("I think you're on mute")?**
   - A. Yes, from level 4 **(recommended)**
   - B. Never while I'm silent
   Why A: you asked for "you're on mute", and it is what happens on a real call during a block. At levels 1 to 3 nobody speaks while you are silent on your turn.
4. **How big a pipeline?**
   - A. Full pipeline, one job **(recommended)**
   - B. Mini, split into two jobs (core, then the rest)
   - C. Mini, one job
   Why A: five behaviours driven by timers, the microphone and the voice at once, about 17 new files. The split point for B is marked in the tasks.

**Justin's answers (2026-12-15):** 1 A (free talk only), 2 A (levels 1 to 5 plus Custom), 3 A (nudges from level 4), 4 A (Full pipeline, one job). The plan stands as written. Approved with "go" on 2026-12-15.

## What you asked for (playback)

The room works, but you know it is empty, so the blocks never come. In a free-talk session the three other tiles (Maya, Sam, Priya) now behave like people on a call, out loud: they introduce themselves one by one and hand over to you; they ask you to repeat things; they call on you by name with a question you didn't prepare, at a moment you can't predict; they announce one minute left with a clock on screen; they talk over you. Questions use your own hard words. You pick a level from 1 (easy) to 5 (hard) before the session, or switch each part on or off yourself. The app's own text stays supportive; the people in the room are brisk, and never say anything about how you speak. The review and the progress tables show which pressure a session had.

## Acceptance criteria (all proposed: you gave none; "go" approves them)

Agent-run tests are in `tests/e2e/pressure.spec.ts`; each ends with a screenshot `test-results/ac/AC<n>-<slug>.png`. Each test's first `expect` is on the "Room pressure" choice, which does not exist on `33fa7cc`, so each fails there on its own assertion.

- AC1 (proposed): Given I choose Free talk on the practice screen, a "Room pressure" choice shows Off, 1, 2, 3, 4, 5 and Custom with one line saying what the chosen level adds; Off is chosen the first time; the level I pick is still chosen after a reload; with a level chosen and headphones not yet confirmed, Start waits until I press "My headphones are on"; and with Off, a 12-second session has nothing said out loud and all three tiles keep their muted icon. Test: `AC1 free talk offers room pressure levels and remembers my choice`.
- AC2 (proposed): Given level 1 and my name set to Justin, when the session starts, nothing is said in the first 2 seconds, then each of the three others says an introduction out loud, one after another and never two at once, each with a voice that runs on this computer, no two of them with the same voice and pitch; while one speaks, that tile alone shows as speaking, with the line as its caption and no muted icon; after the third, the first one says a line with my name that hands over to me; and no request leaves the app. Test: `AC2 the others introduce themselves out loud one by one then hand over to me`.
- AC3 (proposed): Given Custom pressure with only cold calls on and my name set to Justin, when I am in a free-talk session, one of the others says a question out loud that starts with "Justin", not within the first 10 seconds of the session, the question shows as that tile's caption while it is said, and the saved session lists that moment with its kind, who said it, the line and its time. Test: `AC3 a cold call asks me a question by name after the quiet start`.
- AC4 (proposed): Given a cold call, when I start my answer more than 3 seconds after the question ends, the review marks one block on my first word, counted from the end of the question (within 1 second of it), and the summary reads 1 block. Test: `AC4 a slow start after a cold call is marked as a block from the end of the question`.
- AC5 (proposed): Given Custom pressure with only repeats on, when I say a sentence and stop, one of the others asks me out loud to say it again, and the line starts only after my voice has stopped, never while it is heard. Test: `AC5 someone asks me to repeat after I finish speaking`.
- AC6 (proposed): Given Custom pressure with only "talking over you" on, while my voice is being heard one of the others starts a line out loud, and the words I say during and after it are still in the review's transcript. Test: `AC6 someone talks over me while I am speaking`.
- AC7 (proposed): Given Custom pressure with only the clock on, no clock shows at first; then one of the others says how much time is left and asks me for a quick update, a clock appears at the top of the room and counts down second by second; when it reaches zero the same person says time is up, the clock reads "Time", nothing more is said, and the room with the clock passes the accessibility scan. (The test shortens the minute to 6 seconds through the timing setting; a unit test pins the default at 60.) Test: `AC7 the clock counts down after one minute left is called`.
- AC8 (proposed): Given I add two hard words on Settings under "Room pressure", they are still listed after a reload, I can remove one, and in a session with cold calls the first question I am asked contains one of the words left. Test: `AC8 my hard words are in the questions I am asked`.
- AC9 (proposed): Given a finished level 3 session, its review says "Room pressure: level 3" with the parts that were on and lists each moment with its time, who spoke and the line; and on Progress the Blocks and Nervousness tables have a Pressure column that reads 3 for that session and "off" for a session without pressure. Test: `AC9 review and progress show the pressure a session had`.
- AC10 (proposed): Given one of the others is in the middle of a line, when I press End, the voice stops at once, no tile shows as speaking, and nothing more is said before or after the review opens. Test: `AC10 ending the session stops the others at once`.
- AC11 (proposed) (live): On my Mac with headphones on, in a level 3 session the three others sound like three different people, each tile's ring matches who I hear, and I can change a voice on Settings with "Hear it" when one sounds odd.
- AC12 (proposed) (live): A level 4 session feels like being put on the spot: I can't tell when I will be called on, and my own nervousness answer is higher than for a session with pressure Off.

## The approach

**One new feature folder, `src/features/pressure/`, and three one-line hooks outside it.** No new package, no new database store, no IndexedDB version bump, no change to `src/shared/` or `src/app/`.

**Where it is chosen.** The registry lets a feature replace a built-in kind's entry (`sessionKinds()` in `src/app/room-slots.tsx:37`). The feature registers `{ kind: "free", label: PRACTICE.free, setup: PressureSetup }`. `PressureSetup` is a native radio group "Room pressure" (Off, 1 to 5, Custom), one sentence under it for the chosen level, a link to Settings for Custom and hard words, and the one-time headphones question when a level is chosen (the shared `headphones.confirmed` setting, as `PartnerSetup.tsx` does: through speakers the microphone would hear the others and write their words as mine, because the microphone runs with echo cancelling off, `src/speech/capture.ts:16`). It calls `onReady({})` for Off at once on mount, so Start works as today, and `onReady({ pressure: { level, parts, moments: [] } })` once a level is chosen and headphones are confirmed. `newSession()` spreads those options onto the session (`src/app/session.ts:16`), so the session is saved with its pressure from the start.

**The ladder.** Each level adds one part; Custom uses the switches on Settings.

| Level | Adds | Gap between moments |
| --- | --- | --- |
| 1 | Introductions: the others go first, then hand over to me | none |
| 2 | Repeats: "Sorry, can you say that again?" after I finish | 30 to 60 s |
| 3 | Cold calls by name, with my hard words | 25 to 50 s |
| 4 | The clock, and nudges while I'm silent on my turn | 20 to 40 s |
| 5 | Talking over me | 12 to 30 s |

Custom: gap 20 to 45 s. Hard words are used at any level with cold calls whenever the list is not empty: the first cold call of a session and every second one after it is a hard-word question.

**How the others speak.** `speaker.ts` uses the browser's `speechSynthesis` with voices whose `localService` is true only (the privacy rule; Chrome's "Google" voices send the text away), and never the browser's default voice when no local one exists: then the line is shown as the tile's caption for a reading time (350 ms a word, at least 2 s) and nothing is heard. Voices per seat (`voices.ts`): the voice chosen on Settings if it is still there and local; else local English voices, natural ones first by name (Samantha, Daniel, Karen, Moira, Tessa, Rishi, Ava, Allison, Susan, Tom, Evan, Nathan, Zoe, Kate, Oliver, Serena), macOS novelty voices never (Albert, Bad News, Bahh, Bells, Boing, Bubbles, Cellos, Good News, Jester, Organ, Superstar, Trinoids, Whisper, Wobble, Zarvox); seats get different voices when there are enough, and always a different pitch (1.0, 0.85, 1.2), so two seats never share voice and pitch. While a line plays, that participant's `speaking` signal is true and `caption` holds the line (the room already draws a ring and the caption from these: `CallStage.tsx:63-70`, `room.css:61`). One voice at a time. It keeps a reference to the utterance being said (Chrome drops events otherwise, `read-along/speaker.ts:6`) and gives up after 4 s plus 0.7 s a word. Shared with other features only by reading: `localVoices` is imported from `src/features/read-along/voices.ts`; nothing is imported from `src/features/partner/` (its `speakLocally` takes no voice, pitch or seat, and that folder is the other job's).

**When things fire (`director.ts`, a small state machine with its clock, random source, speaker and bus injected).**
- Opening: with introductions on, 2 s after the room opens the three introduce themselves in seat order, then the first says the hand-over line; my turn begins. Without introductions the room is silent until the first moment.
- Moments (repeat, cold call, talk-over): never in the first 10 s of the session, and never sooner than the level's gap after the last moment ended. After the gap (a random time in the level's range) one enabled kind is picked at random and waits for its condition: a **cold call** for a pause (my voice silent for 1 s; waits up to 15 s), a **repeat** for me to have spoken at least 1.5 s since the last moment and then be silent for 1 s (waits up to 20 s), a **talk-over** for my voice to have been heard for most of the last 2 s (waits up to 20 s). A condition that doesn't come is skipped and a new gap starts.
- My turn: after a hand-over, a question, a repeat or a talk-over, the line's end is marked as the start of my turn, and no new moment starts until I have spoken and then been silent for the "end of turn" time from Settings (`rules.endOfTurnS`, 4 s; when that is 0, 4 s). Then the asker says a short neutral line ("Thanks.", "OK, got it.") and the next gap starts. At levels 4 and 5 only, 8 s of no voice on my turn brings one nudge ("Justin? I think you're on mute.").
- The clock: with the clock on, at a random time 90 to 150 s into the session (in place of the next moment) the first participant says "We've got one minute left. Justin, quick update from you?", `PressureClock` (the room's top-centre strip slot) counts down from 1:00, and at 0:00 says "That's time. Thanks, everyone." and reads "Time". After that nothing more fires; the session ends when I press End, as today.
- How it knows I am speaking: `speech:level` (`voiced`, on the audio clock) from the speech pipeline (`listening.ts`, about 30 lines; the partner's `TurnTaker` is not imported).
- Unpredictable: `Math.random` unless the timing setting gives a seed.
- End, leaving the room, or `speech:problem`: the director stops, `speechSynthesis.cancel()`, every `speaking` false and `caption` empty, timers cleared.

**A slow start after being called on is a block.** `findBlocks` already counts a gap from a marked turn start against the 3 s limit (`src/speech/analyse.ts:118-120`), but only the partner can mark one, on a pipeline it keeps private. So the feature registers `pipeline: { priority: 20, create }`: for a free session without a script it makes the same `FreePipeline` the speech core would and keeps a handle to call `markTurnStart()`; any other session goes to the highest pipeline **below 20** (the speech core). 20 sits under the partner's 30 on purpose: the partner hands non-partner sessions to "the highest other pipeline" (`partner/feature.ts:21-25`), so a pipeline above 30 that did the same would call the partner back for ever. `tests/unit/app/pipelines.test.ts` pins the list and gets `["pressure", 20]`. Without a mark, the first word of a session is never a block and a gap would include the time someone else was talking.

**The record.** `types.ts` adds `pressure?: SessionPressure` to `Session` by TypeScript declaration merging from inside the feature folder (`declare module "../../shared/types"`), so `src/shared/types.ts` is not edited and the other job can change it freely. `pressureOf(session)` reads and checks the shape (old sessions have none). `SessionPressure = { level: 1 | 2 | 3 | 4 | 5 | "custom"; parts: PressurePart[]; moments: PressureMoment[] }`, `PressurePart = "intros" | "repeats" | "coldCalls" | "clock" | "talkOver"`, `PressureMoment = { at: number; kind: "intro" | "handover" | "cold-call" | "hard-word" | "repeat" | "nudge" | "talk-over" | "clock" | "time-up" | "ack"; who: string; text: string }` (`at`: seconds from the session's start when the line began). An after-session step that draws nothing (`SavePressure.tsx`, the pattern of `read-along/SaveReadAlongVolume.tsx`) patches the moments onto the session. After steps then run: delay, nervousness, pressure, read-along, recording.

**Review and progress.** `PressureLine` (in the feature folder) renders under the review's summary: "Room pressure: level 3. Introductions, repeats and cold calls." and an ordered list of moments ("0:42 Sam: Justin, what do you think?"); nothing for a session without pressure. Progress: the Blocks and Nervousness tables get a "Pressure" column ("off", "1" to "5", "custom"). The nervousness numbers beside the level are the measure of whether a session felt real.

**Settings (`#/settings`, section "Room pressure", order 55).** Custom switches (five checkboxes); hard words (a text field with Add, a list with a Remove button each; up to 20, each trimmed, at most 40 characters, no repeats whatever the case); "The others speak out loud" (on; off shows captions only); one voice select per participant ("Chosen for you" first, local voices only) with a "Hear it" button. Setting names: `pressure.level`, `pressure.custom`, `pressure.hardWords`, `pressure.voiceOn`, `pressure.voices`, and `pressure.timing` (no screen: `{ firstQuietS, gapS: [min, max], closeAfterS: [min, max], clockS, seed }`, each optional and checked, for tests and tinkering).

**What happens to the teleprompter and the recording.** Free talk has no teleprompter. A recording carries on untouched; it holds my voice only (the others are in my headphones), and the review's moment list gives the times to match.

**The words.** Screen text and every spoken line live in `src/features/pressure/copy.ts` as plain strings and arrays, so the existing tone check reads them. The spoken lines, for approval:
- Introductions: "Morning, everyone. Let's do a quick round of introductions. I'm Maya, I lead the platform team." / "Hi, I'm Sam. I look after customer support." / "Priya, product design. Good to meet you all." Hand-over: "{name}, over to you." After mine: "Thanks, {name}. Let's get going."
- Cold calls: "{name}, what do you think?" / "{name}, where does that stand on your side?" / "{name}, can you walk us through it quickly?" / "{name}, anything blocking you this week?" / "{name}, how long would that take?" / "{name}, do you agree with that?" / "{name}, what would you do first?" / "{name}, can you give us the short version?"
- Hard words: "{name}, can you say a bit about {word}?" / "{name}, quick one: where are we with {word}?" / "{name}, how would you explain {word} to someone new?" / "{name}, sorry, what was that about {word}?"
- Repeats: "Sorry, can you say that again?" / "You broke up there. One more time?" / "Sorry, I missed that. Could you repeat it?"
- Nudges: "{name}? I think you're on mute." / "{name}, are you still there?"
- Talking over: "Sorry to jump in, {name}. Is that the same as last week?" / "Sorry, {name}, just quickly: who owns that?" / "Hang on, {name}. Can we go back a step?"
- After my answer: "Thanks." / "OK, got it." / "Right, thanks. Moving on."
- The clock: "We've got one minute left. {name}, quick update from you?" / "That's time. Thanks, everyone."
`{name}` is the shared `user.name` setting; when it is empty the name and its comma or question mark are dropped and the line starts with a capital. No line repeats in a session until its set is used up. No line says anything about how I speak.

**Not in this job:** script and partner sessions; a session that ends itself; suggesting the next level; hard words taken from "Words I block on"; the others' voices in the recording; pressure marks on the progress charts' points.

## Files

New, `src/features/pressure/`: `feature.ts`, `types.ts`, `levels.ts`, `settings.ts`, `copy.ts`, `lines.ts`, `voices.ts`, `speaker.ts`, `listening.ts`, `director.ts`, `session.ts` (start and stop with the session, the kept pipeline, the moments), `PressureSetup.tsx`, `PressureSettings.tsx`, `PressureClock.tsx`, `SavePressure.tsx`, `PressureLine.tsx`, `pressure.css`.

Changed outside it (three source files):
- `src/features/room/CallStage.tsx:74`: the muted icon shows only while a placeholder is not speaking.
- `src/features/review/ReviewPage.tsx:218`: `<PressureLine session={data.session} />` after `<Summary />`, and its import.
- `src/features/progress/ProgressPage.tsx`: an optional text column on `Table`, used by the Blocks and Nervousness charts.

Tests: new `tests/e2e/pressure.spec.ts` and `tests/unit/pressure/{levels,lines,voices,director,listening,types}.test.ts`; changed `tests/unit/app/pipelines.test.ts` (the pin), `tests/e2e/helpers/mic.ts` (the `Clip` type); new clip `tests/fixtures/audio/late-clean.wav` (9 s of silence, then `clean.wav`; 16 kHz mono 16-bit, about 512 KB) with its entry in `clips.json`.

## Tasks (test first, one commit each; gates after each: `npm run check`, `npm test`, the named browser test)

Environment for every browser run: `SPEAK_COACH_PORT=4180 SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-room-pressure-<role>` (and `TMPDIR` inside it). On this Mac there is no `systemd-run`: run Playwright bare. Don't run `npm ci` or download models. In zsh, quote globs passed to grep (`--include='*.ts'`).

0. Base tallies: on `33fa7cc`, run `npm run check`, `npm test` and `npm run e2e`, save the three logs in `~/.hermes/plans/speak-coach/evidence/room-pressure/base/`, and name any test already failing. Grep `tests/` for pins this job moves (the settings sections, the after-step order, free talk's Start) and list them in the report.
1. The record and the ladder (pure): `types.ts`, `levels.ts`, `settings.ts` with unit tests (the level table above; `pressureOf` refuses a wrong shape; hard words cleaned as stated; timing checked, the clock's default 60).
2. The choice on the practice screen: `copy.ts`, `PressureSetup.tsx`, `feature.ts` (the free kind's entry), `pressure.css`. Browser test of AC1 first. Run `tests/e2e/speech-core.spec.ts` and `whole-app.spec.ts` too: every existing free-talk test now passes through the setup.
3. The voice and the tile: `voices.ts`, `speaker.ts`, the `CallStage.tsx` line, unit tests (natural voices first, novelty and non-local never, pitch always differs, captions only without a local voice).
4. Introductions: `lines.ts` (fill, no repeats, the no-name form of every line with no stray comma or double space), `listening.ts`, `director.ts` (the opening and my turn), `session.ts`. Unit tests with a fake bus, clock and speaker, then the browser test of AC2.
5. Cold calls, the kept pipeline and the saved moments: the `pipeline` entry at 20, the pin in `pipelines.test.ts`, `SavePressure.tsx`, the `late-clean` clip. Unit tests: nothing before 10 s; over 200 seeds the first cold call's time takes at least 20 different whole seconds inside its range; a cold call waits for a pause; no moment while a question waits for my answer; a first word 4 s after a marked turn start is a block from that start, and 2 s after it is none. Then the browser tests of AC3, AC4 and AC10. **(Split point for a two-job Mini: tasks 0 to 5 and 10 are the core job; 6 to 9 the second.)**
6. Repeats and nudges: unit tests (a repeat never fires while my voice is heard or before I have spoken; a nudge only at levels 4 and 5, once a turn), then the browser test of AC5.
7. Talking over: unit tests (never in silence), then the browser test of AC6 with the `session-mix` clip.
8. The clock: `PressureClock.tsx` (`role="timer"`, no red, whole seconds), unit tests, then the browser test of AC7.
9. Hard words and the Settings section: `PressureSettings.tsx` (switches, hard words, voice on/off, voice selects with "Hear it"), then the browser test of AC8.
10. Review and progress: `PressureLine.tsx`, the `ReviewPage.tsx` line, the `ProgressPage.tsx` column, then the browser test of AC9 (sessions seeded with `dbPut`, as the progress test does).
11. Whole suite: `npm run check`, `npm test`, `npm run e2e`; compare failures by name with task 0's logs.
12. Docs & records: a "Room pressure" section in `README.md` (levels, what each part does, hard words, voices, headphones, the timing setting), notes in `CLAUDE.md` (pipeline 20 and why below 30, the `Session.pressure` declaration merge, after-step order, port 4180, the `late-clean` clip), and the plan copied to the evidence folder.

Test notes for the builder. Each browser test: `installSpeechStub(context)` before `goto` (use `msPerWord` 150), `closeFirstRunNote`, click `kind-free`, then the first `expect` on the "Room pressure" radio group. Seed settings with `dbPut(page, "settings", …)` and reload: `user.name`, `headphones.confirmed`, `pressure.level` or `pressure.custom`, and `pressure.timing` to shorten waits (AC3 keeps `firstQuietS` at its default 10 with `gapS: [1, 5]`; AC4 uses the `late-clean` clip with `firstQuietS: 2, gapS: [1, 1]`, so the question ends near 4 s and my first word comes near 9.8 s; AC5 uses `clean`, AC6 `session-mix`, AC7 `clockS: 6, closeAfterS: [3, 4]`). Read what was said with `spokenCalls(page)`; turn its page times into session seconds with `performance.timeOrigin` and the session's `startedAt`. Wait for the review's "Session saved." before reading a session from the database. Use `skipNervousQuestion` after Start and after End.

Forecast: builder 4 to 6 hours of agent time, the browser tests about a third of it; confidence medium (the voice and microphone timing in headless Chrome is the unknown).

## Risks

- **Size.** A new slice the size of a v1 slice, and v1's timing code took four fix rounds. Hence the Full recommendation (question 4).
- **Overlap with `alex-roles`.** That job may also add a line to `ReviewPage.tsx` and `ProgressPage.tsx` (which role a session had). This job's edits there are one component line and one table column, to keep a merge conflict small; whichever job finishes second rebases. Nothing in `src/features/partner/`, `src/shared/` or `src/app/` is edited here.
- **`late-clean` clip unproven.** Nobody has yet played a clip with 9 s of leading silence through Chrome's fake microphone here. If the words after the silence are not heard, AC4's proof moves to the unit test of task 5 with a terminal capture, and the builder says so: that needs a plan amendment, not a quiet swap.
- **Real voices.** macOS voice names and quality differ by system version; headless Chrome has none, so only AC11 (live) proves how they sound. The Settings selects are the fix that needs no code.
- **Declaration merging.** `Session.pressure` is declared from the feature folder, which is less easy to find than a line in `src/shared/types.ts`; the CLAUDE.md note covers it. If `tsc` refuses it, stop and report rather than editing the shared file.
- **Speakers.** Without headphones the others' words would be written as mine; the setup asks once, as the partner does, and cannot check.
- **`speechSynthesis.cancel()` is global.** Safe today: read-along needs a script and the partner needs a partner session, so neither runs beside pressure.
- **Existing free-talk tests** now pass through a setup that enables Start after its first effect; Playwright waits for an enabled button, and task 2 runs those suites to prove it.

## Other things found

- Low: `src/features/partner/feature.ts:21-25` hands non-partner sessions to "the highest other pipeline"; any later pipeline registered above 30 that delegates the same way would recurse without end. The pin in `tests/unit/app/pipelines.test.ts` warns about 30 but not about this.
- Low: `/Users/justin/speak-coach/CLAUDE.md` names a plan path that exists only on the desktop (line 6), the old base commit `ec1c749` (line 79), and has no ports for jobs after v1; it also tells agents to use `systemd-run`, which this Mac does not have.
- Low: three features now wrap `speechSynthesis` on their own (`read-along/speaker.ts`, `partner/voice.ts`, and this job's `speaker.ts`); one shared local-voice speaker would be a later tidy-up, once `alex-roles` has landed.
