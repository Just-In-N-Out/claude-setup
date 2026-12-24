# Common rules for every agent on video 002 (read first)
Project `/home/justin/video-channel`. **Read `marcskill.md` there in full: it is the method for this video and it wins over our older notes.** Then `CLAUDE.md`.
Justin's order (2026-12-23): "Now I want you to make a video. It should be a concept but it has to be like a small help guide for guys when they are texting
a girl and she's not replying, and what they should do. Make it a bit funny and all, a bit dark as well."
Decided for this video: vertical 1080x1920, 24 fps, **62 to 70 s** (longer than Marc's 50 s, because TikTok pays only above 60), realistic look, one continuous
shot, **Kokoro** voice (free, installed; ElevenLabs is not connected). Everything hangs on word times, so another voice can replace it later.
Content limits: she owes nobody a reply, and the guide says so kindly. No tricks, jealousy games, checking up on her, insults, or "women are like this". The joke is
always on him. Dark means gallows humour about the *conversation* dying; never self-harm, never violence or threats to a person. No swearing, nothing sexual.
No realistic faces, no brand logos, no copy of a real app's screen (own chat design). No invented numbers: a number needs a source link.
Limits: install nothing, spend nothing, no uploads, no accounts or sign-ins, never open or name the project's private folder. No personal details in web requests.
Igloo files (`videos/001-igloo/`) are read-only: copy code out of there, change nothing. Drive C: has only 21 GB left: keep big files few, delete your own leftovers.
Temporary files: your own `mktemp -d` folder in the scratchpad; delete only that one, never `scratchpad/*`.
Under 4 GB of memory unless your brief says more. Exit 137 or 143: check `journalctl -u earlyoom --since "-30 min" -o short-iso | /usr/bin/grep -E 'sending SIG[A-Z]* to process'`
before reading it as a result. Stop only programs you started. Keep commands short, run independent parts side by side, your own checks about a minute.
Final message: what exists with full paths, what you checked and how, what is weak or unchecked, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is
normal) and the line: MAIN SESSION: check and save these skill_lessons now.
