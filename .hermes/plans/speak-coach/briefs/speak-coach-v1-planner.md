# PLANNER — speak-coach, feature "speak-coach-v1"

Role: PLANNER for new project `speak-coach`, feature "speak-coach-v1". Write a plan Justin will approve; don't build anything. Make no repo, folder, branch, code or commit.

## The request (rewritten)
Justin wants a **browser app** that helps him practise public speaking, especially on Zoom calls. Two separate problems:
1. **A stammer**: he freezes/blocks on words, often at the start of speaking, and can't get the word out.
2. **Filler words**: "uh", "um".
He wants to record himself (camera + screen share), read from a teleprompter, and get **live help while speaking** as well as review afterwards. The app should feel like a Zoom call as much as possible.

Agreed v1 scope (Justin picked all of these):
- Record webcam + screen share together (MediaRecorder + getDisplayMedia), save/download locally.
- Voice-following teleprompter: scrolls as he speaks, waits when he blocks (not fixed speed). Script placed near the top, under the camera, for eye contact.
- Read-along voice (choral speech): text-to-speech reads the script in sync as he speaks; volume slider so he can fade it out over sessions.
- Live filler alerts: subtle visual cue when he says um/uh; encourages a silent pause instead.
- Recording review: playback with transcript, fillers/blocks/repetitions highlighted; words per minute, filler count, block count; progress over sessions.
- Opening-words drill: drills sentence openers and his self-introduction (name), where blocks happen most; tracks the words he blocks on.
- Warm-up (about 2 min: breathing, humming, slow phrases) + nervousness rating before/after each session, shown over time.
- Delayed auditory feedback: his own voice in headphones delayed ~50–100 ms, adjustable, on/off.
- AI practice partner: asks follow-up questions / small talk like a real call, unscripted practice. Needs a Claude API key (the only non-local feature). Load `claude-api` for the model ids and the browser-access rules; default to the latest Claude models.
- Zoom-style practice room: his webcam as a call tile, placeholder participant tiles.
Everything else stays on his machine (privacy): no uploads except the AI partner's calls.

Justin's own words:
> I want to create software where I can record myself to help me become a better public speaker. I feel like an issue I have is that every time I start talking, I freeze because of my stammer and I can't pronounce the word. … I'm going to record myself and show my screen. Maybe there's a teleprompter that I can show or read out. I want to try to imitate that as much as I can, especially when I'm talking on Zoom to other people. There's also the issue where I say "uh" or "um" just like that. I really want to fix those filler words.
> Yeah, sure, we can do a browser app. You can do a live hub [help] as well. If you can have multiple agents, that works good.

