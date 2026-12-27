---
name: team-video
description: "Use when making a Leorna video for Justin's team or shorts."
version: 0.2.0
author: Justin (Justin-Leorna)
license: MIT
metadata:
  hermes:
    tags: [leorna, video, demo, update, recording]
    related_skills: [leorna]
---

# Videos for Justin's team

How Justin wants a video that shows what he is building. His words of 2026-12-23: "at the start I want to give the teammate an overview of what we are building … and the features that it will have … sort of like a video which showcases what I really have been working on and give an importance and how it's really going to help the team", and "explain that it [didn't] have this before".

## Pick the kind first
| Kind | Length | Shape |
|---|---|---|
| **Feature showcase for the team** (a big feature) | 2–2.5 min | the five parts below |
| **Update** (several small changes) | 3–4 videos of 30–60 s | one sentence per change, only the important parts |
| **Architecture** (for the CTO and the team) | 2–2.5 min; about 5 when he asks to "explain it slowly" (stick figures, `architecture-2026-12-23`) | one connected story, overview first, each part says why |
| **Short / demo** | under 60 s | a problem-first opening, then the product; own concept, original Leorna end card |

## Feature showcase: five parts
1. **Before (about 15 s):** what you could not do until now, as a moment everybody knows. "Until now, a chat stayed in the tool you started it in."
2. **What we are building (25–40 s):** the features at a glance, one short line and one simple picture each, before any demo. What isn't finished is marked "coming next".
3. **Live, the main feature:** the real app and real terminals, with a big example, not a toy one.
4. **Live, the team side:** what a teammate gets from it (sharing, handing over).
5. **Why it matters (about 15 s):** before and after in one line, and how it helps the team every day.

## Rules
- **It works first, then it is recorded** ("Let's check first all this works", 2026-12-23): only what a live run on the same build has shown. No made-up numbers, no dates promised.
- **Real recordings** for the product; only the overview, before/after and end cards are drawn. Waiting may be cut when the real time is named.
- One connected story: crossfades, no hard cuts, no dips to black; each scene as long as its voice line plus about 1 s; the last picture holds about 2 s after the voice.
- **Music and transitions** (Justin, 2026-12-23): calm music under the voice, made by our own script or CC0 with its source noted, never from Spotify or YouTube; one transition style for the whole video.
- **For the CEO or COO:** what it is worth to the company first, no command-line detail in the voice, text readable on a projector.
- Plain words, "we" and "Leorna", no card ids, no jargon in the voice.
- No script to approve: make a draft, show it, change it. Never upload or post it unasked.
- **Private things in no frame:** server address, email, real names, user folders, PC name, ids, other chats. Made-up chats that read well, never scrambled text and never a real chat. One account on the server means nothing on the screen claims to be a second person.
- Before a recording: ask for the screen with a start and end time, back up his settings, restore after (`leorna`, live run rules).
- **While recording** (2026-12-23): a script types a terminal line only when the last screen line is an empty prompt (an AI tool still open takes the line as a message and answers it: twice). Put the demo chat into an "Upload" folder right before the take, or the helper has sent it already and the switch says "sent 0 new messages". Put an empty window of our own over everything behind the app first: covering his terminal afterwards blacked out a whole clip.
- **Covering private things in a long recording** (2026-12-27): `~/.hermes/plans/leorna/evidence/ctxsw-live-final/tools/clips.py` reads one frame a second with Windows' own text recognition, enlarged and also inverted (one plain reading missed 4 of 8 paths), covers, then reads the finished clips again. It can't tell a real chat title from a made-up one: cover whole list pages such as "Add older chats", and check the cut pieces, not the clips: `mpdecimate` on each part, tiled into sheets, shows every visibly different frame in a few pictures (paths and real chat titles were still in clips read at one frame a second).

## Tools
Newest scripts for a showcase with real recordings: `~/.hermes/plans/leorna/videos-context-switching/showcase-2026-12-27/scripts/` (3:35 made in about an hour from finished clips): `words.sh`, then `cut.sh`; `ONLY=5,6 cut.sh` rebuilds only those parts; a part with `"on": false` in `video.json` is a marked place for a later clip. Convert every part to yuv420p, tv, bt709 before joining, or black turns green. For a zoom, interpolate the visible width (1/zoom) and keep the view inside the picture; inside one app page pan the crop, since a crossfade of two crops doubles the text. Notes `desktop-video-toolchain` (WSL desktop: voice `af_heart` 1.05, static ffmpeg, page-to-video) and `demo-video-toolchain-mac` in the memory folders; scripts in `~/.hermes/plans/leorna/videos-s12/scripts/` and `videos-context-switching/scripts/`. Shorts: memory note `leorna-shorts-structure`.

## Check before showing it
Watch it once whole; an agent can't hear it, so say that he should listen once before showing it. Say too what was cut, covered or played by one account. Claims at the end use the same proven words as the overview ("You decide what uploads", not "the company stays in control"). Every frame free of private things, every feature sentence true today or marked "coming next", voice and picture on the same thing, sound to the end.
