# Writer: "she's not replying" (steps 1 to 5 of Marc's order)
First read `_common-marc.md` next to this file. You own `videos/002-no-reply/script.md` and `videos/002-no-reply/audio/`. No pictures, no Blender.
1. **Concept.** Think of three, choose one, keep the others in the file in two lines each. The one to beat: *every extra text is another shovelful; he is digging the grave of
   his own conversation.* A phone glows on a bed at night, the camera goes into the chat, his lonely message stands there like a headstone, and each "hey", "??", "guess ur busy
   lol" digs deeper, until the advice is simply: put the shovel down and climb out. It must be one connected place for one unbroken camera, at most about 12 models built with
   code, and one recurring character with no realistic face (his own message bubble, a small skeleton, or a hooded figure from behind). Pick what is funniest AND can be built
   well. A stranger with the sound off must get it.
2. **It must really help:** four or five clear things to do, in order, a friend would sign: one text is enough for now; assume she is busy, not dead; after a day or two send
   one follow-up that is easy to answer; never "??"; still nothing is an answer, so leave it kindly and go live your life. Check against two or three good sources and link them.
3. **Script,** by Marc's sections 5 and 19: hook inside 2 s, one running joke, last line leads back into the first picture. About 150 to 180 words. Justin found our last script "not smooth":
   short spoken sentences, yes, but each one must grow out of the one before. No row of clipped fragments, no clever line that needs a second thought. Dry, calm narrator who
   talks to "you", like a nature film about a man making it worse. Write what is seen next to every sentence; no picture, no sentence. Read it once as a bored teenager and
   once as a woman who gets such texts, and fix what makes either of them roll their eyes.
4. **Voice:** Kokoro in `~/.cache/video-channel-voice/.venv` (start from `videos/001-igloo/script-v3/voice.py`), male, dry, `am_fenrir` or `am_michael` or a better one by measurement.
   Several takes per paragraph, keep the one with lively pitch and clean words; silence under about 20% apart from pauses meant for a joke; 1 to 1.5 s free after the last
   word; whole film 62 to 70 s. Check with a decoded transcript that every word is there.
5. **Plan:** `audio/voice.wav` (48 kHz, -16 LUFS), `audio/words.json` (`[{"w","a","b","s":sentence number}]`), `audio/events.json` (named event times taken from words, never typed
   by hand: `{"name":{"t":sec,"word":"...","what":"..."}}`), and in `script.md` a table: time, words, picture, what moves and what causes it, camera (target, close or wide, from
   where), sound, light. Something new every 2 to 3 s. Also: list of models with real sizes, music style from Marc's list that fits, title (three), description, tags, and the
   two short thumbnail lines.
Aim for 25 minutes. Put the full script text, seconds, words and sources in your final message.
