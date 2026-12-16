# Sprint 12 team update videos: four short walkthroughs

Planner: Fable 5.2 high, 2026-12-15. Plan only: nothing was filmed, installed, deployed or changed (one toolchain probe on a blank test page, see "What the planner checked").
Not a code story: no repo branch, no PR, no ClickUp write. Folder: `~/.hermes/plans/leorna/videos-s12/`.

**Justin's words (2026-12-15), in order:**
1. "create videos on all the things that we changed, like 3 to 4 videos on updates. Each video can talk about multiple updates or changes we did, just explaining what we did."
2. Choices (`justin.json`): all of Sprint 12; team update walkthrough, landscape 1920×1080, a calm voice on the real screens; filmed on the Sprint 12 server (redeployed to the newest main first) and through the second browser for the installer, using the Default test install where useful.
3. "nah i rather make them shorter i do not need a youtube video so yeah try to cut them as much as possible to show the important parts" → each video about 30 to 45 seconds (never over 60), one sentence per change, only the key moment of each screen, a 2.5 s title, a short end card.
4. "no need to show the script. Just keep building." → every question below has a ⭐ default and **the build uses the ⭐ defaults without asking him**. He watches the drafts at the end.

## Questions (all answered by their ⭐ default; listed so Justin can overrule one later)

**Q1. Which server do the admin screens come from?**
- A ⭐ The Sprint 12 server, redeployed to the newest main (his choice)
- B The Default test install, no redeploy

With A the setup agent's second browser does the four installer clicks under Justin's 2026-12-15 permission (agents may click in the installer and sign in, never delete). If anything on that path is not exactly as expected (stop list in task S3), the setup agent presses nothing and **switches to B by itself**: the Default test install already runs main `9ba99f3`, which holds every admin change of Sprint 12. Either way the videos are the same.

**Q2. Installer screens that cannot be made to happen safely on a real install** (a step that fails, an install cut off halfway).
- A ⭐ Stills of the accepted evidence pictures (real pages)
- B Build a played-cloud rig to film them moving (about half a day more)

The interrupted-install pictures are from the real run of 2026-12-15. The failed-step pictures are the installer's real page with the cloud played by the tests.

**Q3. The "Leorna is installed" page (six resources, Delete box).**
- A ⭐ Film it live: one Install press on the Default project, which already has Leorna
- B Stills only

That press only opens the installed page (seen on 2026-12-15 11:15Z: key reused, "already installed", nothing created). Delete is never pressed. If the guard in task V1-3 trips, the video agent uses B by itself.

**Q4. The CI fix (Scaleway provider pinned) has nothing to show.**
- A ⭐ One 5-second line on a text card, last in video 4
- B Leave it out

**Q5. Music?**
- A ⭐ None: voice only
- B A soft bed under the voice

