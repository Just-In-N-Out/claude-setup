# speak-coach-v1: a practice room for speaking on calls

Plan written 2026-12-13 by the planner. Plan only: nothing is built, no repo exists yet.
New repo (the first builder creates it): `/home/justin/speak-coach`. Personal identity (`Just-In-N-Out`), not Leorna. No remote, no push.
Evidence folder: `~/.hermes/plans/speak-coach/evidence/speak-coach-v1/`.
Planner's probe receipts (scripts, logs, the six test clips): `~/.hermes/plans/speak-coach/evidence/speak-coach-v1/planner-probes/`.
Models already downloaded by the planner (the builders can reuse them, the link is slow): `~/.cache/speak-coach-v1-planner/models/`.

## Questions for Justin (the plan below is written as if every recommended answer was chosen)

**Q1. Where does the Claude key for the practice partner live?**
- A. In a private file on this PC, read by the app's server **(recommended)**
- B. `ant auth login` sign-in on this PC, no key file
- C. Pasted into the app and kept in the browser

Why A: the key never reaches the browser, and it is not in your shell, so Claude Code keeps using your subscription. B is Anthropic's usual advice, but Claude Code reads the same sign-in: if its own `/login` ever lapses it can switch to that Console account without asking and bill it. C keeps the key where any browser extension can read it. Either way, API use is billed to a Claude Console account, not to your Claude subscription.

**Q2. Which Claude model plays the practice partner?**
- A. Claude Opus 5.5 at low effort **(recommended)**
- B. Claude Haiku 5.5: faster and cheaper, plainer replies
- C. Claude Fable 5.2: most capable, slowest, dearest

Rough cost of a ten-minute chat (about 20 short turns): A about 10 to 25 cents, B about a cent, C about double A. Small talk does not need more than A.

**Q3. What does a recording look like?**
- A. One video: the shared screen, your camera in the corner **(recommended)**
- B. Two separate videos: one of the screen, one of you

Why A: it looks like a Zoom recording, it is one file to download, and the review can jump around in it. B is simpler inside but gives you two files to keep in step.

**Q4. Can you correct a wrong mark in the review?**
- A. Yes: one click, "not a block" or "not a filler" **(recommended)**
- B. No: marks stay as detected in v1

Why A: the detection is rule-based and will sometimes be wrong on a real voice. Without a correction the counts over time stop meaning much. It costs one small acceptance criterion (AC11). You did not ask for it, so it is yours to strike.

**Q5. How is it built?**
- A. One base builder, then up to five at once, then a joiner **(recommended)**
- B. One builder, part by part

Why A: you said several agents are fine, and the parts are cut so they barely share files (see "Slices and order"). B is the simplest and the slowest.

## What you asked for (playback)

A browser app, on your own machine, where you practise speaking the way you speak on Zoom. Two problems, kept apart: your **stammer** (you freeze on a word, most often the first one) and **filler words** ("um", "uh"). You record yourself with camera and screen share, read from a teleprompter that follows your voice and waits when you block, can have a voice read along with you, get a quiet cue when you say a filler, and review the recording afterwards with the fillers, blocks and repeats marked and counted over time. Around that: a drill for opening words and your own name, a two-minute warm-up, a nervousness rating before and after, your own voice played back slightly late in headphones, and an AI partner that makes small talk like a real call. The room looks like a call: your camera as a tile next to other participants. Everything stays on your machine, except the words of the AI partner chat, which go to Claude.

The app supports practice. It does not treat or cure stammering, and it says so.

## Acceptance criteria (all proposed: you gave none; "go" approves them)

