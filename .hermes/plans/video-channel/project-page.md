# FallForge 3D project page (local draft, Mini)

Planner, 2026-12-21 19:27. Project `/home/justin/video-channel`. Nothing is installed, deployed, signed in to or posted by this job.

## Questions for Justin
None that block the draft. The open points at the end matter only before Vercel or Google branding.

## Playback
One small page about FallForge 3D that Justin can open on this PC. It says what the project is, shows four real frames of the unfinished igloo video, and
keeps apart what works today, what is being built and what is planned. Plain HTML and CSS, ready to put on Vercel later.

## What I checked
- `out/preview.mp4` of the igloo: 1080x1920, 30 fps, 75.5 s, video and sound. There is no `final.mp4`, `cover.jpg` or `post.md`.
- No uploader code exists yet. At build time look again: if it does, its label may change to "Being built", never to "Works today" before a real upload.
- **No account links on the page.** At 19:23 the public page `youtube.com/@fallforge3d` gave 404 and `tiktok.com/@fallforge3d` returned TikTok's status
  code 10221 with no profile data. Neither shows a channel that is ours.
- The real profile picture (`brand/profile.png`) has a flat orange background (`FF6B35`). The plum and blue dusk comes from the igloo video.
  The page joins them: the see-through tower (`brand/profile-clear.png`) in front of an orange sun on a dusk sky.

## The page, all words
Browser title: `FallForge 3D: we build it, it falls, we fix it`
Description (meta): `A project that makes short 3D animations. The first one, about an igloo, is still being made.`

**Header.** FallForge 3D

**Headline (h1).** We build it. It falls. We fix it. It falls again.

**Intro.** FallForge 3D is a project that makes short 3D animations. The idea for each one: build something simple, let it fail, fix it, and name the real
thing at the end.
It is made for the owner's own channel. It is not a service, and there is nothing to sign up for.
Tower picture, alt: `A tower of five blocks leaning to the right, with the top block falling off.`

**h2. The first video: an igloo** (label: Being built)
A rough version exists, about 75 seconds long and upright for phones. It is not finished and has not been posted. These four frames are from that
rough version.

| Frame | Second | Caption | Alt |
|---|---|---|---|
| 1 | 3 | A snow block leans in to start a roof, and falls over. | A person in an orange parka crouching beside a tilted block of snow. |
| 2 | 24 | A taller dome, shaped like a hanging chain turned upside down. | A tall snow dome with a chain-shaped line along its edge. |
| 3 | 42 | A raised snow bed, up where the warm air collects. | A dome cut open, with a person sitting on a high snow bed. |
| 4 | 68 | The igloo at the end, with a small hole near the top. | A finished igloo at dusk, glowing between its blocks. |

The design reasons come from published sources, listed with the script. The order of the failures is our own thought experiment. Inuit builders worked out
the real design.

**h2. How it is made** (label: Works today)
- **Script.** Written beat by beat, with a list of sources.
- **Voice.** A computer voice reads the script. It is not a person.
- **3D scene.** Built and animated with code in Blender.
- **Music and sound effects.** Made by the project's own code, with no samples or loops from anyone.

These parts are made on one computer. AI agents help with the script, the 3D scenes and the sound.

**h2. What is not there yet**
- **The finished igloo video** (label: Being built). Only the rough version exists today.
- **A YouTube upload tool** (label: Planned). It is meant to upload a finished video to the owner's own channel, and only after the owner says yes to
  that video. It cannot upload anything today.

There is no TikTok connection, and nothing is posted automatically.

**Footer.** Snow and wood textures: Rob Tuytel, Poly Haven (CC0). Headline font: Archivo Black (SIL Open Font License 1.1). [Font licence]
(local link to `fonts/OFL-ArchivoBlack.txt`). State of the project on 21 December 2026.

## Claim list
Paths start at `/home/justin/video-channel/`. "Igloo" means `videos/001-igloo/`.