## Where
- New project folder: `/home/justin/speak-coach` (doesn't exist yet; the builder creates it with `git init`, an initial commit on `main`, then builds on branch `speak-coach-v1`). Personal project (identity `Just-In-N-Out`), not Leorna. No project skill exists yet.
- Machine: Windows desktop, Ubuntu on WSL2. Headless Chrome/Playwright there misses libs such as libnss3; `LD_LIBRARY_PATH=~/.cache/chrome-libs/...` fixes it without sudo (see memory note `desktop-test-browser-libs.md` in `~/.claude/projects/-home-justin/memory/`). Plan tests that can run headless: fake media devices (`--use-fake-device-for-media-stream`, `--use-file-for-fake-audio-capture=<wav>`), so speech features can be tested with recorded WAV clips that contain fillers and repetitions.
- Plan file: `~/.hermes/plans/speak-coach/speak-coach-v1.md`. Evidence folder (for later roles): `~/.hermes/plans/speak-coach/evidence/speak-coach-v1/`.

## Things to decide in the plan (investigate, then choose and explain)
- **Speech recognition that keeps fillers.** Chrome's Web Speech API sends audio to Google and usually strips "um/uh". Options: local Whisper in the browser (transformers.js / whisper WebGPU/WASM, prompted to keep disfluencies), a small local server, or an audio-level filler/pause detector. Live alerts need low latency; the review can use a slower, more accurate pass. Pick, with the trade-offs, and say how block detection works (long silence mid-sentence, repeated syllables, prolonged sounds).
- **Stack**: keep it simple and testable (e.g. Vite + TypeScript, plain or one small framework), IndexedDB for sessions and recordings. Unit tests plus browser tests (Playwright) for each AC.
- **AI partner key handling**: where the key lives (entered in the UI, stored locally) and how calls are made from a browser app safely enough for a single-user local tool; a tiny local proxy is fine if better.
- **Parallel build**: Justin is happy for several agents to work at once. Group the tasks into slices that can be built in parallel by separate builders with little file overlap (e.g. recording + Zoom room; teleprompter + read-along; speech analysis + review; drills + warm-up + DAF; AI partner), after a shared foundation slice (app shell, storage, speech engine interface). Say which slices depend on which, and propose the order.
- Tone and safety: supportive, never shaming. The stammer features support practice; don't claim to cure stuttering. A one-line note in the app suggesting a speech-language therapist is fine.

## Plan requirements
Load the skills first and say so: `engineering-best-practices`, `implementation-planning`, `claude-api` (for the AI partner), `ux-frontend-workbench` and `frontend-design:frontend-design` (UI). Name in the plan's `## Skills` section the specialist skills the build needs (e.g. `frontend-testing-workflow`, `webapp-testing`, `frontend-accessibility-audit`, `privacy-compliance-guard`).

Make the plan self-contained: request played back, approach, tasks, tests, choices, open questions, risks, the parts it creates. Put the **Questions** section at the top, right after the title, each with lettered options (A, B…, under ~60 characters each) and the recommended one marked; write the plan as if the recommended options were chosen. Number the ACs near the top as AC1, AC2… (never AC1a; a split part takes the next number), each with its test by name, the whole AC on one line (`ac-check.sh` matches names line by line). Justin gave no ACs, so mark every AC **proposed**: `- AC3 (proposed): …`. Tag `(live)` right after the id for an AC only Justin can check (e.g. that it feels right on a real Zoom call, the real microphone, the real Claude API key): `- AC3 (proposed) (live): …`. Every AC needs a screenshot or a terminal capture as evidence, so make each one checkable. End the plan with a **Docs & records** task naming every file the build and finish will update (README, a project `CLAUDE.md` kept out of git via `.git/info/exclude`, plan copy, notes).

Answer in plain words. You can't ask Justin anything: put questions in `questions`, each with 2–4 short options and the recommended one marked.

If you find any other bug or problem along the way, don't fix it or fold it in: list it in `found_else` (one line each, with evidence and severity) and in an "Other things found" section at the end of the plan.

Skill lessons: if you learn something reusable (a gotcha, an approach that worked after one failed, a skill step that was wrong, missing or stale), don't edit any skill or memory file: list it in `skill_lessons[{skill, lesson, evidence, enforce}]` and a "Skill lessons" section of your report, naming the skill (or `memory`). `enforce` is `none`, or, when the lesson is about a rule that was broken or nearly broken, a one-line proposal for a check that would have caught it (kind, what it checks, where it runs). An empty list is the normal answer.

Scratch: keep all scratch in your own `<scratchpad>/speak-coach-v1-planner/` folder, created fresh (`mkdir` without `-p`), and remove only that by its literal absolute path. On the WSL desktop `/tmp` is a small RAM disk: keep only small files there; put Chrome profiles, node_modules and builds in `~/.cache/speak-coach-v1-planner/`. A command that dies with SIGTERM, exit 143/137 or "Killed" may be an earlyoom kill (check `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); rerun such a check under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.

## Return
`{name, plan_path, playback, summary, choices[], questions[{q, options[], recommended}], acs[], live_acs[], slices[{name, tasks, depends_on}], risks[], touches[], found_else[], skill_lessons[]}`. End the report with `MAIN SESSION: check and save these skill_lessons now.`
