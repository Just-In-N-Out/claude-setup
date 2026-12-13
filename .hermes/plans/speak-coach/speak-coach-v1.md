# speak-coach-v1: a practice room for speaking on calls

Plan written 2026-12-13 by the planner. Revised the same day after your answers: the practice partner is now free and runs on this computer, with no Claude key and no paid service. Plan only: nothing is built, no repo exists yet.
New repo (the first builder creates it): `/home/justin/speak-coach`. Personal identity (`Just-In-N-Out`), not Leorna. No remote, no push.
Evidence folder: `~/.hermes/plans/speak-coach/evidence/speak-coach-v1/`.
Planner's probe receipts (scripts, logs, the six test clips): `~/.hermes/plans/speak-coach/evidence/speak-coach-v1/planner-probes/`.
Models already downloaded by the planner (the builders can reuse them, the link is slow): `~/.cache/speak-coach-v1-planner/models/`.

## Questions for Justin

None open. Decided on 2026-12-13 (your words are in "Justin's answers" at the end):

- **Recording:** one video, the shared screen with your camera in the corner.
- **Wrong marks:** one click in the review, "not a block" or "not a filler" (AC11 below).
- **Build:** one base builder, then up to five at once, then a joiner.
- **Practice partner:** free. No Claude key, no paid service, no account. It runs on your computer (see "The practice partner"). The planner picked the model; it is a setting, so it can be swapped later without a rebuild.

## What you asked for (playback)

A browser app, on your own machine, where you practise speaking the way you speak on Zoom. Two problems, kept apart: your **stammer** (you freeze on a word, most often the first one) and **filler words** ("um", "uh"). You record yourself with camera and screen share, read from a teleprompter that follows your voice and waits when you block, can have a voice read along with you, get a quiet cue when you say a filler, and review the recording afterwards with the fillers, blocks and repeats marked and counted over time. Around that: a drill for opening words and your own name, a two-minute warm-up, a nervousness rating before and after, your own voice played back slightly late in headphones, and an AI partner that makes small talk like a real call. The room looks like a call: your camera as a tile next to other participants. Everything stays on your machine, the AI partner included: it is a small free model that runs in your browser, with no key, no account and nothing to pay.

The app supports practice. It does not treat or cure stammering, and it says so.

## Acceptance criteria (all proposed: you gave none; "go" approves them)

Each one has one named test. The four at the end are tagged `(live)`: only you can check them, with your real voice, camera, headphones and graphics card.

- AC1 (proposed): Given the app is open and the camera is allowed, when I start a practice session, the room shows my live camera as a call tile, three placeholder participants with names, and a call toolbar along the bottom. Test: `AC1 room shows my camera tile beside three placeholder participants`.
- AC2 (proposed): Given I am in the room, when I share my screen, record for 4 seconds, stop and reload the page, the session still holds one video that shows the shared screen with my camera in the corner, carries my microphone's sound, and reports a length of 4 seconds give or take 1.5. Test: `AC2 recording holds screen and camera with sound and survives a reload`.
- AC3 (proposed): Given a saved recording, when I press Download, the browser saves a `.webm` file named with the session's date, the same size as the stored video. Test: `AC3 download saves the recording as a webm file`.
- AC4 (proposed): Given a script and a voice reading its first sentence, the teleprompter strip sits at the top centre of the room (right under where the camera is), and its highlight moves on its own to the word being said and reaches the last word. Test: `AC4 teleprompter follows the spoken words under the camera`.
- AC5 (proposed): Given a voice that stops for 2.5 seconds in the middle of a sentence, the highlight stays on the word not yet said for the whole silence and never moves ahead, the strip shows its calm waiting state, and it carries on to the end once the voice continues. Test: `AC5 teleprompter waits during a silent block and then carries on`.
- AC6 (proposed): Given read-along is on at 60% volume, the read-along voice speaks each phrase of the script with a voice that runs on this computer, at volume 0.6, and starts the next phrase only after I have reached the end of the current one; at volume 0 it says nothing. Test: `AC6 read-along voice speaks each phrase at the chosen volume and waits for me`.
- AC7 (proposed): Given a script session and a voice that says um or uh four times, a small Pause cue shows within 2 seconds of each of the four; with a voice that says none, it never shows. Test: `AC7 a quiet pause cue shows for each filler and never for clean speech`.
- AC8 (proposed): Given a free-talk session with no script and the same voice with four fillers, the review shows the words I said and marks at least three of the four fillers, and the Pause cue shows after the phrase ends. Test: `AC8 free talk without a script still marks the fillers`.
- AC9 (proposed): Given a finished 30-second script session, the review shows the video beside the transcript with 4 fillers, 2 blocks and 3 repeats marked, each kind with its own shape and a text label (never colour alone), and the summary reads 4 fillers, 2 blocks, 3 repeats and a pace between 150 and 168 words a minute. Test: `AC9 review marks and counts fillers blocks and repeats`.
- AC10 (proposed): Given that review, when I choose a marked word, the playback jumps to within half a second of when I said it. Test: `AC10 choosing a marked word jumps the playback to it`.
- AC11 (proposed): Given that review, when I mark a block as "not a block", the block count drops by one and the word loses its mark, and both stay that way after a reload. Test: `AC11 dismissing a wrong mark updates the counts and stays after reload`.
- AC12 (proposed): Given three saved sessions, the Progress page charts fillers per minute, blocks, pace, and nervousness before and after, session by session, and gives the same numbers in a table. Test: `AC12 progress charts fillers blocks pace and nervousness across sessions`.
- AC13 (proposed): Given the opening-words drill with my introduction set, when a voice says it without stopping the drill says "Said smoothly" and moves to the next opener; when a voice stops before "Justin" and before "web", the drill logs both words, and "Words I block on" lists each with a count of 1, still there after a reload. Test: `AC13 opening drill moves on after a smooth opener and logs the words I blocked on`.
- AC14 (proposed): Given I start the warm-up, it leads me through breathing, then humming, then slow phrases, with a visible countdown, and finishes in 110 to 130 seconds; Skip ends it at once. Test: `AC14 warm-up runs breathing humming and slow phrases in about two minutes`.
- AC15 (proposed): Given I start and end a session, I am asked how nervous I feel (0 to 10) before and after, and both answers are saved with that session and are still there after a reload. Test: `AC15 nervousness before and after is saved with the session`.
- AC16 (proposed): Given "Hear myself late" is on at 120 ms, my microphone is played back through a delay of 120 ms (default 75 ms, range 50 to 200 ms), moving the slider changes the delay, and turning it off stops the playback. Test: `AC16 delayed feedback plays my voice back late by the chosen time and stops when off`.
- AC17 (proposed): Given partner mode with the built-in partner, Alex opens with a greeting and a question, shown as its caption and read aloud by a voice that runs on this computer; when I say a sentence and press Done, my words show as my caption and Alex answers within 2 seconds with a different line from the built-in list, shown as its caption and read aloud. Test: `AC17 practice partner hears my turn and answers with its caption`.
- AC18 (proposed): Given a small local model is installed in the models folder and chosen in Settings, partner mode shows "Getting Alex ready" while it loads the model from this machine, and Alex's answer to my turn is written by that model: plain text of one or two sentences and at most 240 characters, shown as its caption while it streams, marked "Local model", and read aloud. Test: `AC18 practice partner answers from a model that runs on this machine`.
- AC19 (proposed): Given the chosen model is not installed, or it does not load, partner mode still starts and Alex talks from the built-in list, and a one-line note says "Built-in questions" and names the command that downloads the model. Test: `AC19 partner falls back to built-in questions when the model is missing or does not load`.
- AC20 (proposed): Given a full script session with recording, then review and progress, then one partner turn answered by the built-in partner and one answered by a local model, the browser makes no request to any address but the app's own, and the page is served with a content security policy that forbids them. Test: `AC20 a full practice session sends nothing off this machine`.
- AC21 (proposed): The About screen and the first-run note say the app supports practice, does not treat or cure stammering, and suggest seeing a speech-language therapist; no screen text uses a word from the blaming-words list. Test: `AC21 about note says practice support and suggests a speech therapist`.
- AC22 (proposed): The room, review, drill, warm-up, progress and settings screens have no serious or critical automated accessibility finding, and a script session can be started and ended with the keyboard alone. Test: `AC22 main screens pass the accessibility scan and a session runs by keyboard`.
- AC23 (proposed) (live): In Chrome on the Windows desktop, with your real camera, microphone and headphones, a two-minute script session while sharing another window: the teleprompter follows your voice and waits when you stop, the recording plays back with picture and sound, and it kept moving while the other window was in front.
- AC24 (proposed) (live): Reading the built-in "Filler check" script (five written ums and uhs), the Pause cue shows for at least four of the five as you say them and the review marks at least four; and a three-second stop you make on purpose in the middle of a sentence is marked as a block.
- AC25 (proposed) (live): With headphones on, the read-along voice is heard through them and gets quieter with the slider, and "Hear myself late" plays your own voice audibly late.
- AC26 (proposed) (live): In Chrome on the Windows desktop, after the partner model has been downloaded once, a five-turn chat in partner mode: the note says "Local model", each of Alex's replies starts within about 5 seconds and reads as sensible small talk, and nothing asks you for a key or an account.

## What the planner checked first (probes, 2026-12-13)

All run on this desktop in headless Chrome 158 (Playwright 1.66), with speech clips made by a local text-to-speech voice. Logs are in `planner-probes/`.