Each one has one named test. The four at the end are tagged `(live)`: only you can check them, with your real voice, camera, headphones and key.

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
- AC17 (proposed): Given partner mode and a stand-in Claude server, when I say a sentence and press Done, my words show as my caption, the server is sent my words with the model `claude-opus-5-5`, and the partner's reply shows as the partner's caption while it streams and is read aloud. Test: `AC17 practice partner hears my turn and answers with its caption`.
- AC18 (proposed): The Claude key stays on the server: the page, its storage and every response hold no key; a request to the partner endpoint from another website's origin or with another Host gets 403 and nothing is sent to Claude; the server listens on 127.0.0.1 only. Test: `AC18 partner endpoint keeps the key server-side and refuses other sites`.
- AC19 (proposed): Given no Claude key is set up, partner mode shows the setup steps instead of starting, and a script session still runs. Test: `AC19 partner mode shows setup steps when no key is configured`.
- AC20 (proposed): Given a full script session with recording, then review and progress, the browser makes no request to any address but the app's own, and the page is served with a content security policy that forbids them. Test: `AC20 a full practice session sends nothing off this machine`.
- AC21 (proposed): The About screen and the first-run note say the app supports practice, does not treat or cure stammering, and suggest seeing a speech-language therapist; no screen text uses a word from the blaming-words list. Test: `AC21 about note says practice support and suggests a speech therapist`.
- AC22 (proposed): The room, review, drill, warm-up, progress and settings screens have no serious or critical automated accessibility finding, and a script session can be started and ended with the keyboard alone. Test: `AC22 main screens pass the accessibility scan and a session runs by keyboard`.
- AC23 (proposed) (live): In Chrome on the Windows desktop, with your real camera, microphone and headphones, a two-minute script session while sharing another window: the teleprompter follows your voice and waits when you stop, the recording plays back with picture and sound, and it kept moving while the other window was in front.
- AC24 (proposed) (live): Reading the built-in "Filler check" script (five written ums and uhs), the Pause cue shows for at least four of the five as you say them and the review marks at least four; and a three-second stop you make on purpose in the middle of a sentence is marked as a block.
- AC25 (proposed) (live): With headphones on, the read-along voice is heard through them and gets quieter with the slider, and "Hear myself late" plays your own voice audibly late.
- AC26 (proposed) (live): With your real Claude key set up, a five-turn chat in partner mode: each reply starts within about 5 seconds, and no part of the key shows anywhere in the browser.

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
- **One small Node server** (`server/index.mjs`, Node's own `http`, no Express). It serves the built app with the headers the speech engines need, serves the model files, and holds the one route that talks to Claude. It listens on `127.0.0.1` only. In development the Vite dev server mounts the same handler.
- **Tests:** Vitest for the rules (pure functions), Playwright for every AC, in headless Chrome with a fake camera and a fake microphone fed from WAV files.
- **Chrome only** (Windows desktop first; Chrome on the Mac should behave the same). Not built for Safari or Firefox.

### Repo layout

```
speak-coach/
  package.json  package-lock.json  .npmrc  tsconfig.json  vite.config.ts  playwright.config.ts  index.html
  server/
    index.mjs            start: static files, headers, loads routes/
    handler.mjs          the request handler (shared with the Vite dev server)
    guard.mjs            Host / Origin check
    routes/partner.mjs   POST /api/partner/turn, GET /api/partner/status      (slice E)
  scripts/
    fetch-models.mjs     downloads the two models, resumes, checks sha256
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
      partner/                               (E)
  tests/
    unit/                Vitest
    e2e/                 Playwright: one spec file per slice, helpers/
    fixtures/audio/      clean.wav fillers.wav repeats.wav block.wav partword.wav session-mix.wav + clips.json
    helpers/fake-claude.mjs                  (E)
```

Every feature is a folder with a `feature.ts`. The app finds them with `import.meta.glob("../features/*/feature.ts")`, so a slice adds its folder and edits no shared file. The server finds `server/routes/*.mjs` the same way.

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
- **Recording (Q3 = A):** the shared screen (or the tiles when nothing is shared) is drawn to a 1280×720 canvas with your camera in the bottom-right corner, 15 frames a second, and recorded with your microphone as WebM (VP8 + Opus). The drawing is ticked from a Web Worker, not from the page's own timers, because Chrome slows a page's timers when another window is in front and the recording would freeze (AC23 checks this for real).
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
- **Review:** the video on the left with a timeline that carries the marks; the transcript on the right. Fillers have a dotted underline and a small "um" tag, blocks show as a gap marker with the seconds ("▮▮ 3.3 s"), repeats have a double underline and "×2". Clicking any word jumps the video there. Each mark has "not a block / not a filler / not a repeat" (Q4 = A).
- **The summary is a sentence, not a wall of numbers:** "You spoke for 0:18 at 159 words a minute, with 4 fillers, 2 blocks and 3 repeats, and 0 silent pauses." A table of the same figures sits under it.
- **Progress:** four small line charts over sessions (fillers per minute, blocks, pace, nervousness before and after), each with its table. No red, no "worse" arrows.
- **Your data:** every session can be deleted; Settings shows how much space the recordings take and has "Delete everything".

### Drill, warm-up, nervousness, delayed feedback (slice D)

- **Opening-words drill:** cards, one at a time. First your own introductions (your name is asked on first run: "Hi, I'm Justin.", "My name is Justin.", and one you write yourself), then common openers ("Good morning everyone.", "Thanks for having me.", "Can everyone hear me?", "Quick update from my side.", "So, the first thing is…"). Press Start, say it. If every word arrived with no block and no repeat: "Said smoothly", next card. If not: "That one took a moment: 'Justin'. Once more, slowly?" with Again and Next. Each attempt is saved. **Words I block on** lists the words, most often first, fed by the drill and by script sessions, and "Practise these" makes a drill of the cards that hold them.
- **Warm-up, 120 seconds:** settle (10 s), breathing in for 4 and out for 6, four times (40 s), humming on one easy note (30 s), four slow phrases with a stretched first sound (40 s). A countdown, a Skip button, nothing to score.
- **Nervousness:** one question before and after each session, a 0 to 10 slider ("calm" to "very nervous"), skippable. Saved on the session.
- **Hear myself late:** your microphone, through a delay, into your headphones. 50 to 200 ms, default 75. The panel says that the computer adds a little of its own and that Bluetooth headphones add a lot (wired work best).

### The practice partner (slice E)

- You talk; your turn ends when you press **Done** (Space), or after 4 seconds of silence (adjustable, can be off). It is not shorter because a block must not end your turn.
- Your turn is turned into text on this machine (Whisper), shown as your caption, and sent to the local server, which calls Claude and streams the reply back. The reply is the partner's caption and is read aloud with a local voice.
- **What leaves the machine: the text of the chat. Never audio, never video.** The partner screen says so.
- The server builds the request itself: model `claude-opus-5-5` (Q2 = A), `output_config: { effort: "low" }`, streaming, `max_tokens: 4000`, the fixed system prompt below, no `thinking` field (it is always on for this model), and the refusal fallback the Claude API skill asks for (`betas: ["server-side-fallback-2026-07-01"]`, `fallbacks: "default"`). The browser sends only `{ turns: [{ who, text }] }`. It cannot choose the model or the prompt, so the route is not an open door to your credits.
- System prompt (draft): "You are Alex, a friendly colleague on a video call with the user, who is practising speaking. Keep it natural small talk or light work talk. Reply in one or two short sentences and usually end with a simple follow-up question. Be patient and warm. Never mention their speech, pauses, fillers or stammer unless they ask you to. Plain text only: it will be read aloud."
- **The key (Q1 = A):** `ANTHROPIC_API_KEY=…` in `/home/justin/speak-coach/.env.local`, git-ignored, read by the server at start. The server also works with an `ant auth login` sign-in, because it creates the client with no arguments. `GET /api/partner/status` answers only `{ configured: true|false }`.
- **The guard:** every `/api` request must carry `Host: 127.0.0.1:<port>` or `localhost:<port>`, and a POST must carry an `Origin` equal to the app's own. Anything else gets 403 before any work. At most 40 turns of 2,000 characters.
- Errors are shown in plain words ("The key was not accepted", "Claude is busy, try again in a moment", "Can't reach Claude: check the internet"), using the SDK's typed errors, never by reading message text.

### Privacy

- The page is served with `Content-Security-Policy: default-src 'self'; connect-src 'self'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self' blob:; media-src 'self' blob:; img-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; font-src 'self'`. The browser itself refuses to talk to anything else.
- Models are downloaded once by `npm run models` into `~/.cache/speak-coach/models/` and served from there. Fonts are bundled. No analytics, no error reporting, no CDN.
- The only outbound call is server to Claude, and only in partner mode.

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
| Partner, what is sent | "Only the words of this chat go to Claude. Your voice and video stay here." |
| Partner, no key | "The practice partner needs a Claude key. 1. Put it in the file `.env.local` in the app's folder. 2. Restart the app." |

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
| `partnerTurns` | `sessionId` | `{ who: "me" \| "partner", text, at }[]` |
| `settings` | `name` | any value |

Server: `GET /api/partner/status` → `{ configured: boolean }`. `POST /api/partner/turn` with `{ turns: { who: "me" | "partner"; text: string }[] }` → `text/event-stream` with events `delta` (`{ text }`), `done` (`{}`), `refusal` (`{}`), `error` (`{ message }`).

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
| F1 Base | repo, toolchain, server, shell, storage, contracts, plain practice host with a fake speech pipeline, test harness, About | root files, `server/` (not `routes/partner.mjs`), `scripts/`, `src/app/`, `src/shared/`, `src/styles/`, `src/features/about/`, `tests/e2e/helpers/`, `tests/fixtures/` | nothing | the tone note (21) |
| F2 Speech core | capture, voice detector, Vosk and Whisper engines, follower, rules, both pipelines | `src/speech/`, `src/features/speech-core/`, `tests/unit/speech/` | F1 | none of its own: B, C, D, E prove it |
| A Room + recording | tiles, screen share, compositor, recorder, download | `src/features/room/`, `src/features/recording/`, `tests/e2e/room.spec.ts` | F1 | 1, 2, 3 |
| B Teleprompter + read-along | scripts, strip, read-along voice | `src/features/scripts/`, `teleprompter/`, `read-along/`, `tests/e2e/teleprompter.spec.ts` | F2 | 4, 5, 6 |
| C Cues + review + progress | Pause cue, review, dismiss, charts, delete | `src/features/cues/`, `review/`, `progress/`, `tests/e2e/review.spec.ts` | F2 | 7, 8, 9, 10, 11, 12 |
| D Drill + warm-up + nervousness + delay | the four small features | `src/features/drill/`, `warmup/`, `nervousness/`, `delay/`, `tests/e2e/practice-aids.spec.ts` | F2 | 13, 14, 15, 16 |
| E Practice partner | server route, guard tests, partner mode | `server/routes/partner.mjs`, `src/features/partner/`, `tests/helpers/fake-claude.mjs`, `tests/e2e/partner.spec.ts` | F2 | 17, 18, 19 |
| I Join | merges A to E, whole-session test, privacy, accessibility, docs | `tests/e2e/whole-app.spec.ts`, README, small fixes anywhere | all | 20, 22 |

**Order:** F1 alone. Then F2 and A together. When F2 lands: B, C, D, E together (A may still be running). When all five are in: I.

**Mechanics for the orchestrator (a proposal; adapt to what the tools allow):**
- F1 creates the repo. The first commit on `main` is the bare toolchain (see task F1.1); that commit is the **base** for `ac-check.sh`. F1 then works on branch `speak-coach-v1`.
- Each later slice gets its own worktree and branch off the newest `speak-coach-v1` (`speak-coach-v1-a` … `-e`, `-f2`), for example under `/home/justin/speak-coach-wt/<slice>`. F2 is merged into `speak-coach-v1` before B to E start.
- Each slice gets its own port so the test servers never collide: `SPEAK_COACH_PORT` F1 4173, F2 4174, A 4175, B 4176, C 4177, D 4178, E 4179 (stand-in Claude 4279), I 4173. Chrome profiles and build caches go in `~/.cache/speak-coach-v1-<role>/`.
- I merges A, B, C, D, E into `speak-coach-v1` in that order. By design no two slices touch the same file; a conflict is a finding to report, not to guess through.
- One review loop on the joined branch. Round 1 may be split, one fresh reviewer per slice's diff plus one for the join, since the whole diff is large.
- Browser tests run in real time (the fake microphone plays at normal speed) and each loads two speech models. Stagger the heavy test runs of parallel builders when the machine is loaded.

Rough size, not calibrated against earlier jobs: F1 2 to 3 h, F2 2 to 3 h, A 2 h, B 2 h, C 3 h, D 2 to 3 h, E 2 h, I 2 h of builder time; with the parallel steps, about 8 to 11 h on the clock before review.

## Tasks (test first; one commit per task; personal identity; no `Co-Authored-By` lines; no push)

Every builder: load `engineering-best-practices` and `test-driven-development`, read this plan's contracts, and for each task write the named test first and see it fail for the right reason before writing the code. An AC's test takes a screenshot at its end into `test-results/ac/`. Tests cited by an AC are never skipped or marked todo.

### F1 Base

1. **The base commit on `main`.** `git init`, `.gitignore` (`node_modules`, `dist`, `.env*`, `test-results`, `playwright-report`), `.git/info/exclude` gets `CLAUDE.md`. `package.json` with every dependency the whole plan uses, pinned: `preact`, `@preact/signals`, `idb`, `vosk-browser@0.0.8`, `@huggingface/transformers@4.3.2`, `fix-webm-duration`, `@fontsource-variable/atkinson-hyperlegible-next`, `@anthropic-ai/sdk`; dev: `vite`, `@preact/preset-vite`, `typescript`, `vitest`, `@playwright/test@1.66.0`, `@axe-core/playwright`. `.npmrc` with `onnxruntime-node-install-cuda=skip` (the planner's install pulled 1.2 GB of GPU libraries in 8 minutes without it; confirm the install stays small, and if that setting has no effect say so and install with `ONNXRUNTIME_NODE_INSTALL_CUDA=skip` in the environment). `tsconfig.json`, `vite.config.ts`, `index.html` with an empty `<div id="app">`, `src/main.tsx` that renders only the app's name, `server/index.mjs` + `handler.mjs` serving `dist/` with the headers below and no API. `playwright.config.ts` (list reporter, no retries, `webServer` = build then `node server/index.mjs`, port from `SPEAK_COACH_PORT`). Chrome for the tests: `~/.cache/ms-playwright/chromium-1254` is already installed and ran the planner's probes under Playwright 1.66.0; use it if that is the build this Playwright version expects, otherwise run `npx playwright install chromium` once (about 170 MB on a slow line). `tests/e2e/helpers/` and `tests/fixtures/audio/` (task 2). Scripts: `dev`, `build`, `start`, `test` (Vitest), `e2e` (Playwright), `check` (`tsc --noEmit`), `models`. Commit as `chore: toolchain`. **This commit is the base: every AC test, copied onto it, must start and fail on its own assertion, not on a missing package.**
2. **Test harness.** `tests/e2e/helpers/mic.ts`: a Playwright fixture `micPage(clip)` that launches Chrome with `--use-fake-device-for-media-stream --use-fake-ui-for-media-stream --use-file-for-fake-audio-capture=<abs path>%noloop --auto-select-desktop-capture-source="Entire screen" --autoplay-policy=no-user-gesture-required`, a fresh profile under the role's cache folder, and `LD_LIBRARY_PATH=$HOME/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` when that folder exists. `speech-stub.ts`: an init script that replaces `speechSynthesis` with a recorder offering one local and one remote voice. `db.ts`: read and seed the app's IndexedDB by the store names in the contracts. `net.ts`: collect every request URL. Copy the six clips and `clips.json` from `planner-probes/clips/` (sha256 in "Files it touches"). First prove with a throwaway spec that `%noloop` plays the clip once; if it does not, pad the clips with silence instead and say so. A harness self-test: `harness: fake microphone is heard and the clip does not loop`.
3. **Server headers and guard.** Unit tests first (`tests/unit/server/guard.test.ts`): `guard allows the app's own host and origin`, `guard refuses a foreign origin`, `guard refuses a foreign host`, `guard refuses a POST with no origin`. Then `server/guard.mjs`, the CSP and `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Embedder-Policy: require-corp`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`; `/models/*` served from `SPEAK_COACH_MODELS_DIR` (default `~/.cache/speak-coach/models`); `server/routes/*.mjs` loaded at start; listen on `127.0.0.1` only; the Vite dev server mounts the same handler.
4. **Models script.** `scripts/fetch-models.mjs`: for each file, copy it from `SPEAK_COACH_MODEL_SEED` if given (the planner's folder), else download with HTTP Range resume and five retries (plain `fetch` was cut off three times out of three on this line; `curl -C -` got through), then check sha256 and refuse a mismatch. Files and hashes are in "Files it touches". Unit test with a local stub server: `models script resumes a cut download and refuses a wrong hash`.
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

Load `claude-api` first and follow it for every SDK call: TypeScript, the official SDK, never raw `fetch`, no guessed method names. If the streaming form of the fallback parameter is not in the skill's TypeScript files, check the live docs it points to before writing it.

1. `tests/helpers/fake-claude.mjs`: a tiny HTTP server that answers `POST /v1/messages` with a canned streamed reply and records what it received. The app's server is started with `ANTHROPIC_BASE_URL` pointing at it and `ANTHROPIC_API_KEY=sk-ant-test-0000`.
2. `AC18 partner endpoint keeps the key server-side and refuses other sites` first: a POST with `Origin: https://example.org` → 403 and the stand-in received nothing; a POST with `Host: evil.test` → 403; the same POST from the app's own page → 200; the string `sk-ant-test-0000` appears in no response body or header and nowhere in the page's local storage, session storage, IndexedDB or cookies; the server's socket is bound to 127.0.0.1. Then `server/routes/partner.mjs`. Because this is a guard, add `mutation-testing-discipline`: remove each check in turn and see the test fail (run under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`).
3. Unit tests for the route's limits and error mapping: `partner route refuses more than forty turns`, `partner route maps an authentication error to a plain message`, `partner route reports a refusal as its own event`.
4. `AC17 practice partner hears my turn and answers with its caption` first (clip `clean`, press Space, the speech stand-in): asserts my caption holds "my name is Justin", the stand-in received `model: "claude-opus-5-5"` and a last user message holding those words, the partner caption fills with the canned reply, and the stand-in voice was asked to speak it. Then `src/features/partner/`: the "partner" kind, turn taking on `speech:chunk`, Done on Space, the participant "Alex", captions, the local voice, `partnerTurns`, the "what is sent" line, the headphones prompt.
5. `AC19 partner mode shows setup steps when no key is configured` first (server started with no key and no stand-in), then the setup screen driven by `/api/partner/status`.
6. Stop and report.

### I Join and whole-app checks

1. Merge A, B, C, D, E into `speak-coach-v1` in that order; run `npm run check`, `npm test`, and the whole browser suite.
2. `AC20 a full practice session sends nothing off this machine` first (clip `session-mix`: start a script session with recording and screen share, end it, open the review, open Progress; every request URL collected; asserts all are on the app's own origin or `blob:`/`data:`, and that the page's response carries the CSP). Fix anything it finds (a font, a wasm file or a model fetched from a CDN).
3. `AC22 main screens pass the accessibility scan and a session runs by keyboard` first (axe on six screens; a session started and ended with Tab, Enter and Space only). Fix what it finds. Load `frontend-accessibility-audit`.
4. One joined-up test with everything on at once: `whole app: script session with read-along, delay, recording and cue ends in a review and a progress point`.
5. Look at every screen once at 1280×720 and 1920×1080, in the room and out of it, with screenshots, against "Look and feel"; fix what is off.
6. Docs and records (the last section). Stop at `ready-for-review` and report the head.

## Tests and gates

- `npm run check` (types), `npm test` (Vitest), `npm run e2e` (Playwright, headless Chrome, fake devices). All three green on the joined branch before review.
- Run the browser suite as `systemd-run --user --scope -p MemoryMax=8G -p MemorySwapMax=0 npx playwright test --workers=3`: each browser holds two speech models. If something dies with SIGTERM, 143, 137 or "Killed", check the earlyoom log before reading it as a result.
- Each AC's test runs alone with `npx playwright test -g "<its full name>"`, prints its own pass line in the list reporter, and saves a screenshot.
- On the base commit, with the head's `tests/` copied in, every AC test starts and fails on its own assertion.
- The stand-ins are few and named: fake camera and microphone (Chrome's own), the speech-synthesis recorder (there are no voices in headless Chrome), the stand-in Claude server, and Playwright's clock for the warm-up. Everything else is the real code path, including both speech engines.
- The four `(live)` criteria are yours. The finisher lists them as owed.

## What you do yourself (after the build)

1. In Ubuntu: `cd ~/speak-coach && npm run models` once (about 120 MB), then `npm start`. Open `http://localhost:4173` in Chrome on Windows and allow the camera and microphone.
2. For the practice partner: make a key in the Claude Console and put `ANTHROPIC_API_KEY=…` in `~/speak-coach/.env.local`. Don't export it in your shell: Claude Code would pick it up and bill it.
3. Run AC23 to AC26 and say what you saw.

## Choices made (and why)

- **Vosk plus Whisper, both in the browser.** See "How the app hears you". No Python, no GPU setup, works on the Mac too. The bigger verbatim model on the GPU stays possible behind the same interface.
- **The six filler sounds, not "like" or "you know".** You named "uh" and "um". Words like "like" are also real words, and marking them wrongly would be worse than not marking them.
- **A server-side key, not a browser key.** The Claude API skill has no browser-access rules in its files beyond naming the SDK's "allow browser" switch as one that turns a safety check off. A local server avoids the question, and the app needs a server anyway for the headers.
- **Opus 5.5 at low effort.** The skill's default model; thinking cannot be turned off on it, so low effort keeps replies quick.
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
- **Windows Chrome to Ubuntu:** `localhost` forwarding into WSL normally works for a server on `127.0.0.1`. If it does not on this machine, the fallback is `SPEAK_COACH_HOST=0.0.0.0`, which also opens the app to the home network (the partner route still refuses other hosts and origins). Not the default.
- **Screen share plus teleprompter:** if you share your entire screen, the recording shows the app itself. Sharing a window avoids it.
- **Long recordings are big** (roughly 10 MB a minute). The app shows the space used and lets you delete.
- **Partner latency:** Opus always thinks a little; a reply may take two to five seconds to start. Q2 = B is the faster choice if that bothers you.
- **Delayed feedback has a floor:** the browser and the sound card add 20 to 40 ms; Bluetooth adds 150 ms or more.
- **A slow, flaky download line** (about 0.25 MB a second to Hugging Face today, with cut-offs). The models script resumes; the planner's copies can seed it.
- **Parallel builders on one machine:** five Chromes with speech models at once is heavy. Ports and caches are separate; heavy runs should be staggered; browser suites run under a memory cap.
- **Not a medical tool.** The copy says so, and AC21 keeps it saying so.

## Skills

- Planner (this plan): `engineering-best-practices`, `implementation-planning`, `claude-api`, `ux-frontend-workbench`, `frontend-design:frontend-design`, all loaded.
- Every builder: `engineering-best-practices`, `test-driven-development`, `git-commit-rules`.
- UI tasks (F1 shell, A, B strip, C review and progress, D screens, I look-over): `ux-frontend-workbench`, `frontend-design:frontend-design`, `frontend-testing-workflow`, `webapp-testing`; C's charts: `dataviz`.
- E: `claude-api`, `security-best-practices`, `mutation-testing-discipline` (the guard).
- I: `frontend-accessibility-audit`, `privacy-compliance-guard` (the privacy check and the README's privacy section).
- Reviewers: `requesting-code-review`, `code-review-practice`; fixers: `receiving-code-review`; a bug met on the way: `systematic-debugging`.
- No project skill exists yet. `feature-dispatch/references/repeat-mistakes.md` applies to builders, reviewers and fixers.

## Files it touches

New repo `/home/justin/speak-coach` (everything in "Repo layout"). Nothing outside it except:
- `~/.cache/speak-coach/models/` (model files, by `npm run models`) and `~/.cache/speak-coach-v1-<role>/` (each agent's Chrome profiles and build caches).
- `~/.hermes/plans/speak-coach/…` (this plan, briefs, evidence).

Model files and their sha256 (as downloaded by the planner):
- `vosk-model-small-en-us-0.15.tar.gz` from `https://ccoreilly.github.io/vosk-browser/models/vosk-model-small-en-us-0.15.tar.gz`, 41,184,862 bytes, `f0b24bb92a48ca575b6a96500d6b543f0f079c573dfe85bbe16001fc0404e1d8`
- `Xenova/whisper-base.en/onnx/encoder_model_quantized.onnx`, 23,200,856 bytes, `d0d4e59e2842617b39787cece73d7e8f76f99b1697d3386c0e682eca2269f4a1`
- `Xenova/whisper-base.en/onnx/decoder_model_merged_quantized.onnx`, 53,707,027 bytes, `a25afc5858a20aabb7652cb2d555996ebe10691a69bbdb423d5073d52f060325`
- `Xenova/whisper-base.en/tokenizer.json`, `c6ee8f089220a5b1188f6426456772572671c6141ae007eecb83c6a8349f5deb`, plus `config.json`, `generation_config.json`, `preprocessor_config.json`, `tokenizer_config.json` from the same repo (the builder pins their hashes and a fixed revision instead of `main`).

Test clips (16 kHz mono WAV, in `planner-probes/clips/`, to be copied to `tests/fixtures/audio/`):
- `clean.wav` `12dca02771f469db48e95faa8166d3add103ee3f262e2b84c2b80e7d1129a6b5`
- `fillers.wav` `8173538ac68ca1bed1e340a2a8eff994632a4bc85580ff7ffd323ba31985cb03`
- `repeats.wav` `4aa288f19884bdff0eb77fc5d0f13d4e0c1e92197c75e5604350232efa58d951`
- `block.wav` `a9917dae6d654310c46d9ffeeb6c09130b25a4d2d68f28f43aff3b63b359713b`
- `partword.wav` `44f7c3e0a76a925f171c6abafa1bd79ccac1abaaf3f180e238267c7875755d86`
- `session-mix.wav` (fillers + repeats + block, 29.45 s) `d035368c9a33e4e2b548f6ba99fdb6f6dffab61adb57b7e9d12ec3eb7c36c211`

## Docs & records (last task; builder I writes the repo files, the finisher and the main session the rest)

- `/home/justin/speak-coach/README.md`: what it is, the practice-not-treatment note, how to run it (models, start, the Windows Chrome address), the partner key file, what stays local and the one thing that does not, how the app hears you and its limits, the thresholds, how to run the tests, how the test clips were made.
- `/home/justin/speak-coach/CLAUDE.md`: commands, ports, cache folders, the feature-folder rule, "the base owns packages and database stores", the fake-device test recipe, the tone rules. Listed in `.git/info/exclude`, never committed.
- `/home/justin/speak-coach/.env.local`: not created by any agent; the README says how.
- `~/.claude/setup/projects.tsv`: a line for `speak-coach` with its desktop path, then `sync.sh links` (main session), so the project's `CLAUDE.md` copy syncs.
- `~/.hermes/plans/speak-coach/evidence/speak-coach-v1/plan-approved.md` (on "go"), `review-<n>/`, `verifier/`, `auditor/`, `follow-ups.md`, and the `planner-probes/` folder that already exists.
- `~/.hermes/plans/speak-coach/briefs/`: one brief per role and slice.
- A memory note for the project (main session): how to start it, the two models, the headphones rule, where the key lives.
- This plan file: amended only by a planner.

## Later (not in v1)

- A floating teleprompter window that stays on top of a real Zoom call (Chrome's picture-in-picture for documents).
- Held sounds ("ssssso") detected from the audio itself.
- Faster cues in free talk (Whisper on a rolling window on the graphics card).
- A bigger verbatim model on the desktop's GPU, behind the same interface.
- "Like", "you know", "so" as optional fillers.
- Tuning the thresholds from your own recordings; export and import of sessions between the desktop and the Mac.
- A nicer read-along voice (a local neural voice) with exact word timing.

## Other things found (not fixed, not part of this job)

- `python3 -m venv` fails on the desktop: `ensurepip` is missing (`python3.14-venv` not installed), and there is no `pip`, `uv` or `pipx`. Any job needing a Python package is stuck without sudo. Seen 2026-12-13. Low.
- Downloads from Hugging Face through Node's `fetch` were cut off three times out of three ("terminated", "other side closed", at about 85 MB); `curl -C - --retry` finished. About 0.25 MB a second. Low to medium for any job that pulls models.
- Installing `@huggingface/transformers` and `kokoro-js` pulled two copies of `onnxruntime-node` with GPU libraries: 1.2 GB and over 8 minutes. Low.
- The `ant` CLI is not installed and `~/.config/anthropic` does not exist, so "sign in with `ant auth login`" is not available today. Info.
- The Claude API skill's files do not cover calling Claude from a browser page (the brief expected "browser-access rules" there). Info.

## Justin's answers (2026-12-13)
- "Just go, go, go with everything": go on the plan and every ⭐ answer: Q3 A (one composited video), Q4 A (one-click dismiss, AC11 kept), Q5 A (base builder, then parallel slices, then a joiner).
- Q1/Q2 replaced: "I don't want a [Claude] API key. I want it to be free mostly." No paid API and no API key at all. The AI practice partner must be free to run (revise pending).