**Q6. Where do the finished files go?**
- A ⭐ `C:\Users\Admin\Videos\Leorna-Sprint12\` (double-click to watch)
- B Another folder Justin names

**Q7. Teammates' Sprint 12 changes** (Zayd's packs and library, Christian's visibility pages, Yan's Sync preview and chat sharing).
- A ⭐ Not in these videos: only Justin's 26 cards
- B Add a fifth video for them

## Every Sprint 12 change, and where it goes

26 cards in 7 merged PRs (control plane #168, #187, #188, #190, #192, #196, #197; GitHub main is `6c18d71` on 2026-12-15 22:14Z). No Sprint 12 change of Justin's is in `leorna-client`. PRs #169 to #186, #189, #191, #193 to #195 and client #44 to #52 are teammates' (Q7).

| Card | What changed, in one line | Video |
|---|---|---|
| 1k5ntztyumy | Installer project picker: names only, nothing preselected, "Leorna installed" marks | 1, beat 1 |
| 1k5ntztyumg | Installer progress page says the install stopped, which step failed, and offers Try again | 1, beat 2 |
| 1k5ntztyumj | Installer run again after a cut-off install: says what it found and finishes it | 1, beat 3 |
| 1k5ntztyumn | "Leorna is installed" page: status in words, all six resources | 1, beat 4 |
| 1k5ntztyx6q | Delete instance also removes the project's Scaleway access keys | 1, beat 4 |
| 1k5ntztyukn | An installed server asks you to sign in, says it is a demo, sign-out signs out | 2, beat 1 |
| 1k5ntztyukc | Wrong input on Workspace, Teams, Projects, Change history: sentence beside the field, typed text kept | 2, beat 2 |
| 1k5ntztyn15 | Duplicate team name (Yan's bug): same fix | 2, beat 2 |
| 1k5ntztyuny | Workspace renamed by someone else meanwhile: your save waits for a confirm | 2, beat 3 |
| 1k5ntztyukj | Admin home and Workspace link to Company sign-in | 2, beat 4 (the click) |
| 1k5ntztyun2 | Company sign-in: each wrong field gets its own sentence | 2, beat 4 |
| 1k5ntztyuna | Admin home and Teams in plain words, no raw ids | 3, beat 1 |
| 1k5ntztyunh | Admin home groups its pages under five headings | 3, beat 1 |
| 1k5ntztyn18 | Unfinished setup: Continue setup is the first box, a real button | 3, beat 2 |
| 1k5ntztyn19 | Setup: the two database paths side by side | 3, beat 2 |
| 1k5ntztyunw | Setup tells the Leorna base pack from the role starter packs | 3, beat 3 |
| 1k5ntztyn1a | Change history in plain words, filter by person or object | 4, beat 1 |
| 1k5ntztyukp | Workspace renames are recorded in Change history | 4, beat 1 |
| 1k5ntztyukt | Updates names the missing token and who sets it | 4, beat 2 |
| 1k5ntztyun5 | Client versions lists the releases, one Approve button each | 4, beat 2 |
| 1k5ntztyukv | Cloud providers shows Scaleway as connected after an install | 4, beat 3 |
| 1k5ntztzwnx | CI green again: Scaleway OpenTofu provider pinned to 2.94.1 | 4, beat 4 (Q4) |

**Left out, and why** (4 cards; nothing else is dropped):

| Card | What changed | Why it is out |
|---|---|---|
| 1k5ntztyumu | "Coming soon" labels no longer cover the provider names | Cosmetic: a label moved 40 px |
| 1k5ntztyunx | A second installer window is told an install already started | Rare case; one more sentence in the same red box |
| 1k5ntztyumc | README links a new "Install Leorna" page | A document, not a screen; say it in the team message |
| 1k5ntztyukh | A new install's first admin home says "Setup complete", not "2 of 3" | Only seen once, on a brand-new server; correctness fix |

**Folded into a beat without its own words:** the reason sentence and "Check again" of the cut-off install and the hidden "Restore pages?" bubble (1k5ntztyumj); the kept domain text (1k5ntztyumn); `launch.bat audit` cleanup (1k5ntztyx6q); the "Test company sign-in" button and saved company sign-in offered first (1k5ntztyun2, 1k5ntztyukn: both need saved company sign-in, which no test server has); the Teams page ids (1k5ntztyuna).

## The four videos

Order tells one story: install it, sign in, set it up, run it. Every video: 2.5 s title card (no voice) → beats → end card. Estimated lengths use 2.7 words a second plus 1 s a beat; the real length comes from the voice files.

| # | File | Title on the card | Beats | About |
|---|---|---|---|---|
| 1 | `sprint12-1-installer.mp4` | The installer | 4 | 33 s |
| 2 | `sprint12-2-sign-in-and-errors.mp4` | Signing in and clear errors | 4 | 34 s |
| 3 | `sprint12-3-admin-home-and-setup.mp4` | Admin home and setup | 3 | 26 s |
| 4 | `sprint12-4-day-to-day.mp4` | Running it day to day | 4 | 32 s |

Total about 2 min 5 s.

### Script (the one source: the setup agent saves this block unchanged as `beats.json`)

`say` is the voice line. `cap` is the pill caption shown while it is spoken. `src` is `live-installer`, `live-admin`, `still` or `card`.

```json
{
 "voice": {"engine": "kokoro", "voice": "af_heart", "speed": 1.05},
 "videos": [
  {"n": 1, "file": "sprint12-1-installer.mp4", "kicker": "Sprint 12 update · 1 of 4", "title": "The installer", "beats": [
   {"id": "1.1", "changes": ["1k5ntztyumy"], "src": "live-installer", "cap": "Pick the right project at a glance",
    "say": "The project picker now shows names, selects nothing for you, and marks projects that already have Leorna."},
   {"id": "1.2", "changes": ["1k5ntztyumg"], "src": "still", "cap": "A failed install says so, with Try again",
    "say": "If a step fails, the page says the install stopped, names the step, and offers Try again."},
   {"id": "1.3", "changes": ["1k5ntztyumj"], "src": "still", "cap": "A cut-off install gets finished",
    "say": "Run the installer again after an interrupted install, and it finishes the half-done one."},
   {"id": "1.4", "changes": ["1k5ntztyumn", "1k5ntztyx6q"], "src": "live-installer", "cap": "Six resources, and Delete cleans up its keys",
    "say": "The installed page lists all six resources in plain words, and Delete instance now removes the project's access keys too."}
  ]},
  {"n": 2, "file": "sprint12-2-sign-in-and-errors.mp4", "kicker": "Sprint 12 update · 2 of 4", "title": "Signing in and clear errors", "beats": [
   {"id": "2.1", "changes": ["1k5ntztyukn"], "src": "live-admin", "cap": "A real sign-in page, a real sign-out",
    "say": "An installed server now asks you to sign in, says it is a demo, and Sign out really signs you out."},
   {"id": "2.2", "changes": ["1k5ntztyukc", "1k5ntztyn15"], "src": "live-admin", "cap": "Errors stay on the page",
    "say": "A wrong entry on Teams, Projects or Workspace stays on the page, with a clear sentence and what you typed."},
   {"id": "2.3", "changes": ["1k5ntztyuny"], "src": "live-admin", "cap": "No silent overwrite of a rename",
    "say": "If someone renamed the workspace before you, your save waits and asks you to confirm."},
   {"id": "2.4", "changes": ["1k5ntztyukj", "1k5ntztyun2"], "src": "live-admin", "cap": "Company sign-in: one sentence per field",
    "say": "Company sign-in is linked from the home, and explains each wrong field in its own sentence."}
  ]},
  {"n": 3, "file": "sprint12-3-admin-home-and-setup.mp4", "kicker": "Sprint 12 update · 3 of 4", "title": "Admin home and setup", "beats": [
   {"id": "3.1", "changes": ["1k5ntztyuna", "1k5ntztyunh"], "src": "live-admin", "cap": "Plain words, pages in five groups",
    "say": "The admin home now speaks plain words and groups every page under five headings."},
   {"id": "3.2", "changes": ["1k5ntztyn18", "1k5ntztyn19"], "src": "still", "cap": "Continue setup comes first",
    "say": "On a new server, Continue setup comes first as a real button, and the two database paths sit side by side."},
   {"id": "3.3", "changes": ["1k5ntztyunw"], "src": "live-admin", "cap": "Base pack and role starter packs",
    "say": "Setup tells the Leorna base pack apart from the role starter packs."}
  ]},
  {"n": 4, "file": "sprint12-4-day-to-day.mp4", "kicker": "Sprint 12 update · 4 of 4", "title": "Running it day to day", "beats": [
   {"id": "4.1", "changes": ["1k5ntztyn1a", "1k5ntztyukp"], "src": "live-admin", "cap": "Change history you can read",
    "say": "Change history reads as plain sentences, filters by person or object, and now records workspace renames."},
   {"id": "4.2", "changes": ["1k5ntztyukt", "1k5ntztyun5"], "src": "live-admin+still", "cap": "Which token is missing, and one-click approve",
    "say": "Updates and Client versions say which token is missing and who sets it. With a token, you approve a release in one click."},
   {"id": "4.3", "changes": ["1k5ntztyukv"], "src": "live-admin", "cap": "Scaleway shows as connected",
    "say": "Cloud providers shows Scaleway as connected once the installer has set it up."},
   {"id": "4.4", "changes": ["1k5ntztzwnx"], "src": "card", "cap": "CI is green again",
    "say": "And behind the scenes, the Scaleway provider is pinned, so C I is green again."}
  ]}
 ]
}
```

### Shot list

"Must show" is what the checker looks for in the frame at the beat's key moment. Page addresses are paths on the admin server; the server's own address never appears (page-only recording, no address bar). Evidence paths are under `~/.hermes/plans/leorna/evidence/`.

**Video 1: the installer** (second browser on the installer's own 127.0.0.1 pages; see "How it is filmed")

| Beat | Screen and action | Must show | Data, masking |
|---|---|---|---|
| 1.1 | Page "Where should Leorna live?". The take starts with the page loaded and the Project box on "Choose a project…", Install dimmed. The pointer goes to the box; the list opens (set the box's `size` to its entry count, as the 2026-12-15 pictures did: a native dropdown cannot be filmed); pick "Default"; the box closes (`size` 1) and the "already installed" line appears. | "Choose a project…", entries by name only, at least one "· Leorna installed", then "Leorna is already installed in this project." | Project names are fine to show. The "Project ID:" line and every id are masked before paint. |
| 1.2 | Still, two crops of `1k5ntztyumg/auditor/shots/ac1-stopped.png` with one crossfade: the top (heading, red line, tiles), then the "What to do next" card with **Try again**. | "Installation stopped", "Managed PostgreSQL failed: Could not provision the database.", "Try again" | Made-up names only (`registry.example`). Nothing to mask. |
| 1.3 | Stills from the real run: `1k5ntztyumj/live/ac6-run2-06-project-check-line.png` ("Found a Leorna install in this project that did not finish … Finishing it now."), crossfade to `1k5ntztyumj/live/ac6-run2-09-tiles-complete.png` ("All steps complete"). | "Finishing it now.", then "All steps complete" | Already masked; the video agent looks at both again before use. |
| 1.4 | Same take as 1.1, after it: press **Install Leorna** once (Default). The installed page opens. Hold on the six resource tiles and the custom-domain status line, then one eased scroll to the Delete box. The pointer never goes onto the Delete field or button. | Six tiles incl. "Managed MongoDB" and "ClickHouse", a status in words ("No custom domain yet"), the Delete box sentence naming "the Leorna access keys of this project" | The page shows the server's address as a full link and in text: masked before paint (full-URL pattern, see masking). Fallback (Q3 B): stills `1k5ntztyumn/auditor/shots/ac3-status-in-words.png` and `1k5ntztyx6q/auditor/ac1-delete-box.png`. |

**Video 2: signing in and clear errors** (admin server)

| Beat | Screen and action | Must show | Data, masking |
|---|---|---|---|
| 2.1 | A browser with no session opens the server: the sign-in page. Click "Sign in as Dev Admin (demo)" → admin home. Eased scroll to "Your account", click "Sign out securely" → sign-in page with the signed-out line. | "Sign in to Leorna", "Demo install.", then "You are signed out." | Home shows the client address and the email: masked. |
| 2.2 | `/admin/teams`, signed in, scrolled to "Create a team". Type `Platform Engineering` (exists from the demo data), press Create team. | `A team named "Platform Engineering" already exists. Choose another name.` and the name still in the field | Team names are made up. No member rows in frame (members show emails). |
| 2.3 | `/admin/workspace` is open in the filmed browser. Off camera, a second signed-in browser renames the workspace to `Leorna Demo`. On camera: type `Acme Engineering`, press Save name. The page comes back with the warning. | The current name `Leorna Demo`, the "not saved" sentence, the "Save name anyway" button | The page shows the workspace handle and id: masked; frame the Rename section. Runs under the live lock. Afterwards, off camera: keep the current name, then rename back to the name recorded in S4 and check it. |
| 2.4 | Admin home, "Pages" box: click **Company sign-in** → `/admin/sso`. Put `not-a-url` in the Issuer field, leave the client fields empty, press Save. | The click on the "Company sign-in" link, then at least two different sentences, each under its own field | Nothing is saved by a refused form: read the page before and after (no "Test company sign-in" link, no "Remove company sign-in" heading, both times). If the deployed build (Christian's PR #193 changed this page too) does not show per-field sentences, use the still `1k5ntztyun2/verifier/live/l1-fields.png` and say so in the report. |

**Video 3: admin home and setup**

| Beat | Screen and action | Must show | Data, masking |
|---|---|---|---|
| 3.1 | `/admin`, signed in, top of the page; one eased scroll down to the "Pages" box; the pointer glides along the five headings. | "Admin console", the greeting sentence, "Pages" with "Teams and projects", "What engineers receive", "Usage and costs", "Sign-in and security", "Server and updates" | Client address masked. |
| 3.2 | Stills (a finished server cannot show this): the top of `1k5ntztyn18/verifier/ac2-home-whole-unfinished.png` (the "Finish setting up your workspace" box first, with the Continue setup button), crossfade to the two boxes in `1k5ntztyn19/auditor/ac3-side-by-side-1280.png`. | "Finish setting up your workspace", "Continue setup", then "Create a new database" beside the connect-an-existing path | Local copies with made-up data; the video agent looks at both crops for ids before use. |
| 3.3 | `/admin/setup`, scrolled so step 3 and the quick start section are in frame; the pointer rests on the base pack line, then the role starter pack line. | "Leorna base pack" and a role starter pack line (e.g. "Backend starter pack (version 1)") | If the admin server is the Default install (Q1 B) and it has no assigned starter pack, show the quick-start heading that names role starter packs. |

**Video 4: running it day to day**

| Beat | Screen and action | Must show | Data, masking |
|---|---|---|---|
| 4.1 | `/admin/audit`, rows on screen. Choose "Team Platform Engineering" in the "What changed" list (keyboard pick; the list result is what shows), then open one row's Details. | Column heads "Person" and "What happened", a workspace rename row or a team row as a sentence, an open Details fold | Emails under names are masked; ids inside Details are masked. |
| 4.2 | `/admin/updates`: the missing-token message (about 4.5 s), crossfade to the still crop of the "Client releases" box from `1k5ntztyun5/verifier/local/ac2-approved-with-one-click.png` (top box only, down to its last row). | `LEORNA_UPDATE_FEED_TOKEN` and "no access token", then "Approve v…" buttons and one "Approved" | Do not press "Check now". Crop the still above the "Approved versions" box (it has a colour block). |
| 4.3 | `/admin/cloud`: the Scaleway tile; the pointer rests on "Connected". | "Connected" on Scaleway, its region, no Connect link | The page shows no key or project id by design; masking stays on. |
| 4.4 | Text card in the caption style: "CI is green again" and under it "Scaleway provider pinned to 2.94.1 · PR #197". | Both lines | None. |

## Data and setup on the servers

- **Admin server** (Q1 A: Sprint 12 server after the redeploy; Q1 B: Default test install). Its address is read only from its mode-600 file into a variable, never printed or written elsewhere: `~/.hermes/plans/leorna/live/sprint12-server-address.txt`, or for B a new mode-600 `~/.hermes/plans/leorna/live/default-test-server-address.txt` that the setup agent writes from the installer's own log line (through a variable; the log line is never echoed).
- **Sign-in:** the demo button only ("Sign in as Dev Admin (demo)"). Each agent signs out when done. No company sign-in settings are ever saved.
- **Demo data, made through the admin pages by the setup agent** (names are made up; no real person is added to anything):
  - team `Platform Engineering`, team `Desktop Client`, project `Pilot Demos` in team Platform Engineering (skip any that exist);
  - one workspace rename to `Leorna Demo` and back to the original name, so Change history has rename rows whatever order the videos are filmed in;
  - no team members (the member picker lists real people from the directory).
- **Recorded in `setup.json`** (names and yes/no only): which server (A or B), the workspace's original name, which demo items were created, the deployed commit or "local build of `<sha7>`", whether the starter-pack line exists on `/admin/setup`.
- **Kept until Justin has accepted the drafts** (retakes need it): the demo data, the Default test install, the tool folder. Agents delete nothing in the cloud and never press Delete instance. Afterwards Justin deletes the Default test install; the Sprint 12 server goes at sprint end (his delete, AC10 of 1k5ntztyx6q).
- **Live lock:** `flock ~/.hermes/plans/leorna/live/sprint12-live.lock` around every installer start and around beat 2.3 (the rename).

## How it is filmed and built

**What the planner checked on this desktop (2026-12-15):**
- Playwright video works on Ubuntu: `playwright-core` 1.66.0 with the installed `~/.cache/ms-playwright/chromium-1259` (`chromium.launch({channel: 'chromium', headless: true})`), `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`, `env -u DISPLAY -u WAYLAND_DISPLAY`, a short `TMPDIR`. A 4 s blank-page take came out as VP9 webm, 1920×1080, 25 fps. Without the library path Chrome dies with `libnspr4.so` missing; with no `channel` Playwright wants a headless shell 1259 that is not installed.
- Playwright's own ffmpeg (`ffmpeg-1013`) has only the `scale` filter: no xfade, overlay or audio mix. A full ffmpeg is needed.
- System Python is 3.14 with no `venv` or pip. Kokoro 0.9.4 needs Python 3.10 to 3.12 (PyPI metadata). No `uv`, no `~/.venvs`.
- The Mac's build scripts (`build3.py`, `clips3.py`, `cards2.mjs`, `card-end.png`) are not on this machine: rebuilt here from the notes.
- The installer's logo (gradient square with the hexagon mark) is in `internal/launcher/ui_installer.go` (`.logo`, lines 92 to 96 and the SVG at 120 to 122 on main): the end card is built from it.
- A NVIDIA GPU is present; Kokoro runs on CPU here (about 25 short lines; no CUDA download).

**Folders:**
- Scripts, `beats.json`, `setup.json`, check reports: `~/.hermes/plans/leorna/videos-s12/` (`scripts/`, `check/v<n>/`). Small text and a few PNG contact sheets only; this is the folder that syncs, so the scripts are not lost like the Mac's were.
- Work files (takes, frames, voice, pieces): `~/.cache/vs12/` (`tool/`, `t/` as TMPDIR, `v1/` … `v4/`, `out/`). Short path on purpose (Chrome's socket path limit).
- Windows side of the installer filming: `C:\Users\Admin\AppData\Local\Temp\vs12-v1\` (driver copy, frames), as the 2026-12-15 runs used `…\Temp\b4-live-ac6`.
- Finished files: `~/.cache/vs12/out/` and a copy in `C:\Users\Admin\Videos\Leorna-Sprint12\` (Q6).

**Pipeline, per video:** voice → record (masked while recording) → cards and captions → assemble → frame scan and checks.

1. **Voice first** (`scripts/voice.py`): one WAV per beat from `beats.json` with Kokoro `af_heart`, speed 1.05, 24 kHz mono; writes `voice/durations.json`. Run under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`. The durations set every piece's length, so takes are choreographed to the line.
2. **Piece length** = 0.4 s lead-in + the voice line + 0.6 s tail. The voice starts 0.4 s into its piece. The caption shows from the voice start to 0.3 s after its end.
3. **Record admin beats** (`scripts/rec-admin.mjs`, Ubuntu): one browser context per take, viewport 1920×1080, `recordVideo` at 1920×1080, `bypassCSP: true`, and an init script that (a) sets `html{zoom:1.5}` so the page lays out 1280 wide and reads well, (b) starts the text mask, (c) draws a pointer ring and a click ripple (divide `getBoundingClientRect` values by the zoom when placing them). Load the page and get ready first; the used part of a take starts at least 1 s after the context opened (no loading or white frames). Mouse moves in 25 steps; typing at about 70 ms a key; scrolls eased over 0.8 s; one continuous camera per beat. Each take writes `take.json` with the start mark and the key moment in milliseconds.
4. **Record installer beats** (`scripts/rec-installer.mjs`, Windows Node, adapted from `~/.cache/b4-live-ac6/ac6.mjs`; never edit that file): a separate headless Chrome with its own empty profile on the installer's 127.0.0.1 pages, never the installer's own window or profile. Same viewport, zoom, mask and pointer. Frames by CDP `Page.startScreencast` (JPEG quality 90, max 1920×1080) with their timestamps; `scripts/frames2mp4.py` turns them into a 25 fps piece at real time (latest frame at each tick, no gap shortening inside a beat). Route guard: only GETs of 127.0.0.1, one `POST /install/start`, and for beat 1.4 one `POST /install/select`; `/install/delete`, `/install/retry`, `/install/domain/*` and every other request are aborted and logged.
5. **Masking** (both recorders, before anything is painted): the `MutationObserver` mask of `ac6.mjs` (emails, full `https://` addresses other than loopback, cloud host names, UUIDs, `tenant-` handles, access keys, tokens, registry namespaces, IP addresses, plus the server's own host read from the address file), also applied to input values and link targets. Masked text reads `••••••`. Before each take's key moment and at its end, `maskPage` runs with `mask:false`: if it finds anything readable, the take is thrown away. Date, month and number inputs are left alone (webapp-testing).
6. **Stills** (`scripts/still.py`): crop a 1280×720 region of the evidence picture (smaller pictures are centred on the page's dark colour `#070b14`), scale by 1.5 with lanczos to 1920×1080, hold for the piece length at 25 fps. No zoom or pan on stills. The agent looks at every crop before use.
7. **Cards and captions** (`scripts/cards.mjs`, Playwright with `omitBackground`, PNGs at 1920×1080): the pill caption (gradient `#3ad6f0` → `#9b8cff`, dark text, bold, bottom centre, 72 px above the edge); the title card (dark background, the small gradient logo square, the kicker, the title); the end card (the gradient logo square and a gradient "Leorna."); the text card of beat 4.4. The Inter font is loaded from a local file.
8. **Assemble** (`scripts/build.py` with the full ffmpeg): pieces at 1× only, joined by 0.4 s `xfade=fade` crossfades (never `fadewhite`, never a dip to black between pieces), captions overlaid by time, voice lines placed with `adelay` and mixed, the end card held 2.5 s after the last voice line with picture and sound fading out together over the last 0.5 s. Output H.264 (`libx264`, CRF 18, `yuv420p`, 25 fps), AAC 160k, `+faststart`. Writes `timeline.json` (every piece: source, in, out, speed 1, voice start and end, caption on and off).
9. **Frame scan and checks** (`scripts/check.py`): see the acceptance criteria. The video agent runs it before handing over; the checker runs it again in its own folder.

## Acceptance criteria (all proposed; built on the ⭐ defaults)

- AC1 (proposed): Four files exist in `~/.cache/vs12/out/` and in `C:\Users\Admin\Videos\Leorna-Sprint12\` with the four file names above, each H.264 video at 1920×1080 and 25 fps with one AAC sound track, and each decodes to the end without an error. Check: `check_format`
  How: `ffprobe` on each file, a full decode to null, and the same byte size and SHA-256 on both copies.
- AC2 (proposed): Each video is between 15 and 60 seconds long. Check: `check_length`
  How: `ffprobe` duration.
  Amended 2026-12-15 (minimum was 25 s): the 25 came from the plan's guess of 2.7 words a second, which the measured voice replaced (see the AC4 note). With the real voice files (`~/.cache/vs12/smoke/voice-all/durations.json`) and `build.py`'s timing (2.5 s title, each beat its voice line plus 1.0 s, 0.4 s crossfades, end card to 2.5 s after the last line), the four videos come to 30.5 s, 28.5 s, 21.4 s and 29.8 s, about 1 min 50 s in all; videos 3 and 4 were built at exactly 21.4 s and 29.83 s. Video 3 has three lines of 14.8 s together, so 25 s could only be reached by padding, and Justin asked for them as short as possible. The minimum is now only a guard against a broken build; a missing beat is caught by AC3. The 60 s maximum is unchanged.
- AC3 (proposed): Every beat of `beats.json` is in its video, in order, and at each beat's key moment the frame shows that beat's "Must show" words from the shot list. Check: `check_beats`
  How: `timeline.json` has one piece per beat in order; the script saves the full-size frame at each key moment; the checker opens each one and reads the words.
- AC4 (proposed): Each beat has exactly one voice line, made from the `say` text of the plan's script block unchanged, and its caption is on screen from within 0.35 s of the line's start until its end. Check: `check_voice_and_captions`
  How: `beats.json` equals the plan's block; `silencedetect` finds as many spoken stretches as beats, each starting within 0.35 s of `timeline.json`; each line's trimmed length (`seconds` in `durations.json`) is between words÷4.2 and words÷2.0 seconds; the checker reads the caption on the key frames.
  Amended 2026-12-15 (lower bound was words÷3.4): the setup agent measured all 15 lines with Kokoro `af_heart` at speed 1.05 (`~/.cache/vs12/smoke/voice-all/durations.json`). They run from 2.35 to 3.80 words a second; beat 2.1 (21 short words in 5.53 s) is the fastest and failed the old bound, and 4.2 and 4.4 passed it by under 0.1 s. Justin wants the videos short, so the voice is not slowed. The bound is there to catch a cut-off or wrong line, and words÷4.2 still does: it leaves 10% room over the fastest line. The AC's own sentence, the voice, the speed and the script are unchanged.
- AC5 (proposed): The frame scan is clean: no frame has more than 12% of its pixels brighter than 215, and no frame between 0.5 s after the start and 0.5 s before the end is blank. Check: `check_frame_scan`
  How: every frame downscaled to gray; blank means under 0.1% of pixels above 40. The script lists any hit with its time.
- AC6 (proposed): Nothing private can be read anywhere: no server address or host name, tenant id or workspace handle, project id, key, token or email, in any frame or in any text file of the video's folders. Check: `check_private`
  How: the checker opens one full-size frame for every second of the video plus the key frames; every live take's `maskPage` pre-check count is 0; a leak grep with the mask's own patterns and the server hosts (read into a variable) over `~/.hermes/plans/leorna/videos-s12/` and the video's work folder finds nothing.
- AC7 (proposed): Each video opens with its title card for 2 to 3 seconds, and ends with the Leorna end card (gradient logo square and gradient "Leorna.") held at least 2 seconds after the last voice line, picture and sound fading out together. Check: `check_cards`
  How: `timeline.json` times; the checker opens the frames at 1 s and at 1 s before the end.
- AC8 (proposed): Every filmed piece runs at real speed and pieces are joined by crossfades only. Check: `check_speed_and_joins`
  How: every piece in `timeline.json` has speed 1 and its length equals its source span; the build's filter text has no `setpts`, `atempo`, `zoompan` or `fadewhite`; the frame scan shows no blank frame at a join.
- AC9 (proposed): The servers are left as found: the workspace has its original name, company sign-in is still not saved, nothing was deleted, no guard log holds a request to `/install/delete`, `/install/retry` or `/install/domain/`, no installer is left running on the installer's Chrome profile, and (Q1 A) the Sprint 12 server answers ready with the same address and the same data as before the redeploy. Check: `check_servers_left`
  How: a signed-in read of Workspace and Company sign-in; the guard logs; a process list by command line; the before and after snap files (hashes only).
- AC10 (proposed) (live): Justin watches the four drafts and says the voice, the pace and the words are right and nothing private shows. Check: Justin's answer, recorded in `justin.json`.
- AC11 (proposed): Every card marked for a video in the table "Every Sprint 12 change" is named in a beat of that video, and the four left-out cards are in none. Check: `check_coverage`
  How: the `changes` lists of `beats.json` against the plan's two tables.

## Tasks

One shared setup agent, then one agent per video (the four can run side by side), then a fresh checker per video. Agents start no other agents. Every agent: never print or write an address, id, token or email; never delete anything in the cloud; a command that dies with SIGTERM, 143, 137 or "Killed" may be an earlyoom kill (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`), so check before reading it as a result.

### Setup agent (S1 to S6)

- **S1. Tools, user-level only, nothing with sudo.** Record every version, source address and checksum in `setup.json`.
  - `uv`: the `uv-x86_64-unknown-linux-gnu.tar.gz` asset and its `.sha256` from the latest release of `github.com/astral-sh/uv` (0.13.15 on 2026-12-15); verify; binary to `~/.local/bin/uv`.
  - Kokoro: `uv venv --python 3.12 ~/.venvs/kokoro` (uv fetches its own Python 3.12), then `uv pip install --python ~/.venvs/kokoro/bin/python --torch-backend cpu "kokoro==0.9.4" soundfile` (PyPI; it brings `misaki[en]`, whose `espeakng-loader` wheel carries espeak, so no system package). The first run downloads the model `hexgrad/Kokoro-82M` from huggingface.co and spaCy's `en_core_web_sm` from github.com.
  - Full ffmpeg: a static Linux x86-64 GPL build of ffmpeg 7.1 from the BtbN `FFmpeg-Builds` releases on GitHub with that release's `checksums.sha256` (fallback: the release static build from johnvansickle.com with its md5); unpack under `~/.local/opt/ffmpeg-static/`, link `ffmpeg` and `ffprobe` into `~/.local/bin/`. Done when `ffmpeg -filters` lists xfade, overlay, adelay, amix, silencedetect and `ffmpeg -encoders` lists libx264 and aac.
  - Playwright: `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install --prefix ~/.cache/vs12/tool playwright-core@1.66.0` (matches the installed chromium-1259).
  - Inter font (OFL) from the `rsms/inter` GitHub release into `~/.cache/vs12/tool/fonts/`.
- **S2. Shared scripts** into `~/.hermes/plans/leorna/videos-s12/scripts/`: `voice.py`, `rec-admin.mjs`, `rec-installer.mjs` (with `mask.mjs` from the hunt's driver, copied), `frames2mp4.py`, `still.py`, `cards.mjs`, `build.py`, `check.py`, as described in "How it is filmed and built" and the acceptance criteria. Save the plan's script block unchanged as `beats.json`.
- **S3. Redeploy the Sprint 12 server to the newest main (Q1 A)**, by `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` route (a), the proven one:
  1. Read GitHub main's SHA with `gh api`; fetch main the `leorna` skill's way (HTTPS through gh); `git archive <sha>` into `…\Leorna-S12-20261209\src-<sha7>`.
  2. Copy `start-installer-b3-b348ebc.ps1` to `start-installer-vid-<sha7>.ps1`; change only the source folder and the `started-…json` name. Same `bin\` installer, same state, profile and key cache paths.
  3. Snap and probe before (`~/.cache/s12-dep2/snap.sh`, hashes only). Back up `logs\deployment.log`. Close the installer left on the Default install's setup page with `close-installer-chrome.ps1`. Check Docker Desktop is up.
  4. Under the live lock: start the script and a gated waiter (copy of `~/.cache/s12-dep7/watch2.sh`).
  5. Second browser (as `ac6.mjs`): Access Leorna → Scaleway tile → wait for the project entries → choose the entry whose name is exactly `Justin` (the Sprint 12 server's project: `evidence/1k5ntztyumy/live/ac7.json` and `justin-ac7.json`) and region `fr-par` → Install Leorna, once.
  6. Wait for "deployed". Snap after: `/readyz` 200, address hash and data hashes unchanged. Record one page difference between the old build and the new one, before and after.
  **Stop list: on any of these, press nothing more, leave the server as it is, switch to Q1 B and say so in the report:** the Scaleway sign-in is asked for (the second browser cannot type it); the picker does not have exactly one entry named `Justin`; fr-par is not offered; Docker Desktop is down; another installer or waiter is running that this agent did not start; the installer shows any error line. A key line that says "minted" instead of "reused" is not a stop: record it.
- **S4. Demo data** on the admin server (see "Data and setup"), through the pages, signed in with the demo button; record the workspace's original name first.
- **S5. Installer for video 1:** build the installer from the same main SHA (`scripts/dist.sh`, as `evidence/sprint12-batch4/live/b4-live-prep.json` did) into `…\Leorna-S12-20261209\bin-vid-<sha7>\`; copy `start-installer-b4-look.ps1` to `start-installer-vid-look.ps1` and change only the exe path, the log name (`logs\deployment-vid-look.log`) and the `started-…json` name. Never `LEORNA_RESUME`, never the Sprint 12 state file. Do not start it: the video 1 agent does, after S3's installer is closed.
- **S6. Proof run:** a 10-second test video from a local HTML page through the whole pipeline (voice, one recorded piece, one still, caption, title and end card, build, `check.py`), kept in `~/.cache/vs12/smoke/`. Done when `check_format`, `check_frame_scan` and `check_speed_and_joins` pass on it.
- **Hands back:** `setup.json`, which server (A or B) and why, tool versions, the smoke result, anything owed.

### One agent per video (V1 to V4)

Each: read this plan, `setup.json`, `beats.json` and the scripts; write only `scripts/shots-v<n>.mjs`, the work folder `~/.cache/vs12/v<n>/` and `check/v<n>/builder/`.

1. Make the voice files for its beats; read `durations.json`.
2. Look at each page first (reconnaissance, then action: `webapp-testing`), with the mask on; find the selectors; note the key moment of each beat.
3. Record each beat as its own take, timed to its voice line; retake until the key moment sits inside the line and the pre-mask check is 0. Prepare stills.
   - **Video 1 only:** under the live lock, start `start-installer-vid-look.ps1` with a gated waiter; beats 1.1 and 1.4 are one take. Guard for the Install press of beat 1.4: the chosen entry is exactly `Default` and carries "· Leorna installed"; exactly one `POST /install/select`; afterwards the masked log must say the deploy key was reused and the project is already installed. If the Scaleway sign-in is asked for, or the guard cannot be met, use stills for the beat concerned (the 2026-12-15 pictures `1k5ntztyumy/live/ac7-step2-picker.png` and `ac7-step3-entries.png` for 1.1; Q3 B for 1.4) and say so. When done, close the installer's Chrome with `close-installer-chrome.ps1`.
   - **Video 2 only:** beat 2.3 under the live lock, and the rename back afterwards, checked.
4. Render cards and captions, build, run `check.py`, look at the contact sheet, fix and rebuild until its own run is clean.
5. Copy the file to both output folders. Hand back: the file paths, `timeline.json`, which beats used a fallback, and anything changed on a server and put back.

### One checker per video (fresh, read-only)

Given the plan, the finished file and `timeline.json` only (not the video agent's check output). Runs `check.py` into `check/v<n>/checker/`, opens the frames AC3, AC6 and AC7 ask for, and returns a verdict with `ac_status` for AC1 to AC9 and AC11 for its video. A failed check goes back to a fresh agent for that video with the checker's lines; then a fresh checker. AC9 is checked once more for all four by the last checker to finish, or by the coordinator's own last check.

### Then

Justin watches the four drafts (AC10). The coordinator records his answer, sends any change back to that video's agent, and reminds him of what is his: deleting the Default test install, and at sprint end the Sprint 12 server.

## Risks

- **The redeploy picks a project.** A wrong pick would replace another project's deploy key before the installer refuses. Mitigation: exact-name match with a stop list, and the Default install as a no-click fallback.
- **The Scaleway sign-in remembered by the installer's profile may have run out.** Then no agent can open the picker: video 1 falls back to the 2026-12-15 pictures and the redeploy falls back to Q1 B. Nothing waits on Justin.
- **The voice may say "Leorna" or "Scaleway" oddly.** No agent can hear it; that is what AC10 is for. A respelling goes in `say` only, never in `cap`.
- **Stills are a little softer than filmed pieces** (scaled 1.5 times). They are on screen for about 4 seconds each.
- **Company sign-in page:** Christian's PR #193 changed it after our story; the beat films what the deployed build shows and falls back to our live picture.
- **Three browsers recording at once** on a busy desktop can drop frames: if a take stutters (frame times in `take.json` more than 120 ms apart during movement), retake it alone.

## Report back to the coordinator (each agent)

Role, what was made, each AC's state for its part, fallbacks used, server changes and their undo, `skill_lessons[{skill, lesson, evidence, enforce}]`, ending with the line `MAIN SESSION: check and save these skill_lessons now.`

## Status 2026-12-16 ~00:45Z (main session)
All four built and passed by a fresh checker each (AC1–AC9, AC11); all-four AC9 clean (0 installers, 0 profile Chrome, no delete/retry/domain request, workspace name original, company sign-in not saved). Files: `~/.cache/vs12/out/` and `C:\Users\Admin\Videos\Leorna-Sprint12\` (1 installer 30.5 s, 2 sign-in 28.5 s, 3 admin home 21.4 s, 4 day to day 29.8 s). Sent to Justin. Owed: AC10 (Justin watches); Justin deletes the Default test install (it holds demo teams/project and extra change-history rows).
