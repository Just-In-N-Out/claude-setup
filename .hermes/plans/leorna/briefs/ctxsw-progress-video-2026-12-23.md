# VIDEO brief: one short progress video of the context switch, recorded about 14:00 on 2026-12-23

**Role:** video maker. **Model:** Opus 5.6, effort high. You change no source and commit nothing. Folder: `/home/justin/.hermes/plans/leorna/videos-context-switching/progress-2026-12-23/` (scripts, notes); big files under `~/.cache/vcs1/`; the finished file also to `C:\Users\Admin\Videos\Leorna-Context-Switching\`.
**Justin's words, 2026-12-23, 08:40:** "do oyu think we can record a live video on what we havbe and building?", then "can we make a video at like 2pm today?" This is a progress update for the team; the 3–4 final videos come later.
**What he likes** (memory notes `update-videos-short`, `desktop-video-toolchain`; tools and scripts in `videos-s12/`, `videos-context-switching/scripts/`): about 60 s, landscape 1080p, only the important parts, one plain sentence per scene, voice `af_heart`, no script to approve, finished draft to show. The REAL app, REAL terminals and his REAL server on the screen, nothing re-created.

## Part 1, now: everything that needs no window
1. Read `evidence/ctxsw-live-joined-2/report.md` and `kit/`, `briefs/ctxsw-live-now-2026-12-23.md` (the live run that uses the same build and goes first; its agent owns `~/.cache/lvn`, `%TEMP%\cb-show`, the proxies and the hidden console: read, don't touch), `videos-s12/` for the recording scripts.
2. Scenes (yours to improve): (a) a long made-up Claude Code chat, scrolled for a moment; `leorna switch codex` typed in that terminal; the line with the number of messages; Codex opens with the same chat, scrolled to its first message; (b) the app: the Ubuntu folder's chats in "Continue my chat", one click, the terminal opens with the chat; (c) "Share with teammates" on a made-up chat, and importing it. Last card: what comes next ("Switch back into your own chat", "Import straight into Ubuntu").
   Only what build `167210af70c32fd4d9c64805c8216e68b4a1e447` really does. Nothing is claimed that the live run hasn't shown.
3. Made-up chats that read well: an ordinary small project (a to-do app or a recipe site), 60 to 120 messages, no names of real people, companies or places, no scrambled text on the screen. Made as the kit makes its chats, so both tools open them. Test them without a window and without internet.
4. The recorder: the app window and a terminal at a fixed size, not the whole desktop, no notifications, no taskbar. **Hidden in every frame:** the server's address, email, his name in paths, the PC's name, ids, codes, other chats and folders in the lists. Prefer a clean place that never shows them (a scratch folder such as `C:\demo\recipes`, a short prompt, the app's test folder); mask only what is left, and check frame by frame.
5. Voice, cards, the cut with stand-in clips, so that only the recordings are missing. Then report "ready", with the exact list of screen steps and minutes.

## Part 2: only after the main session says "the screen is yours, record"
Rules of `briefs/ctxsw-live-now-2026-12-23.md`, "Hard rules", all of them: backup and read-back, last input before each window (if he is back: stop), only your own made-up items on the server by exact id, nothing for the whole server, no sign-in or sign-out, no tool updated, his real Codex or Claude Code only with your made-up chat, no update menu answered. **Whatever the tools send to an AI is your made-up text only; type at most one short question if the scene needs an answer, otherwise nothing.**
Then cut, check every frame for private things, and look at the whole video once. Aim: a finished draft within 45 minutes of the recording. Restore everything.

## Load
Windows has 1 to 3 GB free and other agents run tests: voice, renders and ffmpeg under `systemd-run --user --scope -p MemoryMax=3G -p MemorySwapMax=0`, one at a time, through `evidence/1k5ntzu0vgc/planner/tools/turn.sh` when longer than a minute. C: has about 22 GB free: keep under 2 GB, remove raw clips at the end.

## Return
Part 1: ready or not, the scenes with their sentences, the list of screen steps with minutes, what could show something private and how it's hidden. Part 2: the file, its length, what is real and what is a card, the frame check, what is left on the server and the PC. `skill_lessons[{skill, lesson, evidence, enforce}]`; end with `MAIN SESSION: check and save these skill_lessons now.` Never upload or post anything.

## Changed 2026-12-23, 08:58 (Justin's words)
"Can you record a video showcasing the sharing chats between teammates and like like context switching live on a large chat? For my team to show them what I am building". Two main scenes, 75 to 90 s: (1) `leorna switch codex` live on a readable made-up chat of about 1,200 messages, waiting cut but with the real time named; (2) share in the app, then import it as a teammate would (one account on his server: nothing on the screen claims to be another person, no second sign-in).

## Changed 2026-12-23, 09:05 (Justin's words)
"at the start [I] want to give the teammate an overview of what we are building with this context switching and like the features that like it will have ... sort of like a video which showcases what I really have been working on and give an importance and how it's really going to help the team." → one connected story, 2 to 2.5 min: the problem; what we are building and its features (unfinished ones marked "coming next"); live switch of the large chat; live share and import; how it helps the team. Before that: "Let's check first all this works": nothing is recorded that the live run hasn't shown.

## Changed 2026-12-23, ~09:15 (Justin's words)
"Let me know when the video is done ok add music have a nice transition this will be showcased to the CEO and COO". Audience CEO and COO: what it is worth, no jargon, readable on a projector; music we may use (own script or CC0), quiet under the voice; one transition style; original Leorna end card. Main session looks at 8 to 10 stills before he gets it. Tell him when it's done (push notification too).

## Changed 2026-12-23, ~09:20 (Justin's words)
"Make sure at the end of the video I talk about the features I am working on now ok and tell me what they are before you mention in the video". List shown to him in chat (five lines: back into your own chat; import into Ubuntu; take back a share deletes the server's copy; Codex chats that went back; picks the right chat or asks). Not in the final cut before his word.
**Justin's answer, ~09:30:** "Ok mention 1,2,3 and mention they are being built". Exactly these three: back into your own original chat; import straight into Ubuntu; taking back a share deletes the server's copy. Said as "being built now".
