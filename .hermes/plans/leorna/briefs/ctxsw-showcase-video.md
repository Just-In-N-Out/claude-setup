# Brief: the showcase video of context switching (for Justin, to show his team, the CEO and the COO)

**Role:** video maker, fresh. No code change, commit, push, upload or post. Paths under `/home/justin/.hermes/plans/leorna/`. Work folder: `videos-context-switching/showcase-2026-12-27/`.
**His words, 2026-12-27 13:3x:** "I want to record a video that of what I have been building for the past two weeks with all the features and the power of what I am building and the importance, and with the start of the video giving an overview." Earlier (12-24): "record a video going over all of the features and showing the impact of context switching". The rest of his wishes: skill `team-video` (five parts, privacy, music, transitions, CEO/COO rules). His own explanation of the first video (12-23) is quoted there.

## Material
- **The raw recording stays as it is for good** (his word 13:3x; write-protected copy in `C:\Users\Admin\Videos\Leorna-Context-Switching\raw-live-run-2026-12-27\`): only read it.
- The recorded live run on version `4a2bbfb`: one long recording and one clip per step (`evidence/ctxsw-live-final/`: RUN.md "Recording", `tools/rec.sh cut`, RESULTS.md says what each step showed; `pics/partB/`). Only steps marked as shown there. The whole recording never leaves the PC and isn't copied to a synced folder.
- NOT in the video as recorded: B6 where the wrong Codex chat was taken (being fixed; a new clip comes from the next version), the card with the old sentence "Only you can read your chats" (it is being changed: never show or say it), update questions of Codex, the offers of anything marked fault.
- Scripts of the last showcase: `videos-context-switching/progress-2026-12-23/scripts/`; voice, ffmpeg and page-to-video: memory notes `desktop-video-toolchain`, `demo-video-toolchain-mac`.

## The video (five parts; length: see "Every feature" below)
1. **Before (about 15 s):** until now a chat stayed in the tool you started it in: a limit is reached or you want the other tool, and you explain everything again.
2. **Overview (30 to 40 s), at the start as he asks:** all features at a glance, one short line and one simple picture each: switch between Claude Code and Codex with the whole chat; go back to the same chat; offer at a usage limit; Windows and Ubuntu; Continue in the app; share with a teammate, import, take back; background upload that he controls (folders, private, pause, delete, secrets removed). Mac: "coming next".
3. **Live, the main feature:** the 1,200-message chat goes to Codex and back, with what was written there; two tabs, each its own chat.
4. **Live, the rest:** the usage-limit offer; Ubuntu; share, import, take back; what uploads: folder off, private, pause.
5. **Why it matters (about 20 s):** before and after in one line, what it is worth to the company: nobody explains a problem twice, no tool holds your work, a colleague goes on where you stopped, the company keeps control of what leaves the PC (only what is proven; no made-up number). End: what comes next.
Only true, proven sentences. No dates promised, no card ids, no names, addresses, emails, user folders, other chats. One account: nothing on screen claims to be a second person. His old request stays: for CEO and COO the worth first, text readable on a projector, calm music, one kind of transition.

## Every feature with its significance (his word, 2026-12-27 13:3x: "Make sure it lists all the features and the significance of every feature, alright?")
Each of these is named on screen AND in the voice, with what it does and why it matters. None may be missing. Check every line against RESULTS.md and the card's approved plan before it is spoken; reword what isn't proven, and tell "main".
1. **Switch between Claude Code and Codex with the whole chat.** Why: a limit or a better tool for the job no longer means starting over.
2. **Switch back into the same chat.** Why: one line of work, no pile of copies.
3. **Word for word, also for long chats** (1,200 messages in the run). Why: you can trust that nothing is missing.
4. **The right chat for the terminal you are in; a list when Leorna isn't sure.** Why: several tabs can be open without a mix-up. (The list for an untrusted Codex hook comes with the next version: its clip goes into the marked place.)
5. **The offer at a usage limit.** Why: you go on working at the moment you would be stopped.
6. **Chats where you went back, and Codex's helper chats, are handled right.** Why: what arrives is the conversation you really had.
7. **Windows and Ubuntu together.** Why: it works where our engineers work.
8. **Continue in the app.** Why: no command to remember.
9. **Share a chat with a teammate, who imports it into their own tool.** Why: a colleague goes on where you stopped, without a hand-over meeting.
10. **Take a share back; the copy on the server is deleted.** Why: sharing isn't final. (Say only what the card promises: a chat already imported stays with the teammate.)
11. **Background upload and staying signed in.** Why: it is ready when you need it, with nothing to do by hand.
12. **You choose what uploads: per folder, private, pause, delete; passwords and keys are taken out first.** Why: people can use it at work without worry. (Never "only you can read your chats"; never "all secrets".)
13. **Mac: "coming next".**
**Length:** this wish goes before the 2:30 to 3:00: up to about 4 minutes is fine. Overview at the start names all of them at a glance; the live parts then show each with its "why" in one short sentence. Say the final length and offer a short cut for the CEO and COO.
Add to the return: `features[{number, seconds_in_video, spoken_what, spoken_why, clip, proven_by}]`, all 13.

## Do
1. `SCRIPT.md`: per scene the voice line, the picture, the clip with its time, seconds. Then make the whole draft.
2. Look at every clip and at sheets of the finished video frame by frame for private things; covers right in every frame.
3. Leave two marked places for clips of the next version (the list when Leorna isn't sure; the corrected card), short, so that they can be put in without cutting the rest. The draft has to work without them.
4. Load: other agents build and test on this PC: processors 0 to 7 only, memory cap as in `gates.md`; headless Chrome only with its own profile. Nothing on his screen. Don't run `sync.sh`.
**Skills (load, say so):** `team-video`, `leorna`, `privacy-compliance-guard`.
## Return
`{status, video{path, seconds, size}, script, feature_sentences[{sentence, proven_by}], covered_or_cut[], places_for_new_clips[], private_check, skill_lessons[{skill, lesson, evidence, enforce}]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
