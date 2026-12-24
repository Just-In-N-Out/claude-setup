# Character builder brief: the guy and the girl, talking

Role: builder of two characters and their talking. Project `/home/justin/video-channel`. Read its `CLAUDE.md`, `docs/VIRAL-LOGIC.md` on visuals,
`videos/001-igloo/anim/people.py`, `look.py`, `model.py`, `scene.py`, `server.py`, `job.sh`, `serve.sh`, and look at frames of
`videos/001-igloo/out/final-5.mp4`. Read `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` before you start.
Justin (2026-12-23): "make a video but the guy is talking to a girl". The igloo story becomes a conversation between two adults who build it together. Another
agent is writing the conversation and recording the voices now; a third will build the whole film with your characters.
## Set up
Copy the code you need into `videos/001-igloo/talk/anim/` (link or point to the big `assets/`), so the finished film stays reproducible. Change nothing in
`videos/001-igloo/anim/`, `out/` or `audio/`. The chosen look stays: "A, clean model" (`look.py`), rounded, friendly, flat colours, not realistic.
## Build
1. **Two adults you can tell apart at phone size, from the front, the side and behind:** he keeps the orange parka; she gets a clearly different colour that
   works against snow, purple sky and orange walls. Different silhouettes too: height, build, hair (her hair or braids visible, his short hair and perhaps a
   short beard), face shape, eyebrows. Hoods may be down or pushed back if that shows the faces and hair better; your choice, but heads must not look bald or
   cut out. Same design family as today's person, both appealing, dressed for the cold, both clearly grown up. Nothing revealing or suggestive, no copy of
   an existing character.
2. **Talking:** `pose(h, t, ..., mouth=0..1)` drives the mouth on top of any mood; add a rounder shape for o/u and closed lips if it is cheap. Lips must not cut
   through teeth or cheeks, and the mouth must read at 1080x1920 in a chest-up shot. While talking: small head moves on stressed words, eyebrows, blinks every
   2 to 5 s at uneven times, breathing. The listener looks at the speaker, reacts and is never frozen.
3. **Acting, blendable on top of standing, sitting and crouching:** look at the other person's eyes; point at something; shrug; hands on hips; arms crossed;
   nod; shake the head; laugh; doubtful (one eyebrow up); worried; proud; shivering (exists). Mittens on is fine.
4. **Two together:** two-shot side by side facing three quarters to the camera, over the shoulder, both sitting on the snow bed inside, both lifting or placing
   a block. No arms through each other. Extend `check_hits.py` and `check_moves.py` to two people and run them.
5. **Test clip, 8 to 12 s:** at true 1080x1920, both in front of the half-built wall in a two-shot and one closer shot, speaking the first lines from
   `videos/001-igloo/talk/audio/lines.json`, `mouth.json` and `voice.wav` (formats: `[{"id","who","text","a","b","mood","words":[{"w","a","b"}]}]`, and
   `{"fps":30,"n","guy":[0..1],"girl":[0..1]}`). They appear while you work; until then use made-up curves. Lip movement within one frame of the sound.
   Save `talk/out/test-talk.mp4` with the voice, and `talk/out/characters.png` (both, front, side, back, and six faces).
Look at every result yourself at full size and at 25% size, and fix what looks wrong before you report: faces are what people will watch.
Write `talk/anim/PEOPLE.md`: every state and gesture with its range, what clashes, render time per frame with two people, and how to start.
## Limits
Install nothing, no uploads, no accounts, do not name or open the project's private folder. Another session is using this PC: Blender through `serve.sh` and
`job.sh` only, one at a time, stop the server when you finish; other work under 4 GB. Exit 137 or 143 may be a memory kill: check
`journalctl -u earlyoom --since "-30 min" -o short-iso | /usr/bin/grep -E 'sending SIG[A-Z]* to process'` first. Stop only programs you started.
New files only in `videos/001-igloo/talk/` (not `talk/script.md` or `talk/audio/`). Aim for about an hour; a good talking face matters more than extra gestures.
Final message: what exists, file paths, what you saw in your own check, what is still weak, render time per frame, `skill_lessons` (list of {skill, lesson,
evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