| Question | Result | Receipt |
|---|---|---|
| Do a fake camera, a fake microphone fed from a WAV file, screen share and recording work headless here? | Yes, all four. A 3-second recording was 166 KB of WebM (VP8 + Opus). The recorded file reports no length, so the app has to write it in. No speech voices exist headless. | `media-probe.log` |
| Does Whisper in the browser keep "um" and "uh"? | base.en kept 3 of 4 on a clear clip, with word times, and wrote part-words ("Ja, Ja Ja Justin"). It stretches a word across a silence, so it cannot time a block. Research says it drops most fillers on real voices unless prompted. Runs with local files only: 1.2 to 1.9 s per clip on CPU. | `whisper-probe-node.log`, `whisper-probe-browser.log` |
| Does Vosk (a small streaming recogniser, 41 MB) hear fillers? | Free dictation: no ("um" became "am", "uh" became "or"). Given a word list (the script's words plus um, uh, er, ah, erm, hmm): yes, 4 of 4, none on the clean clip, exact word times, first results about half a second behind the voice. | `vosk-probe-1.log`, `vosk-probe-2.log` |
| Does it time a block and catch repeats? | Yes. The 2.5 s and 2.0 s silences came out as gaps of 3.3 s and 2.8 s before "justin" and "web"; "to to", "the the", "but but but" all came out; "juh, juh, juh, Justin" came out as "justin [unk] justin". | `vosk-probe-2.log`, `vosk-probe-3.log` |
| A catch | While the voice is silent, Vosk's running guess sometimes adds the **next script word before it is said** (it guessed "justin" 0.5 s into the silence, then took it back). The follower must not trust a last word until voice has been heard for it. | `vosk-probe-1.log`, line "block GRAMMAR partials" |
| Can it spot fillers with no script (a list of only um/uh)? | Poorly: 2 of 4. So free talk needs a second step (below). | `vosk-probe-2.log`, lines "SPOT" |
| The 30-second test session used by AC9 | 4 fillers at 1.08, 2.58, 4.20, 6.54 s; repeats "to", "the", "but"; gaps of 3.33 s and 2.79 s; 47 spoken words in 17.73 s of speech = 159 words a minute. | `vosk-probe-3.log`, line "MIX finals" |
| Words Vosk does not know | Ignored with a warning; the rest of the sentence is still followed. | `vosk-probe-3.log`, line "OOV finals" |

Not proven: any of this on your real voice. The clips are a clear synthetic voice. That is what AC23 and AC24 are for, and why the thresholds are settings.

Not probed in the 2026-12-13 revise: the partner's local model. Its sizes and hashes come from the Hugging Face listing; no agent has run it. Slice E's first task checks the tiny test model in headless Chrome, and AC26 is the check of the real one on your graphics card.

## Approach

### The app in one picture

```
Start a session ──> (warm-up, optional) ──> nervous? 0-10 ──> THE ROOM ──> End ──> nervous? 0-10 ──> Review
   script / free talk / partner                                  │
                                                                 ├ teleprompter strip (top centre, under the camera)
Other screens: Drill · Warm-up · Review (list) · Progress        ├ your camera tile + participant tiles (+ shared screen)
               Settings · About                                  ├ Pause cue on your tile
                                                                 └ toolbar: Record · Share screen · Script · Read-along · Hear myself late · Done · End
```

### Stack

- **Vite + TypeScript + Preact** (with `@preact/signals`). One small framework: there are a dozen interactive screens, and five builders work more safely with components than with hand-rolled DOM. No UI kit, no chart library (the four charts are plain SVG).
- **IndexedDB** through the small `idb` wrapper. Recordings are stored as Blobs in it.
- **One small Node server** (`server/index.mjs`, Node's own `http`, no Express). It serves the built app with the headers the speech engines need, and serves the model files. It has no API routes and connects to nothing. It listens on `127.0.0.1` only. In development the Vite dev server mounts the same handler.
- **Tests:** Vitest for the rules (pure functions), Playwright for every AC, in headless Chrome with a fake camera and a fake microphone fed from WAV files.
- **Chrome only** (Windows desktop first; Chrome on the Mac should behave the same). Not built for Safari or Firefox.

### Repo layout

```
speak-coach/
  package.json  package-lock.json  .npmrc  tsconfig.json  vite.config.ts  playwright.config.ts  index.html
  server/
    index.mjs            start: static files, model files, headers
    handler.mjs          the request handler (shared with the Vite dev server)
  scripts/
    fetch-models.mjs     downloads the models (speech; --partner; --test), resumes, checks sha256
  tools/fixtures/        make-clips.mjs + its own package.json (text-to-speech; not installed by default)
  src/
    main.tsx
    app/                 shell, router, feature registry, practice host, session controller
    shared/              types.ts, bus.ts, db.ts, settings.ts, copy.ts, testids.ts
    styles/              tokens.css, base.css
    speech/              capture worklet, voice detector, engines, follower, rules, pipelines   (slice F2)
    features/
      about/             (F1)        speech-core/  (F2: registers the real pipeline)
      room/  recording/  (A)
      scripts/  teleprompter/  read-along/   (B)
      cues/  review/  progress/              (C)
      drill/  warmup/  nervousness/  delay/  (D)
      partner/                               (E: brain, lines, built-in, pick, clean, model-brain + worker)
  tests/
    unit/                Vitest
    e2e/                 Playwright: one spec file per slice, helpers/
    fixtures/audio/      clean.wav fillers.wav repeats.wav block.wav partword.wav session-mix.wav + clips.json
```

Every feature is a folder with a `feature.ts`. The app finds them with `import.meta.glob("../features/*/feature.ts")`, so a slice adds its folder and edits no shared file.

### How the app hears you (the main decision)

Four options were on the table. The probes decided it.

| Option | For | Against | Verdict |
|---|---|---|---|
| Chrome's own speech recognition | Nothing to download | Sends your voice to Google; strips "um" | No |
| Whisper alone, in the browser | Good text, part-words kept, local | Not live (works on finished chunks); drops fillers on real voices; cannot time a silence | Not alone |
| Vosk alone, in the browser | Truly live, exact timing, hears fillers when given a word list | Free dictation is rough and loses "um" | Not alone |
| A local Python server with a bigger verbatim model on the GPU | Best accuracy | Python and CUDA setup, desktop only, a second service to run | Later, if needed |

**Chosen: Vosk for everything live and for all timing, Whisper for the words when there is no script.** Both run in the browser from files on this machine.

1. **Microphone to numbers.** One audio worklet turns the microphone into 16 kHz mono samples, keeps them (for the review and for re-checking), and measures voice against silence in 20 ms steps (loudness against a moving noise floor).
2. **When there is a script (script sessions, the drill):** Vosk listens with a word list made of the script's words plus `um uh er ah erm hmm` and `[unk]` (anything else). It reports words about half a second behind your voice, with a start and end time for each.
   - **Following:** the follower keeps the index of the next word you should say. A heard word that matches one of the next 8 script words moves it there. A heard word equal to the one you just said is a **repeat**. One of the six filler sounds is a **filler**. Anything else is ignored.
   - **Not jumping ahead:** a word that is the last of a running guess only counts once it has stayed for 400 ms *and* at least 120 ms of voice was heard since the word before. That stops the "guesses the next word during a silence" problem the probe found. Finished results always count.
   - **Block:** the time between the end of one word and the start of the next. 1.5 s or more inside a sentence is a block on the word that came after. 3.0 s or more before the first word of a sentence (or after "Go" in the drill) is a block on that first word: that is the freeze at the start. While it waits, the strip shows a calm waiting state; nothing flashes.
3. **When there is no script (free talk, the partner):** each chunk of speech (closed by one second of silence, or at 15 s) goes to Whisper for its words. Then Vosk runs over the same chunk with *those* words plus the filler sounds as its word list. That gives fillers, repeats and exact times in unscripted speech with the same rules as above. The Pause cue therefore comes one to four seconds after the chunk, not within half a second. A gap of 2.0 s or more between words in one turn, or 3.0 s before the first word of a turn, is marked "block or long pause", because without a script the app cannot tell a block from a pause you chose.
4. **Pace** is spoken words (fillers left out) divided by the minutes you were actually speaking (words less than 1.5 s apart count as one stretch). **Silent pauses** (0.5 to 1.5 s with no filler) are counted too, as a good thing.
5. **Prolonged sounds** ("ssssso") are not detected as such in v1. With a script, a long struggle on a word still shows as a block, because no word arrives. Listed under "Later".

Models: Vosk `vosk-model-small-en-us-0.15` (41 MB) through `vosk-browser` 0.0.8, and Whisper `Xenova/whisper-base.en` (quantised, 77 MB) through `@huggingface/transformers` 4.3.2, on the graphics card when Chrome offers a real one, else on the CPU. Both sit behind two small interfaces (`Recognizer`, `Transcriber`), each with a fake for unit tests, so either can be swapped later.

### The room and the recording (slice A)

- Your camera is a tile. Three placeholder participants sit beside it: drawn avatars with first names, no photos of real people, a muted icon, nothing moving. In partner mode one of them is "Alex, practice partner", with a ring while it speaks and its caption under it.
- **Share screen** asks Chrome for a window or screen. The shared screen takes the big area and the tiles move to a column on the right, as Zoom does.
- **Recording:** the shared screen (or the tiles when nothing is shared) is drawn to a 1280×720 canvas with your camera in the bottom-right corner, 15 frames a second, and recorded with your microphone as WebM (VP8 + Opus). The drawing is ticked from a Web Worker, not from the page's own timers, because Chrome slows a page's timers when another window is in front and the recording would freeze (AC23 checks this for real).
- Chunks are written to IndexedDB every 5 seconds, so a crash loses seconds, not the session. On stop they become one Blob and its length is written into the file (`fix-webm-duration`), or the review could not jump around in it.
- **Download** saves `speak-coach-YYYY-MM-DD-HHMM.webm`.

### Teleprompter and read-along (slice B)

- **Scripts:** a small library (paste or type, title, saved locally). Two built in: a short welcome script and "Filler check" (used by AC24).
- **The strip** is a narrow column, about 30 characters wide, three lines tall, at the top centre of the room: the place closest to a camera that sits above the screen. The line you are on is the top one and the largest. Said words dim; the next word carries a soft underline. When you block, that underline "breathes" slowly (with reduced motion: it stays still and a small "take your time" appears). Text size is adjustable (28 to 56 px).
- **Read-along (choral speech):** the script is cut into phrases at punctuation, eight words at most. The voice says a phrase; you say it with it. It starts the next phrase only when your position is within two words of the end of the current one, so it never runs ahead of a block. `R` repeats the phrase. Volume 0 to 100% and pace are sliders; the volume used is saved with each session so you can see yourself fading it out.
- The voice is the browser's speech synthesis, and **only voices that run on this computer** are offered (Chrome's "Google" voices send the text to Google; they are filtered out).
- **Headphones:** read-along, the partner's voice and "Hear myself late" all need them. Through speakers the recogniser would hear the voice instead of you. The app asks once, plainly, before turning any of the three on.

### Cues, review, progress (slice C)

- **Pause cue:** a small amber "Pause" pill on the edge of your tile, for 1.2 s per filler. No sound, no count on screen while you talk (a running count raises nerves). It can be turned off.
- **Review:** the video on the left with a timeline that carries the marks; the transcript on the right. Fillers have a dotted underline and a small "um" tag, blocks show as a gap marker with the seconds ("▮▮ 3.3 s"), repeats have a double underline and "×2". Clicking any word jumps the video there. Each mark has "not a block / not a filler / not a repeat".
- **The summary is a sentence, not a wall of numbers:** "You spoke for 0:18 at 159 words a minute, with 4 fillers, 2 blocks and 3 repeats, and 0 silent pauses." A table of the same figures sits under it.
- **Progress:** four small line charts over sessions (fillers per minute, blocks, pace, nervousness before and after), each with its table. No red, no "worse" arrows.
- **Your data:** every session can be deleted; Settings shows how much space the recordings take and has "Delete everything".

### Drill, warm-up, nervousness, delayed feedback (slice D)

- **Opening-words drill:** cards, one at a time. First your own introductions (your name is asked on first run: "Hi, I'm Justin.", "My name is Justin.", and one you write yourself), then common openers ("Good morning everyone.", "Thanks for having me.", "Can everyone hear me?", "Quick update from my side.", "So, the first thing is…"). Press Start, say it. If every word arrived with no block and no repeat: "Said smoothly", next card. If not: "That one took a moment: 'Justin'. Once more, slowly?" with Again and Next. Each attempt is saved. **Words I block on** lists the words, most often first, fed by the drill and by script sessions, and "Practise these" makes a drill of the cards that hold them.
- **Warm-up, 120 seconds:** settle (10 s), breathing in for 4 and out for 6, four times (40 s), humming on one easy note (30 s), four slow phrases with a stretched first sound (40 s). A countdown, a Skip button, nothing to score.
- **Nervousness:** one question before and after each session, a 0 to 10 slider ("calm" to "very nervous"), skippable. Saved on the session.
- **Hear myself late:** your microphone, through a delay, into your headphones. 50 to 200 ms, default 75. The panel says that the computer adds a little of its own and that Bluetooth headphones add a lot (wired work best).

### The practice partner (slice E)

Free, and on this machine: no key, no account, no paid service, and nothing sent anywhere.

- You talk; your turn ends when you press **Done** (Space), or after 4 seconds of silence (adjustable, can be off). It is not shorter because a block must not end your turn.
- Your turn is turned into text on this machine (Whisper) and shown as your caption. Alex's answer is made on this machine too, shown as Alex's caption and read aloud with a local voice. Alex speaks first, with a greeting and a question from the built-in list, as a colleague does at the start of a call.
- **Alex has two forms behind one small interface (`PartnerBrain`), and the app picks one when partner mode starts:**
  1. **Local model.** A small open chat model that runs inside Chrome on your graphics card (WebGPU), through `@huggingface/transformers`, the library the app already uses for Whisper. The model is `HuggingFaceTB/SmolLM2-1.7B-Instruct` in its 4-bit form (Apache-2.0 licence, 1.11 GB). You download it once with `npm run models:partner`; it sits in `~/.cache/speak-coach/models/` and is served from there like the speech models. It runs in a worker, loads when you choose partner mode ("Getting Alex ready…" with a progress bar) and stays loaded until the page is closed.
  2. **Built-in questions.** No model at all: a list of about 60 call-style lines (greetings, openers, follow-ups by topic, short answers, wrap-ups) and a few plain rules. A topic word in your turn (weekend, project, team, deadline, holiday, weather…) picks a follow-up on that topic. A question from you gets a short answer and a question back. A very short turn gets "tell me a bit more". No line is said twice in a session, and after twelve turns Alex wraps up. Answers come at once.
- **Which one (`pick.ts`, a pure function):** the local model when the setting allows it, its files are installed (the page asks with `HEAD /models/<id>/config.json`), and Chrome offers a real graphics adapter (not a software fallback) with half-float support (`shader-f16`, which the 4-bit file needs); otherwise built-in questions. A one-line note in the partner panel always says which: "Local model" or "Built-in questions", the second with the command that downloads the model.
- **If the model lets you down mid-chat:** it does not load, the graphics device is lost, or no word arrives within 20 seconds. Alex answers that turn from the built-in list and stays on it for the rest of the session. You are never left waiting.
- **The request to the model:** the system prompt below, the last eight turns, at most 60 new tokens, sampling on (temperature 0.7, top-p 0.9, repetition penalty 1.1). The answer streams into the caption word by word.
- **Tidying the answer (`clean.ts`, a pure function):** markdown, emoji and a leading "Alex:" are removed; the text is cut at the end of the second sentence or at 240 characters. An empty answer, or one that mentions your speech (stammer, stutter, filler, "um") when your own turn did not, is replaced by a built-in line.
- System prompt (draft): "You are Alex, a friendly colleague on a video call with the user, who is practising speaking. Keep it natural small talk or light work talk. Reply in one or two short sentences and usually end with a simple follow-up question. Be patient and warm. Never mention their speech, pauses, fillers or stammer unless they ask you to. Plain text only: it will be read aloud."
- **The server has no part in it:** no partner route, no key file, nothing to set up. The page loads the model files from the app's own address, as it does for Whisper.

```ts
// src/features/partner/brain.ts  (slice E's own file)
export interface PartnerTurn { who: "me" | "partner"; text: string }
export interface PartnerBrain {
  id: "model" | "built-in";
  load(onProgress?: (fraction: number) => void): Promise<void>;      // built-in: resolves at once
  reply(turns: PartnerTurn[], onText: (textSoFar: string) => void, signal: AbortSignal): Promise<string>;
}
// Settings (store `settings`): "partner.use" = "auto" | "built-in"   (default "auto")
//                              "partner.model" = { id: string; dtype: string; device: "webgpu" | "wasm" }
//                              default { id: "HuggingFaceTB/SmolLM2-1.7B-Instruct", dtype: "q4f16", device: "webgpu" }
```

### Privacy

- The page is served with `Content-Security-Policy: default-src 'self'; connect-src 'self'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self' blob:; media-src 'self' blob:; img-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; font-src 'self'`. The browser itself refuses to talk to anything else.
- Models are downloaded once by `npm run models` (speech) and `npm run models:partner` (the partner) into `~/.cache/speak-coach/models/` and served from there. Fonts are bundled. No analytics, no error reporting, no CDN.
- Nothing calls out: not the page, and not the server, which has no API routes and no code that connects anywhere. The only code that goes online is the models script, which you run by hand.

### Look and feel

The room is a call, so the room looks like one. Everything around it is the green room: the quiet place where a speaker gets ready.

- **Colour:** Stage `#1B2A2A` (the room, a deep pine slate), Tile `#243636`, Paper `#F3F6F4` (every other screen, a cool pale sage), Ink `#15201F`, Calm `#2F7D6B` (actions, "go ahead"), Pause `#E6B450` (the cue and filler marks). Blocks use `#7A6FD0`, repeats `#3D8FB8`. **No red for anything about your speech.** Red appears once: the recording dot.
- **Type:** one family, Atkinson Hyperlegible Next (made for easy reading, bundled). Sizes 14, 16, 20, 25, 31, 39. Numbers use the same face with tabular figures. Sentence case everywhere.
- **Layout:**

```
ROOM (dark)                                         REVIEW (light)
┌────────────────────────────────────────────┐      ┌──────────────────────────────────────────────┐
│        ┌ my name is Justin, and I ┐        │      │ You spoke for 0:18 at 159 words a minute,     │
│        │ work on web              │ strip  │      │ with 4 fillers, 2 blocks and 3 repeats.       │
│        └ infrastructure.          ┘        │      ├───────────────────────┬──────────────────────┤
│ ┌──────────────────────────────┐ ┌──────┐  │      │                       │ So, [um] I wanted to │
│ │                              │ │ You ●│  │      │        video          │ talk about [er] the  │
│ │      shared screen           │ ├──────┤  │      │                       │ new project …        │
│ │                              │ │ Maya │  │      │ ──●──●────▮▮────▮▮──  │ My name is ▮▮3.3s    │
│ └──────────────────────────────┘ ├──────┤  │      │      timeline         │ Justin, and I …      │
│ ● Rec 0:42 │ Share │ Script │ …  │ End  │  │      └───────────────────────┴──────────────────────┘
└────────────────────────────────────────────┘
```

- **The one thing to remember it by:** the script waits with you. The next word's underline breathes while you find the word, and moves the moment you say it.
- **What changed after checking the plan against the usual defaults:** not near-black with one bright accent (a tinted slate, and only the room is dark); no stat tiles with big numbers (a sentence, then a table); no monospace for labels (tabular figures of the one face); no identical rounded cards (tiles are tiles, everything else is plain rows); no uppercase eyebrow labels.
- Quality floor: visible keyboard focus, reduced motion respected, contrast at AA or better, every control reachable by keyboard, marks never by colour alone.

### The words (tone)

Supportive, plain, never blaming. Samples the builders start from (kept in `src/shared/copy.ts` and each feature's `copy.ts`):

| Where | Text |
|---|---|
| First-run note and About | "Speak Coach helps you practise. It doesn't treat or cure stammering, and it isn't a replacement for a speech-language therapist. If your stammer gets in your way, a therapist can help in ways an app can't." |
| Strip, waiting | "Take your time." |
| Cue | "Pause" |
| Drill, smooth | "Said smoothly." |
| Drill, blocked | "That one took a moment: 'Justin'. Once more, slowly?" |
| Review, free talk gap | "Block or long pause, 2.4 s" |
| Headphones | "Put headphones on first. Through speakers the app hears itself instead of you." |
| Partner, where it runs | "Alex runs on this computer. Nothing you say leaves it." |
| Partner, loading | "Getting Alex ready…" |
| Partner, local model | "Local model" |
| Partner, built-in | "Built-in questions. For freer replies, run `npm run models:partner` once in the app's folder, then reload." |

Blaming-words list for AC21 (never in screen text, whole words, any case): fail, failed, failure, bad, wrong, mistake, poor, worse, struggle, "fix your". Claims are handled by the note itself: the only place the word "cure" appears is the sentence saying the app does not.

## Shared contracts (the base builder writes these first; the others build against them)

```ts
// src/shared/types.ts
export type SessionKind = "script" | "free" | "partner" | "drill";
export type EventType = "filler" | "block" | "repetition";

export interface Word { text: string; start: number; end: number; conf: number; scriptIndex?: number } // seconds from session start

export interface SpeechEvent {
  id: string; sessionId: string; type: EventType;
  start: number; end: number;      // seconds from session start
  word: string;                    // filler: the sound heard; block: the word after the gap; repetition: the repeated word
  count?: number;                  // repetition: how many extra times
  sentenceStart?: boolean;         // block: it was the first word of a sentence or turn
  dismissed: boolean;              // set in review: "not a block / filler / repeat"
}

export interface Metrics {
  words: number; phraseSeconds: number; wpm: number;
  fillers: number; fillersPerMinute: number;
  blocks: number; blockSeconds: number; repetitions: number; silentPauses: number;
}

export interface Session {
  id: string; kind: SessionKind; startedAt: number; durationMs: number;
  scriptId?: string; scriptText?: string;
  nervousBefore?: number; nervousAfter?: number;              // 0-10
  aids: { readAlongVolume: number; delayMs: number | null };  // which help was on
  hasVideo: boolean; metrics: Metrics | null;
}
```

```ts
// src/speech/rules.ts
export const FILLERS = ["um", "uh", "er", "ah", "erm", "hmm"] as const;
export const RULES = {
  blockMidSentenceS: 1.5,    // script: gap before a word inside a sentence
  blockSentenceStartS: 3.0,  // gap before the first word of a sentence, a turn, or after "Go"
  blockFreeTalkS: 2.0,       // no script: gap between two words of one turn
  phraseGapS: 1.5,           // words closer than this are one stretch of speech (pace)
  silentPauseS: [0.5, 1.5],  // a pause this long with no filler next to it
  followWindow: 8,           // how many words ahead the follower may jump
  stableMs: 400,             // a last guessed word must stay this long...
  voicedMsForWord: 120,      // ...and this much voice must be heard since the word before
  chunkCloseS: 1.0,          // no script: silence that closes a chunk for Whisper
  chunkMaxS: 15,
  endOfTurnS: 4.0,           // partner: silence that ends my turn (0 = only the Done key)
  cueWithinS: 2.0,
};
// The user can change the three block thresholds and endOfTurnS in Settings.
```

```ts
// src/speech/engine.ts
export interface Recognizer {            // Vosk
  load(onProgress?: (fraction: number) => void): Promise<void>;
  open(opts: { wordList?: string[] }): RecognizerStream;   // no wordList = free dictation
}
export interface RecognizerStream {
  feed(pcm16k: Float32Array): void;                        // samples in -1..1 (the probe: do not scale to int16)
  onPartial(cb: (words: string[]) => void): void;
  onFinal(cb: (words: Word[]) => void): void;
  finish(): Promise<Word[]>;
  close(): void;
}
export interface Transcriber {           // Whisper
  load(onProgress?: (fraction: number) => void): Promise<void>;
  transcribe(pcm16k: Float32Array): Promise<{ text: string; words: { text: string; start: number; end: number }[] }>;
}
```

```ts
// src/shared/bus.ts  (one typed event bus; features subscribe, the session controller and the speech pipeline publish)
export interface BusEvents {
  "session:start": { session: Session };
  "session:end": { session: Session };
  "speech:level": { rms: number; voiced: boolean; t: number };
  "speech:words": { words: Word[] };                        // newly settled words
  "speech:position": { index: number; waitingMs: number };  // script modes: next expected word, and how long we have waited
  "speech:event": { event: SpeechEvent; live: boolean };
  "speech:chunk": { text: string; words: Word[] };          // no script: one finished chunk
}
```

```ts
// src/app/registry.ts
import type { ComponentType } from "preact";
import type { Signal } from "@preact/signals";

export interface Participant { id: string; name: string; kind: "placeholder" | "partner"; speaking: Signal<boolean>; caption: Signal<string> }

export interface Feature {
  id: string;
  routes?: { path: string; component: ComponentType; nav?: { label: string; order: number } }[];
  room?: {
    stage?: { priority: number; component: ComponentType };   // highest priority wins; the base ships a plain one at 0
    strip?: ComponentType;                                    // top centre
    selfBadges?: ComponentType[];                             // drawn on my tile
    overlays?: ComponentType[];
    toolbar?: { order: number; component: ComponentType }[];
    participants?: Participant[];
    sessionKinds?: { kind: SessionKind; label: string; setup?: ComponentType<{ onReady: (opts: object) => void }> }[];
    beforeSession?: ComponentType<{ session: Session; onDone: (patch: Partial<Session>) => void }>[];
    afterSession?: ComponentType<{ session: Session; onDone: (patch: Partial<Session>) => void }>[];
  };
}
// src/app/features.ts:  export const features = Object.values(import.meta.glob("../features/*/feature.ts", { eager: true })).map((m: any) => m.default as Feature);
```

IndexedDB, database `speak-coach`, version 1, **all stores created by the base** so no slice ever bumps the version:

| Store | Key | Holds |
|---|---|---|
| `sessions` | `id` (index `startedAt`) | `Session` |
| `words` | `sessionId` | `Word[]` |
| `events` | `id` (index `sessionId`) | `SpeechEvent` |
| `media` | `"<sessionId>:video"`, `"<sessionId>:audio"`, `"<sessionId>:chunk:<n>"` | Blob |
| `scripts` | `id` | `{ id, title, text, builtIn }` |
| `drillAttempts` | `id` (index `phrase`) | `{ id, phrase, at, smooth, blockedWords, startLatencyMs }` |
| `wordStats` | `word` | `{ word, blocks, attempts, lastAt }` |
| `partnerTurns` | `sessionId` | `{ who: "me" \| "partner", text, at, source?: "model" \| "built-in" }[]` |
| `settings` | `name` | any value |

Server: no API routes. `GET` or `HEAD /models/<path>` serves a file from the models folder or answers 404 (never the app's page), so the page can ask whether a model is installed. Settings the partner reads (store `settings`): `partner.use` and `partner.model`, as in "The practice partner".

Test ids every slice can rely on (`src/shared/testids.ts`): `start-session`, `kind-script`, `kind-free`, `kind-partner`, `end-session`, `room`, `self-tile`, `participant`, `strip`, `strip-word` (with `data-index` and `data-state="said|next|ahead"`; the strip carries `data-waiting="true|false"`), `pause-cue`, `toolbar`, `nervous-slider`, `nervous-save`.

## Slices and order

```
F1 Base ──┬──> F2 Speech core ──┬──> B Teleprompter + read-along ──┐
          │                     ├──> C Cues + review + progress ───┤
          │                     ├──> D Drill + warm-up + delay ────┼──> I Join + whole-app checks
          │                     └──> E Practice partner ───────────┤
          └──> A Room + recording ─────────────────────────────────┘
```

| Slice | Builds | Owns (files) | Needs | Criteria it proves |
|---|---|---|---|---|
| F1 Base | repo, toolchain, server, shell, storage, contracts, plain practice host with a fake speech pipeline, test harness, About | root files, `server/`, `scripts/`, `src/app/`, `src/shared/`, `src/styles/`, `src/features/about/`, `tests/e2e/helpers/`, `tests/fixtures/` | nothing | the tone note (21) |
| F2 Speech core | capture, voice detector, Vosk and Whisper engines, follower, rules, both pipelines | `src/speech/`, `src/features/speech-core/`, `tests/unit/speech/` | F1 | none of its own: B, C, D, E prove it |
| A Room + recording | tiles, screen share, compositor, recorder, download | `src/features/room/`, `src/features/recording/`, `tests/e2e/room.spec.ts` | F1 | 1, 2, 3 |
| B Teleprompter + read-along | scripts, strip, read-along voice | `src/features/scripts/`, `teleprompter/`, `read-along/`, `tests/e2e/teleprompter.spec.ts` | F2 | 4, 5, 6 |
| C Cues + review + progress | Pause cue, review, dismiss, charts, delete | `src/features/cues/`, `review/`, `progress/`, `tests/e2e/review.spec.ts` | F2 | 7, 8, 9, 10, 11, 12 |
| D Drill + warm-up + nervousness + delay | the four small features | `src/features/drill/`, `warmup/`, `nervousness/`, `delay/`, `tests/e2e/practice-aids.spec.ts` | F2 | 13, 14, 15, 16 |
| E Practice partner | built-in partner, local-model partner, partner mode | `src/features/partner/`, `tests/unit/partner/`, `tests/e2e/partner.spec.ts` | F2 | 17, 18, 19 |
| I Join | merges A to E, whole-session test, privacy, accessibility, docs | `tests/e2e/whole-app.spec.ts`, README, small fixes anywhere | all | 20, 22 |

**Order:** F1 alone. Then F2 and A together. When F2 lands: B, C, D, E together (A may still be running). When all five are in: I.

**Mechanics for the orchestrator (a proposal; adapt to what the tools allow):**
- F1 creates the repo. The first commit on `main` is the bare toolchain (see task F1.1); that commit is the **base** for `ac-check.sh`. F1 then works on branch `speak-coach-v1`.
- Each later slice gets its own worktree and branch off the newest `speak-coach-v1` (`speak-coach-v1-a` … `-e`, `-f2`), for example under `/home/justin/speak-coach-wt/<slice>`. F2 is merged into `speak-coach-v1` before B to E start.
- Each slice gets its own port so the test servers never collide: `SPEAK_COACH_PORT` F1 4173, F2 4174, A 4175, B 4176, C 4177, D 4178, E 4179, I 4173. Chrome profiles and build caches go in `~/.cache/speak-coach-v1-<role>/`.
- I merges A, B, C, D, E into `speak-coach-v1` in that order. By design no two slices touch the same file; a conflict is a finding to report, not to guess through.
- One review loop on the joined branch. Round 1 may be split, one fresh reviewer per slice's diff plus one for the join, since the whole diff is large.
- Browser tests run in real time (the fake microphone plays at normal speed) and each loads two speech models. Stagger the heavy test runs of parallel builders when the machine is loaded.
- The partner's test model (137 MB) is fetched once by F1 into the shared models folder. The big partner model (1.11 GB, about 75 minutes on today's line) is needed only for AC26: no builder, reviewer, verifier or auditor downloads it. The orchestrator may start `npm run models:partner` in the background once F1 has landed, so it is there when you first try the app.

Rough size, not calibrated against earlier jobs: F1 2 to 3 h, F2 2 to 3 h, A 2 h, B 2 h, C 3 h, D 2 to 3 h, E 2 to 3 h, I 2 h of builder time; with the parallel steps, about 8 to 11 h on the clock before review.

## Tasks (test first; one commit per task; personal identity; no `Co-Authored-By` lines; no push)

Every builder: load `engineering-best-practices` and `test-driven-development`, read this plan's contracts, and for each task write the named test first and see it fail for the right reason before writing the code. An AC's test takes a screenshot at its end into `test-results/ac/`. Tests cited by an AC are never skipped or marked todo.

### F1 Base

1. **The base commit on `main`.** `git init`, `.gitignore` (`node_modules`, `dist`, `.env*`, `test-results`, `playwright-report`), `.git/info/exclude` gets `CLAUDE.md`. `package.json` with every dependency the whole plan uses, pinned: `preact`, `@preact/signals`, `idb`, `vosk-browser@0.0.8`, `@huggingface/transformers@4.3.2`, `fix-webm-duration`, `@fontsource-variable/atkinson-hyperlegible-next`; dev: `vite`, `@preact/preset-vite`, `typescript`, `vitest`, `@playwright/test@1.66.0`, `@axe-core/playwright`. `.npmrc` with `onnxruntime-node-install-cuda=skip` (the planner's install pulled 1.2 GB of GPU libraries in 8 minutes without it; confirm the install stays small, and if that setting has no effect say so and install with `ONNXRUNTIME_NODE_INSTALL_CUDA=skip` in the environment). `tsconfig.json`, `vite.config.ts`, `index.html` with an empty `<div id="app">`, `src/main.tsx` that renders only the app's name, `server/index.mjs` + `handler.mjs` serving `dist/` with the headers below and no API. `playwright.config.ts` (list reporter, no retries, `webServer` = build then `node server/index.mjs`, port from `SPEAK_COACH_PORT`). Chrome for the tests: `~/.cache/ms-playwright/chromium-1254` is already installed and ran the planner's probes under Playwright 1.66.0; use it if that is the build this Playwright version expects, otherwise run `npx playwright install chromium` once (about 170 MB on a slow line). `tests/e2e/helpers/` and `tests/fixtures/audio/` (task 2). Scripts: `dev`, `build`, `start`, `test` (Vitest), `e2e` (Playwright), `check` (`tsc --noEmit`), `models`, `models:partner`, `models:test`. Commit as `chore: toolchain`. **This commit is the base: every AC test, copied onto it, must start and fail on its own assertion, not on a missing package.**
2. **Test harness.** `tests/e2e/helpers/mic.ts`: a Playwright fixture `micPage(clip)` that launches Chrome with `--use-fake-device-for-media-stream --use-fake-ui-for-media-stream --use-file-for-fake-audio-capture=<abs path>%noloop --auto-select-desktop-capture-source="Entire screen" --autoplay-policy=no-user-gesture-required`, a fresh profile under the role's cache folder, and `LD_LIBRARY_PATH=$HOME/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` when that folder exists. `speech-stub.ts`: an init script that replaces `speechSynthesis` with a recorder offering one local and one remote voice. `db.ts`: read and seed the app's IndexedDB by the store names in the contracts. `net.ts`: collect every request URL. Copy the six clips and `clips.json` from `planner-probes/clips/` (sha256 in "Files it touches"). First prove with a throwaway spec that `%noloop` plays the clip once; if it does not, pad the clips with silence instead and say so. A harness self-test: `harness: fake microphone is heard and the clip does not loop`.
3. **Server headers.** Unit tests first (`tests/unit/server/handler.test.ts`): `server sends the content security policy and the isolation headers`, `server answers 404 for a model file that is not there`, `server has no api route`, `server listens on 127.0.0.1 only`. Then the CSP and `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Embedder-Policy: require-corp`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`; `/models/*` served from `SPEAK_COACH_MODELS_DIR` (default `~/.cache/speak-coach/models`), `GET` and `HEAD`, and a missing file answers 404, never the app's page (the partner asks this way whether its model is installed); any `/api/*` path answers 404; listen on `127.0.0.1` only; the Vite dev server mounts the same handler. No Host or Origin guard: with no API there is nothing to guard (see "Choices made").
4. **Models script.** `scripts/fetch-models.mjs` with three groups: speech (the default: Vosk and Whisper), `--partner` (the big partner model) and `--test` (the tiny partner model the tests use). For each file, copy it from `SPEAK_COACH_MODEL_SEED` if given (the planner's folder holds the speech models), else download with HTTP Range resume and five retries (plain `fetch` was cut off three times out of three on this line; `curl -C -` got through), then check sha256 and refuse a mismatch. Files and hashes are in "Files it touches". Unit test with a local stub server: `models script resumes a cut download and refuses a wrong hash`. Then run `npm run models` (seeded) and start `npm run models:test` early, in the background (137 MB, about 9 minutes on this line), and check it finished before you stop, so both sit in `~/.cache/speak-coach/models/` for every later agent. Don't run `npm run models:partner`.
5. **Contracts.** The five files under "Shared contracts", `src/shared/db.ts` (typed `idb` wrappers, all nine stores), `settings.ts`, `testids.ts`. Unit-test only the pure helpers here; the stores themselves are proven in task 7's browser test.
6. **Shell.** Router (hash routes), nav built from the registry, `tokens.css` and `base.css` from "Look and feel", the bundled font, the first-run note. Load `ux-frontend-workbench` and `frontend-design:frontend-design` for this task.
7. **Practice host and session controller.** `#/practice`: choose a kind, run `beforeSession` steps, enter the room frame (slots: strip, stage, self badges, overlays, toolbar), End, `afterSession` steps, save the `Session`, go to `#/review/<id>` if that route exists. `SpeechPipeline` interface with a `FakePipeline` that plays scripted events (used until F2 lands and by unit tests). A plain stage at priority 0 (a microphone level bar and the participants' names). Browser test: `host: a session can be started, ended and found again after a reload`.
8. **About and tone (AC21).** Test first in `tests/e2e/about.spec.ts`: `AC21 about note says practice support and suggests a speech therapist` (the note's three statements on About and in the first-run note; then every string exported from every `copy.ts` checked against the blaming-words list). Then `src/features/about/` and `src/shared/copy.ts`.
9. **README stub and CLAUDE.md** (how to run, the ports, the cache folders, "never commit CLAUDE.md"). Stop and report `speak-coach-v1` head and the base commit.

### F2 Speech core

1. **Capture.** `src/speech/capture.ts` + worklet: microphone (`echoCancellation: false`, noise suppression and gain control on) to 16 kHz mono, kept in memory in 5 s blocks and saved as `"<id>:audio"` on stop; the voice detector (20 ms frames, moving noise floor, 100 ms hangover). Unit tests on the resampler and detector with synthetic tones: `detector marks voice and silence on a tone that switches every second`.
2. **Vosk engine.** `src/speech/vosk.ts` implementing `Recognizer` (worker, model from `/models/vosk-model-small-en-us-0.15.tar.gz`, word list = given words + `FILLERS` + `[unk]`, `setWords(true)`, samples fed unscaled). Browser test with the `clean` clip fed from the file: `vosk engine returns the thirteen words of the clean clip with times`.
3. **Follower and stabiliser.** `src/speech/follower.ts`. Unit tests first, using the real sequences from `planner-probes/vosk-probe-1.log` and `-2.log` as vectors: `follower reaches the last word on the clean sequence`, `follower does not accept the guessed word during the silence` (the "justin" guess at 3.6 s), `follower counts a repeated word and stays put`, `follower skips a word the engine does not know`, `follower reports fillers without moving`.
4. **Rules.** `src/speech/analyse.ts`: `findRepetitions`, `findBlocks` (script and free-talk variants), `countSilentPauses`, `metrics`. Unit tests first with the word lists from `vosk-probe-3.log`: `session-mix gives 4 fillers 3 repeats 2 blocks and 159 words a minute`, `a sentence-start gap of 1.9 seconds is not a block`, `justin unk justin is one repeat of justin`.
5. **Whisper engine.** `src/speech/whisper.ts` implementing `Transcriber` in a worker (`env.allowRemoteModels = false`, `env.localModelPath = "/models/"`, wasm files served from the app, graphics card only when the adapter is not a software fallback). Browser test: `whisper engine transcribes the fillers clip with only local requests`.
6. **Script pipeline.** `src/speech/script-pipeline.ts`: capture → Vosk with the script's word list → follower → bus events (`speech:position`, `speech:words`, `speech:event` live), final events and `Metrics` on stop, saved to `words` and `events`.
7. **Free-talk pipeline.** `src/speech/free-pipeline.ts`: chunks by silence → Whisper → Vosk over the same samples with Whisper's words as the list → events with the free-talk rules → `speech:chunk`. Fillers are the union of Vosk's and any Whisper wrote that Vosk has none within 0.4 s of.
8. **Register and prove on the host.** `src/features/speech-core/feature.ts` swaps the fake pipeline for the real ones. Browser tests on the plain host with the fake microphone: `core: a script session with session-mix saves 4 fillers 3 repeats 2 blocks`, `core: a free-talk session with fillers saves at least 3 fillers`. Stop and report.

### A Room and recording

1. `AC1 room shows my camera tile beside three placeholder participants` first (red: no tiles). Then `src/features/room/`: stage at priority 10, the self tile (camera, mirrored), three placeholders from the registry's participants, the toolbar frame, the side-column layout when a screen is shared. Load `ux-frontend-workbench` and `frontend-design:frontend-design`.
2. Screen share button and stream handling (start, stop, the user ending it from Chrome's own bar).
3. `AC2 recording holds screen and camera with sound and survives a reload` first. Then the compositor (canvas 1280×720, worker-ticked at 15 fps, `captureStream(0)` + `requestFrame()`), the recorder (WebM VP8/Opus, 5 s chunks to `media`, joined on stop, length written with `fix-webm-duration`), `hasVideo` on the session. The test reads the stored video back, draws a frame to a canvas and checks the screen area and the camera corner both hold picture, decodes the audio and checks it is not silent, and checks the reported length.
4. `AC3 download saves the recording as a webm file` first, then the Download button.
5. Unit test for the compositor's layout maths (`corner tile sits inside the frame at any screen aspect`). Stop and report.

### B Teleprompter and read-along

1. Script library (`src/features/scripts/`): list, add, edit, delete, the two built-in scripts; a `sessionKinds` entry for "script" with a script picker.
2. `AC4 teleprompter follows the spoken words under the camera` first (clip `clean`, script = its sentence). Then the strip: words from the script, state from `speech:position`, the current line kept on top, size setting.
3. `AC5 teleprompter waits during a silent block and then carries on` first (clip `block`): the test samples the highlighted index every 100 ms and asserts it holds on "justin" for at least 2 s without ever passing it, that `data-waiting` turns true, and that it reaches the last word. Then the waiting state and its reduced-motion form.
4. `AC6 read-along voice speaks each phrase at the chosen volume and waits for me` first (clip `clean`, the speech stand-in): asserts the phrases spoken in order, `volume` 0.6, the chosen voice has `localService` true, the second phrase's `speak` comes after the position passed the first phrase's end, and a second run at volume 0 speaks nothing. Then `src/features/read-along/` (phrase cutter with unit tests: `phrases break at punctuation and at eight words`), the sliders, the headphones prompt, `R` to repeat, the volume saved in `aids`.
5. Stop and report.

### C Cues, review, progress

1. `AC7 a quiet pause cue shows for each filler and never for clean speech` first (clips `fillers` then `clean`, two launches in one test; cue times matched to 1.08, 2.58, 4.20, 6.54 s within `cueWithinS`). Then `src/features/cues/` (a self badge; on/off setting).
2. `AC8 free talk without a script still marks the fillers` first (clip `fillers`, kind free). Then whatever the review needs to show a free-talk transcript; the cue already listens to `speech:event`.
3. `AC9 review marks and counts fillers blocks and repeats` first (clip `session-mix`, script = its three sentences from `clips.json`). Then `src/features/review/`: route `#/review/<id>`, the sentence summary, the table, the transcript with the three kinds of mark, the video (or audio only when there is no video) and its timeline. Load `ux-frontend-workbench` and `frontend-design:frontend-design`.
4. `AC10 choosing a marked word jumps the playback to it` first, then the seek.
5. `AC11 dismissing a wrong mark updates the counts and stays after reload` first, then the dismiss action (sets `dismissed`, recomputes `metrics`, saves both).
6. `AC12 progress charts fillers blocks pace and nervousness across sessions` first (three sessions seeded through the harness). Then `src/features/progress/`: four SVG line charts and their tables. Load `dataviz` for the charts.
7. Session list (`#/review`), delete a session (with its media), storage used and "Delete everything" in Settings. Stop and report.

### D Drill, warm-up, nervousness, delay

1. `AC13 opening drill moves on after a smooth opener and logs the words I blocked on` first (clip `clean`, then clip `block` in a second launch; the introduction card is set to the clip's sentence; the microphone is opened when Start is pressed so the clip begins there). Then `src/features/drill/`: cards, the listening state built on the script pipeline with the card as the script, the outcome, `drillAttempts`, `wordStats`, "Words I block on", "Practise these".
2. `AC14 warm-up runs breathing humming and slow phrases in about two minutes` first (Playwright's clock moved forward; asserts the order of the steps, the countdown, the total, and Skip). Then `src/features/warmup/`.
3. `AC15 nervousness before and after is saved with the session` first (reads the session from the browser's database after a reload). Then `src/features/nervousness/` (`beforeSession` and `afterSession` steps).
4. `AC16 delayed feedback plays my voice back late by the chosen time and stops when off` first: an init script wraps `AudioNode.prototype.connect` and `disconnect` to record the audio graph; the test asserts microphone source → `DelayNode` with `delayTime` 0.075 → output when on, 0.120 after moving the slider, and nothing connected to the output after turning it off. Then `src/features/delay/` (toolbar item, panel, headphones prompt, `aids.delayMs`).
5. Stop and report.

### E Practice partner

No key, no server route, no new package. Read the installed `@huggingface/transformers` package's own types and README for the text-generation and streaming calls before writing them; no guessed names. All files are in `src/features/partner/`, `tests/unit/partner/` and `tests/e2e/partner.spec.ts`.

1. **Check first (30 minutes at most; put the numbers in your report and in the evidence folder).** (a) In the harness's headless Chrome, does `navigator.gpu.requestAdapter()` return an adapter, and is it a fallback one? Expected: none, or a fallback. (b) Does the test model `HuggingFaceTB/SmolLM2-135M-Instruct` (`dtype: "q8"`, `device: "wasm"`, files from `/models/`, `env.allowRemoteModels = false`) load in a worker under the app's CSP and stream an answer to one chat turn in under 20 seconds? If (b) fails, stop and report the error and the timing; don't put a stand-in in its place.
2. **Built-in partner.** Unit tests first (`built-in.test.ts`): `built-in partner opens with a greeting and a question`, `built-in partner never says the same line twice in a session`, `built-in partner follows up on a topic word in my turn`, `built-in partner answers a question and asks one back`, `built-in partner asks for more after a very short turn`, `built-in partner wraps up after twelve turns`, `no built-in line uses a blaming word or mentions speech`. Then `brain.ts` (the interface in "The practice partner"), `lines.ts` (the list, about 60 lines by group and topic) and `built-in.ts` (`nextLine(turns, seed)`, a pure function with a seeded picker; the seed comes from the session id).
3. **Turn taking.** Unit test first, with fake timers: `my turn ends on Done or after four seconds of silence and not during a three second block`. Then the turn controller: it joins the `speech:chunk` texts into one turn and ends it on Done (Space) or after `endOfTurnS` of silence measured from `speech:level`.
4. `AC17 practice partner hears my turn and answers with its caption` first (clip `clean`, the speech stand-in, `partner.use` seeded to `"built-in"`): asserts Alex's first caption is an opener from `lines.ts` and the stand-in voice was asked to speak it with a voice whose `localService` is true; my caption holds "my name is Justin"; after Space a second Alex caption shows within 2 seconds, differs from the first, is a line from `lines.ts` and was spoken; the note reads "Built-in questions"; `partnerTurns` holds the three turns with `source: "built-in"`. Then the "partner" session kind, the participant "Alex" with its ring and caption, my caption, the local voice, the note, the "where it runs" line, the headphones prompt, `partnerTurns`.
5. **Local-model partner, the pure parts.** Unit tests first. `clean.test.ts`: `reply is cut to two sentences and 240 characters`, `reply loses markdown, emoji and a leading name`, `reply that mentions my stammer is replaced by a built-in line`, `an empty reply is replaced by a built-in line`. `pick.test.ts`: `picks built-in questions when the model files are missing`, `picks built-in questions when there is no graphics adapter or only a fallback one`, `picks built-in questions when the adapter lacks half floats and the model needs them`, `picks the model on the processor when the setting says so`, `picks built-in questions when the setting says built-in`. `model-brain.test.ts` (with a fake generator): `model partner sends the system prompt and only the last eight turns`, `model partner falls back to a built-in line when no word arrives in twenty seconds`. Then `clean.ts`, `pick.ts`, `model-brain.ts`.
6. `AC18 practice partner answers from a model that runs on this machine` first (clip `clean`, the speech stand-in, `partner.model` seeded to `{ id: "HuggingFaceTB/SmolLM2-135M-Instruct", dtype: "q8", device: "wasm" }`, test timeout 90 seconds): asserts "Getting Alex ready" showed; after Space, Alex's reply caption carries `data-source="model"`, took at least two different non-empty texts on its way (it streamed), and ends as plain text of one or two sentences and at most 240 characters; the note reads "Local model"; the stand-in voice was asked to speak the reply; `partnerTurns` holds it with `source: "model"`; every request the page and its workers made for the model went to the app's own origin under `/models/`. Then the model worker (the real `@huggingface/transformers` text-generation call with a streamer, `env.allowRemoteModels = false`, `env.localModelPath = "/models/"`), the loading state, and the wiring of `pick.ts` into partner mode.
7. `AC19 partner falls back to built-in questions when the model is missing or does not load` first, two launches in one test. First launch: default settings, with the test answering 404 for `HEAD /models/HuggingFaceTB/SmolLM2-1.7B-Instruct/config.json` (so it holds on a machine that has the model): the note reads "Built-in questions" and holds `npm run models:partner`, and Alex opens and answers one turn from `lines.ts`. Second launch: `partner.model` seeded to `{ id: "test/broken", dtype: "q8", device: "wasm" }`, with `context.route` answering its `config.json` with 200 and every other file under `/models/test/broken/` with 500 (if the route does not catch the worker's requests here, serve a broken fixture folder instead and say so): the same note shows and Alex answers one turn from `lines.ts`. Then the fallback wiring (load failure, lost graphics device, the 20-second wait).
8. Stop and report, with the numbers from task 1.

### I Join and whole-app checks

1. Merge A, B, C, D, E into `speak-coach-v1` in that order; run `npm run check`, `npm test`, and the whole browser suite.
2. `AC20 a full practice session sends nothing off this machine` first (clip `session-mix`: start a script session with recording and screen share, end it, open the review, open Progress; then a partner session on built-in questions for one turn, and a second partner session with the test model chosen for one turn; every request URL collected, the workers' requests included; asserts all are on the app's own origin or `blob:`/`data:`, and that the page's response carries the CSP). Fix anything it finds (a font, a wasm file or a model fetched from a CDN).
3. `AC22 main screens pass the accessibility scan and a session runs by keyboard` first (axe on six screens; a session started and ended with Tab, Enter and Space only). Fix what it finds. Load `frontend-accessibility-audit`.
4. One joined-up test with everything on at once: `whole app: script session with read-along, delay, recording and cue ends in a review and a progress point`.
5. Look at every screen once at 1280×720 and 1920×1080, in the room and out of it, with screenshots, against "Look and feel"; fix what is off.
6. Docs and records (the last section). Stop at `ready-for-review` and report the head.

## Tests and gates

- `npm run check` (types), `npm test` (Vitest), `npm run e2e` (Playwright, headless Chrome, fake devices). All three green on the joined branch before review.
- Run the browser suite as `systemd-run --user --scope -p MemoryMax=8G -p MemorySwapMax=0 npx playwright test --workers=3`: each browser holds two speech models. If something dies with SIGTERM, 143, 137 or "Killed", check the earlyoom log before reading it as a result.
- Each AC's test runs alone with `npx playwright test -g "<its full name>"`, prints its own pass line in the list reporter, and saves a screenshot.
- On the base commit, with the head's `tests/` copied in, every AC test starts and fails on its own assertion.
- The stand-ins are few and named: fake camera and microphone (Chrome's own), the speech-synthesis recorder (there are no voices in headless Chrome), and Playwright's clock for the warm-up. The partner's model test runs a real model, only a tiny one, on the processor. Everything else is the real code path, including both speech engines.
- The four `(live)` criteria are yours. The finisher lists them as owed.

## What you do yourself (after the build)

1. In Ubuntu: `cd ~/speak-coach && npm run models` once (about 120 MB), then `npm start`. Open `http://localhost:4173` in Chrome on Windows and allow the camera and microphone.
2. For the practice partner's local model (optional): `npm run models:partner` once. It is 1.11 GB, about 75 minutes on today's line, and it carries on where it stopped if the line drops. Without it Alex uses built-in questions.
3. Run AC23 to AC26 and say what you saw.

## Choices made (and why)

- **Vosk plus Whisper, both in the browser.** See "How the app hears you". No Python, no GPU setup, works on the Mac too. The bigger verbatim model on the GPU stays possible behind the same interface.
- **The six filler sounds, not "like" or "you know".** You named "uh" and "um". Words like "like" are also real words, and marking them wrongly would be worse than not marking them.
- **A free partner that runs in the browser, with built-in questions behind it.** You asked for no key and nothing to pay. A small open model on your own graphics card costs nothing per chat and sends nothing anywhere. The built-in list means partner mode works on any machine and in the tests, with no download at all.
- **`@huggingface/transformers` for the model, not WebLLM or Ollama.** The app already ships that library for Whisper, with local files, the strict content security policy and a models script; the partner reuses all of it and adds no package. WebLLM would add a second engine and its own model format. Ollama would be a second program to install and keep running (it is not on this desktop, and installing it needs sudo), it would not come along to the Mac by itself, and the page would have to be allowed to talk to another port. Either can sit behind `PartnerBrain` later.
- **SmolLM2-1.7B-Instruct, 4-bit.** Apache-2.0, 1.11 GB, fits the desktop's 8 GB graphics card with room for Whisper, and its 135M sibling uses the same prompt format, so the tests run the same code path on the processor. `onnx-community/Qwen2.5-1.5B-Instruct` (1.22 GB) is the named swap if its small talk turns out better: a setting, not a rebuild.
- **No API routes, so no Host or Origin guard.** The guard protected the route that spent Claude credits. The server now only hands out the app's own files and public model files; your sessions live in the browser under the app's own address, where another site cannot read them.
- **Turn ends on Done, with a long silence as backup.** A short silence timer would cut you off in a block.
- **No red, no running count while you speak.** The app is for practice under less pressure, not more.
- **Recording drawn from a worker tick.** Otherwise it freezes when you click on your slides.
- **All database stores and all packages come from the base.** So five builders never fight over `package.json` or a database version.
- **Models in `~/.cache/speak-coach/models/`, not in the repo or in each worktree.** 120 MB once instead of seven times, and nothing big in git.
- **Test clips are committed** (2 MB): the tests must not depend on a text-to-speech install. The tool that made them is in `tools/fixtures/` with its own `package.json`.
- **One story, several builders, one joined review.** Per your "multiple agents" note.

## Risks

- **A real voice is not the test voice.** Every probe used a clear synthetic voice. A real stammer has part-words, held sounds and strain that the small model may hear as noise or as the wrong word. Softened by: the word list (it only has to choose among the script's words), thresholds in Settings, "not a block" in review, and AC23/AC24 as the real test. Expect a tuning round after you first use it.
- **Free-talk detection is the weakest part.** It depends on Whisper getting the words and Vosk finding the fillers between them: 3 or 4 of 4 on the clip, unproven on you. The cue is late there by design.
- **`vosk-browser` has not been updated since 2022.** It works on Chrome 158 today and is pinned. If a Chrome update breaks it, the engine sits behind one interface; `sherpa-onnx` is the likely replacement.
- **Headphones are required** for read-along, the partner and delayed feedback. The app cannot detect them; it asks.
- **Speech voices differ by machine.** Windows has local voices; headless Chrome has none (tests use a stand-in); quality is whatever the system offers.
- **Windows Chrome to Ubuntu:** `localhost` forwarding into WSL normally works for a server on `127.0.0.1`. If it does not on this machine, the fallback is `SPEAK_COACH_HOST=0.0.0.0`, which also opens the app to the home network (it serves only the app's own files and the model files; your sessions live in your browser, not on the server). Not the default.
- **Screen share plus teleprompter:** if you share your entire screen, the recording shows the app itself. Sharing a window avoids it.
- **Long recordings are big** (roughly 10 MB a minute). The app shows the space used and lets you delete.
- **The local model is small.** Its small talk is plainer than a big hosted model's, and it can wander or repeat itself. Softened by: answers cut to two sentences, only the last eight turns kept, an answer that mentions your speech swapped for a built-in line, and the model being a setting. If it disappoints, built-in questions still give you someone to answer.
- **No agent has run the real partner model.** Headless Chrome on this desktop very likely has no usable graphics adapter (slice E's first task checks), so the tests prove the model path with the tiny model on the processor, and AC26 is the first run of the 1.7B model on your card. The first reply after loading may be slow while Chrome prepares the graphics code.
- **One big download.** 1.11 GB at today's 0.25 MB a second is about 75 minutes. It resumes if cut, it is optional, and the app works without it.
- **Graphics memory.** Whisper and the partner model share the card (about 2 GB of its 8 GB together). If Chrome loses the graphics device, Alex drops to built-in questions for the rest of the session.
- **Delayed feedback has a floor:** the browser and the sound card add 20 to 40 ms; Bluetooth adds 150 ms or more.
- **A slow, flaky download line** (about 0.25 MB a second to Hugging Face today, with cut-offs). The models script resumes; the planner's copies can seed it.
- **Parallel builders on one machine:** five Chromes with speech models at once is heavy. Ports and caches are separate; heavy runs should be staggered; browser suites run under a memory cap.
- **Not a medical tool.** The copy says so, and AC21 keeps it saying so.

## Skills

- Planner (this plan): `engineering-best-practices`, `implementation-planning`, `claude-api`, `ux-frontend-workbench`, `frontend-design:frontend-design`, all loaded. The 2026-12-13 revise: `engineering-best-practices`, `implementation-planning`.
- Every builder: `engineering-best-practices`, `test-driven-development`, `git-commit-rules`.
- UI tasks (F1 shell, A, B strip, C review and progress, D screens, I look-over): `ux-frontend-workbench`, `frontend-design:frontend-design`, `frontend-testing-workflow`, `webapp-testing`; C's charts: `dataviz`.
- E: `frontend-testing-workflow`, `webapp-testing`; `ux-frontend-workbench` and `frontend-design:frontend-design` for the captions and the note.
- I: `frontend-accessibility-audit`, `privacy-compliance-guard` (the privacy check and the README's privacy section).
- Reviewers: `requesting-code-review`, `code-review-practice`; fixers: `receiving-code-review`; a bug met on the way: `systematic-debugging`.
- No project skill exists yet. `feature-dispatch/references/repeat-mistakes.md` applies to builders, reviewers and fixers.

## Files it touches

New repo `/home/justin/speak-coach` (everything in "Repo layout"). Nothing outside it except:
- `~/.cache/speak-coach/models/` (model files, by `npm run models`, `models:partner` and `models:test`) and `~/.cache/speak-coach-v1-<role>/` (each agent's Chrome profiles and build caches).
- `~/.hermes/plans/speak-coach/…` (this plan, briefs, evidence).

Model files and their sha256 (as downloaded by the planner):
- `vosk-model-small-en-us-0.15.tar.gz` from `https://ccoreilly.github.io/vosk-browser/models/vosk-model-small-en-us-0.15.tar.gz`, 41,184,862 bytes, `f0b24bb92a48ca575b6a96500d6b543f0f079c573dfe85bbe16001fc0404e1d8`
- `Xenova/whisper-base.en/onnx/encoder_model_quantized.onnx`, 23,200,856 bytes, `d0d4e59e2842617b39787cece73d7e8f76f99b1697d3386c0e682eca2269f4a1`
- `Xenova/whisper-base.en/onnx/decoder_model_merged_quantized.onnx`, 53,707,027 bytes, `a25afc5858a20aabb7652cb2d555996ebe10691a69bbdb423d5073d52f060325`
- `Xenova/whisper-base.en/tokenizer.json`, `c6ee8f089220a5b1188f6426456772572671c6141ae007eecb83c6a8349f5deb`, plus `config.json`, `generation_config.json`, `preprocessor_config.json`, `tokenizer_config.json` from the same repo (the builder pins their hashes and a fixed revision instead of `main`).
- Partner model (`npm run models:partner`): `HuggingFaceTB/SmolLM2-1.7B-Instruct` at revision `31b70e2e869a7173562077fd711b654946d38674`: `onnx/model_q4f16.onnx`, 1,108,730,338 bytes, `d94946187fb5f27579f3db4ba21fb7f7466c7cbd18956bd420d3981f75282f9c`; plus `tokenizer.json` (2,104,556 bytes), `tokenizer_config.json`, `config.json`, `generation_config.json` (the builder pins their hashes).
- Test model (`npm run models:test`): `HuggingFaceTB/SmolLM2-135M-Instruct` at revision `12fd25f77366fa6b3b4b768ec3050bf629380bac`: `onnx/model_quantized.onnx`, 137,147,981 bytes, `ecc1a19eece6494e2963cf74f78ace35916e8d0b803168ddd41db00979f18e39`; plus the same four small files.
- Named swap, not downloaded by anything: `onnx-community/Qwen2.5-1.5B-Instruct` at revision `d54957e3af1be04546436e874a60fe386041b244`: `onnx/model_q4f16.onnx`, 1,221,878,940 bytes, `19dec9f63488016185ba997d5e4492b5ac5b4f7ef1abb45243a91de958838dcd`.
- The three partner entries are from the Hugging Face listing on 2026-12-13 (sizes and sha256 as listed there); the planner did not download them.

Test clips (16 kHz mono WAV, in `planner-probes/clips/`, to be copied to `tests/fixtures/audio/`):
- `clean.wav` `12dca02771f469db48e95faa8166d3add103ee3f262e2b84c2b80e7d1129a6b5`
- `fillers.wav` `8173538ac68ca1bed1e340a2a8eff994632a4bc85580ff7ffd323ba31985cb03`
- `repeats.wav` `4aa288f19884bdff0eb77fc5d0f13d4e0c1e92197c75e5604350232efa58d951`
- `block.wav` `a9917dae6d654310c46d9ffeeb6c09130b25a4d2d68f28f43aff3b63b359713b`
- `partword.wav` `44f7c3e0a76a925f171c6abafa1bd79ccac1abaaf3f180e238267c7875755d86`
- `session-mix.wav` (fillers + repeats + block, 29.45 s) `d035368c9a33e4e2b548f6ba99fdb6f6dffab61adb57b7e9d12ec3eb7c36c211`

## Docs & records (last task; builder I writes the repo files, the finisher and the main session the rest)

- `/home/justin/speak-coach/README.md`: what it is, the practice-not-treatment note, how to run it (models, start, the Windows Chrome address), the practice partner (its two forms, the one-time model download, the model's licence), that everything stays on the machine, how the app hears you and its limits, the thresholds, how to run the tests, how the test clips were made.
- `/home/justin/speak-coach/CLAUDE.md`: commands, ports, cache folders, the feature-folder rule, "the base owns packages and database stores", the fake-device test recipe, the tone rules. Listed in `.git/info/exclude`, never committed.
- `~/.claude/setup/projects.tsv`: a line for `speak-coach` with its desktop path, then `sync.sh links` (main session), so the project's `CLAUDE.md` copy syncs.
- `~/.hermes/plans/speak-coach/evidence/speak-coach-v1/plan-approved.md` (on "go"), `review-<n>/`, `verifier/`, `auditor/`, `follow-ups.md`, and the `planner-probes/` folder that already exists.
- `~/.hermes/plans/speak-coach/briefs/`: one brief per role and slice.
- A memory note for the project (main session): how to start it, the two models, the headphones rule, the partner model command.
- This plan file: amended only by a planner.

## Later (not in v1)

- A floating teleprompter window that stays on top of a real Zoom call (Chrome's picture-in-picture for documents).
- Held sounds ("ssssso") detected from the audio itself.
- Faster cues in free talk (Whisper on a rolling window on the graphics card).
- A bigger verbatim model on the desktop's GPU, behind the same interface.
- "Like", "you know", "so" as optional fillers.
- Tuning the thresholds from your own recordings; export and import of sessions between the desktop and the Mac.
- A nicer read-along voice (a local neural voice) with exact word timing.
- A better partner: a larger local model, or a local Ollama server, behind the same `PartnerBrain` interface.

## Other things found (not fixed, not part of this job)

- `python3 -m venv` fails on the desktop: `ensurepip` is missing (`python3.14-venv` not installed), and there is no `pip`, `uv` or `pipx`. Any job needing a Python package is stuck without sudo. Seen 2026-12-13. Low.
- Downloads from Hugging Face through Node's `fetch` were cut off three times out of three ("terminated", "other side closed", at about 85 MB); `curl -C - --retry` finished. About 0.25 MB a second. Low to medium for any job that pulls models.
- Installing `@huggingface/transformers` and `kokoro-js` pulled two copies of `onnxruntime-node` with GPU libraries: 1.2 GB and over 8 minutes. Low.
- The `ant` CLI is not installed and `~/.config/anthropic` does not exist, so "sign in with `ant auth login`" is not available today. Info. (Moot since the 2026-12-13 revise: no Claude route.)
- The Claude API skill's files do not cover calling Claude from a browser page (the brief expected "browser-access rules" there). Info. (Moot since the 2026-12-13 revise.)

## Justin's answers (2026-12-13)
- "Just go, go, go with everything": go on the plan and every ⭐ answer: Q3 A (one composited video), Q4 A (one-click dismiss, AC11 kept), Q5 A (base builder, then parallel slices, then a joiner).
- Q1/Q2 replaced: "I don't want a [Claude] API key. I want it to be free mostly." No paid API and no API key at all. The AI practice partner must be free to run (revised 2026-12-13: local model in the browser + built-in questions fallback; AC17–AC20, AC26 rewritten).