| # | Sentence or group | Proof | State |
|---|---|---|---|
| 1 | Name; headline | `docs/BROWSER-SETUP.md` section 1: name and bio | works today (chosen name and line) |
| 2 | Makes short 3D animations; the idea for each one | `CLAUDE.md` line 3 | works today for one rough video; worded as the idea |
| 3 | The owner's own channel; not a service, no sign-up | `CLAUDE.md` Goal and Uploading; no sign-up code in the project | works today |
| 4 | Rough version, about 75 seconds, upright | Igloo `out/preview.mp4` (75.5 s, 1080x1920) | being built |
| 5 | Not finished, not posted | Igloo `out/` has no `final.mp4`; `CLAUDE.md` Hard rules: never post without his OK | being built |
| 6 | Four frames, captions, alts | the preview at 3, 24, 42, 68 s; Igloo `script.md` beats hook, taller, bed, vent, reveal | being built |
| 7 | Sources; thought experiment; Inuit builders | Igloo `script.md` "Sources" and "Thought experiment", last source row | works today |
| 8 | Script beat by beat | Igloo `script.md` "Narration" | works today |
| 9 | Computer voice | Igloo `licences.md` "Voice"; `audio/src/make_voice.py` | works today |
| 10 | Built and animated with code in Blender | Igloo `anim/scene.py`, `PARTS.md`; `CLAUDE.md` "This machine" | works today |
| 11 | Own music and effects, no samples | Igloo `audio/kit/README.md` first lines; `licences.md` "Music, effects and wind" | works today |
| 12 | Made on one computer | `CLAUDE.md` "This machine"; Igloo `BRIEF.md` Rules | works today |
| 13 | AI agents help | Igloo `BRIEF.md` "contract between agents"; `PARTS.md` table | works today |
| 14 | Upload tool: planned, own yes per video, cannot upload today | `CLAUDE.md` "Uploading"; no uploader code in the project | planned |
| 15 | No TikTok connection, nothing automatic | `CLAUDE.md` "Uploading": not our own app, no unattended posting yet | works today (a fact about now) |
| 16 | Texture and font credits | Igloo `licences.md` "Picture"; `anim/assets/OFL-ArchivoBlack.txt` | works today |

## Design
- **Colours:** plum `#3A1F4A` at the top running to night blue `#141D42`; cream `#FFF4E0` for text; orange `#FF6B35` for the sun and focus ring;
  soft glow `#FFB27A` for labels; lilac `#D9CBE0` for captions. Lowest text contrast I calculated on these backgrounds: 8.1 to 1.
- **Type:** Archivo Black for the name and headings (it is also the video's caption font), the device's own sans-serif for reading text, 18 px, lines under 70 characters.
- **Layout:** left aligned. Computer: headline left, tower and sun right; four frames in a row; the rest in one reading column. Phone: one column, tower
  under the intro, frames two by two.
- **The one bold idea:** the state is shown the way the channel tells stories. "Works today" items are blocks stacked straight. "Being built" leans by
  about 1.5 degrees. "Planned" is only a dashed outline. Every block also has its label in words. No tilt on phones.
- No animation, scripts, cards with grey shadows, all-caps labels or logos of other companies.

## Acceptance criteria (all proposed)
Tests: `site/tests/page.test.mjs`, run with `node --test "tests/*.test.mjs"` from `site/`.

- AC1 (proposed): Every visible sentence, label, caption, alt text, the title and the description is in the claim list, and every proof file exists. Test: `AC1 every sentence on the page has a proof`
- AC2 (proposed): The igloo video is labelled "Being built" and the upload tool "Planned"; the page says that the frames are from a rough version, that it has not been posted, and that nothing is posted automatically. Test: `AC2 unfinished things are labelled`
- AC3 (proposed): No file in `public/`, picture metadata included, holds an email address, account id, key, path of this PC or the owner's name, and no text claims approval, partnership, Direct Post, users, a privacy policy or terms. Test: `AC3 no private data and no forbidden claims`
- AC4 (proposed): Loading the page asks only its own address for files, every link and file answers 200, and there is no script, form, cookie or tracker. Test: `AC4 the page needs nothing from outside`
- AC5 (proposed): At 360, 390, 768 and 1440 px wide nothing scrolls sideways, all pictures load and reading text is at least 16 px; a screenshot of each is saved. Test: `AC5 the page fits phones and computers`
- AC6 (proposed): One h1, headings in order, language set, alt text on every picture, text contrast at least 4.5 to 1, a visible focus ring on the link, and no lost text at 200% text size. Test: `AC6 the page is readable and accessible`
- AC7 (proposed): Every picture comes from `brand/` or the igloo's own preview, none from `references/`; each is at most 130 KB and all of `public/` at most 700 KB. Test: `AC7 pictures are ours and small`
- AC8 (proposed): `public/` works as plain files with no build step, git tracks only the planned files, and the repo has no remote. Test: `AC8 the folder is ready to deploy but not connected`

## Files, all new, all in `/home/justin/video-channel/site/`
`public/index.html`, `public/style.css`, `public/favicon.png`, `public/img/tower.webp`, `public/img/igloo-1.webp` to `igloo-4.webp`,
`public/fonts/ArchivoBlack-Regular.ttf`, `public/fonts/OFL-ArchivoBlack.txt`, `tests/page.test.mjs`, `tests/claims.json` (each text, proof path, state),
`tests/images.json` (each picture, source, second, SHA-256 of the preview), `.vercelignore` (`tests`), `.gitignore` (`shots`). Only `public/` is the website.

## Tasks
1. Run `git init -b main` inside `site/`, never in the project root. Put `CLAUDE.md` in `.git/info/exclude`. First commit: the two ignore files. This is the
   base on which every test must fail. Use the normal git identity, no AI co-author line, no remote.
2. Write `claims.json` and the tests, and see them fail. Chrome is `~/.cache/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell`
   with `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` and `--disable-gpu`. Drive it over its debugging port with Node 22's own
   `WebSocket` and set the width with `Emulation.setDeviceMetricsOverride`. Serve `public/` on 127.0.0.1. I did not start this Chrome.
3. Make the pictures with `~/.local/bin/ffmpeg`, on the processor, reading only:
   `ffmpeg -ss 3 -i ../videos/001-igloo/out/preview.mp4 -frames:v 1 -vf scale=540:-1 -c:v libwebp -quality 78 -map_metadata -1 public/img/igloo-1.webp`,
   and the same for 24, 42 and 68. The tower from `brand/profile-clear.png` at 720 px, keeping it see-through; the favicon from `brand/profile.png` at 64 px.
   The igloo agents may replace the preview, so look at all four frames against their captions and record the preview's SHA-256
   (`40910f69…` when I looked). If a frame no longer fits, move the second, not the words.
4. Write the page and the styles with the words above. Make the tests pass, then look at all four screenshots and fix what looks wrong.
5. Break it on purpose, one at a time, and see the right test fail: an extra sentence, a removed "Planned" label, an outside font link, a 900 px wide box.
6. Commit. Show Justin the files and the screenshots, and the local preview: `python3 -m http.server 8080 --bind 127.0.0.1 --directory /home/justin/video-channel/site/public`,
   then `http://localhost:8080` in his browser.

Docs and records: none now. The uploader job plans git for the project root: tell its builder to ignore `site/`, which has its own repo.

## Open points before Vercel
- Justin's own yes, his login and the choice of account. The Vercel command line tool is not needed for the draft.
- Settings: no framework, no build command, output directory `public`. I could not confirm on Vercel's page that `public` is picked by itself, so set it by hand.
- Git commits hold his name and email. They are not part of `public/`. Upload the files without git, or accept that the host sees them.
- The page has a date and states. Update both when the igloo is finished or the uploader works.

## Open points for Google branding
Read on Google's help pages on 2026-12-21:
- **The page as written does not meet Google's homepage rules.** They ask for a privacy policy link on the homepage that matches the one on the consent screen
  ([requirements](https://support.google.com/cloud/answer/13464321)). Justin has to decide on a policy with true content; it is deliberately not invented here.
- They also ask for a verified domain that he owns, and warn against platforms where he cannot prove he owns the subdomain
  ([homepage](https://support.google.com/cloud/answer/13807376)). Whether a free `vercel.app` address passes is not confirmed. An own domain costs money.
- The homepage must describe the app's functionality. Today the uploader is only planned, so that part needs new text once it works.
- Verification is not required while the app is in Testing ([branding](https://support.google.com/cloud/answer/15549049)). So this page does not hold up the
  uploader's build. The 7-day login limit in Testing stays (`docs/BROWSER-SETUP.md`).
- This page is no step towards TikTok's Direct Post, and says nothing about it.
