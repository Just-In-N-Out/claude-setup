# YouTube uploader

Planner, 2026-12-21. Project `/home/justin/video-channel`. Full pipeline. Justin has already given the go for the local build and tests, and wants it fast.
Nothing was installed, signed in to, uploaded or sent to Google's API while planning. The real credential was never opened; only its file mode was read.

## Questions for Justin (none blocks the build; it uses the recommended answers)

1. **Public straight away, or one hour later?** Recommended: **one hour later**. The video goes up hidden with a public time set, so YouTube's copyright check gets time to run and you
   can still stop it in YouTube Studio. You say yes once; it then goes public by itself at the time shown.
2. **Make a new "Personal mode" Google project before the first sign-in?** Recommended: **yes**. It is for apps only you use: no branding pages, no verification, no new sign-in every
   7 days. The project you made is "External", and Google does not allow switching it. If no: the current one works in Testing, with a new sign-in every week.
3. **Is "not made for kids" right for these videos?** Recommended: **yes**. Google lists animated content for everyone as an example of not made for kids, but it is your legal answer to give.

## What happens, step by step

From finished video to public. **YES** marks each point where Justin decides.

1. The video folder holds `out/final.mp4` and `out/post.md` (title, caption, hashtags). Nothing is sent anywhere.
2. **YES 1, once:** Justin runs `login` in the Ubuntu window, opens the printed link in the Chrome window with the right Google account, and allows it. In Testing this comes back every 7 days.
3. `preview` shows the file, length, title, description, hashtags, "made for kids: no", "AI label: no" and, in capitals, `PUBLIC` with the exact New York time. Nothing is sent.
4. **YES 2, for every video:** Justin runs `upload`. It shows the same preview and waits. Only typing `PUBLIC` starts it. Anything else, or no person at the terminal, stops it with nothing sent.
5. The video uploads as private with the public time set (one hour later). If the internet drops, running it again continues it, after a new yes.
6. The program prints the link, the channel name and the public time. It never says "it is public": it cannot see that.
7. **His chance to stop it:** in YouTube Studio he can read the copyright check, set the cover, or cancel the time. If he does nothing, YouTube makes it public at that time.
   Not confirmed: whether a copyright finding stops the timer.
8. For the first ever upload: a 10-second test clip with `--visibility private`. He checks that it is on the right channel, then deletes it in Studio.

No timer in our program, no "yes to all" and no unattended mode exist in this version.

**Out of scope:** TikTok, unattended "run", changing or deleting videos, reading channel data, setting the cover, judging video quality.

## What Justin has to do in Google Cloud before the first sign-in

**Personal mode (recommended).** Use the Google account that owns the YouTube channel. No other account will be able to sign in.
1. Make the YouTube channel first, if it does not exist yet.
2. Open the Personal mode page from Google's [setup guide](https://support.google.com/cloud/answer/15544987?hl=en), choose Desktop app, accept the terms, download the JSON.
3. In that new project, enable **YouTube Data API v3**.
4. Say the file is in Downloads. Moving it over `client_secrets.json` is a separate step that he approves.

**Or the project he has now (Testing).** Sign-in and uploads, also public ones, are possible while it is in Testing.
1. Google Auth Platform, Audience: status Testing, and **his Gmail is in the list of test users**. Nobody has checked this yet.
2. Data Access: only `https://www.googleapis.com/auth/youtube.upload`. The YouTube channel exists.
3. Expect a warning page at sign-in, and a new sign-in every 7 days.

**Publishing the External app is not needed for either.** It would need the app name, support email and developer contact, plus home page, privacy policy and terms links (required for all
external production apps). The home page must sit on a verified domain he owns and link the privacy policy.
So the FallForge 3D page is not needed for uploading. Not confirmed: whether a free `vercel.app` address counts as a domain he owns.

## Sources, read 2026-12-21

| Fact | Source |
|---|---|
| `videos.insert` accepts the scope `youtube.upload`. A missing privacy setting becomes `public`. Default limit 100 uploads a day | [videos.insert](https://developers.google.com/youtube/v3/docs/videos/insert) |
| Since 2026-11-02 uploads from unverified projects are not forced to private. Some may still become private because of the creator's account settings | [revision history](https://developers.google.com/youtube/v3/revision_history) |
| `status.publishAt` needs a private, never published video. A time in the past publishes at once. Title 100 characters, description 5,000, tags 500, no `<` or `>` | [video resource](https://developers.google.com/youtube/v3/docs/videos) |
| Changing or listing videos needs a wider permission than `youtube.upload` | [videos.update](https://developers.google.com/youtube/v3/docs/videos/update), [videos.list](https://developers.google.com/youtube/v3/docs/videos/list) |
| 308 with `Range`, parts in multiples of 256 KB, 404 for an expired session, a finished session repeats its answer | [resumable guide](https://developers.google.com/youtube/v3/guides/using_resumable_upload_protocol) |
| Desktop sign-in: `http://127.0.0.1:<port>` on a random free port, PKCE S256, `state` | [desktop apps](https://developers.google.com/identity/protocols/oauth2/native-app) |
| Testing: listed test users only, warning page, ends after 7 days. Personal mode: only the account that made it, none of these limits, no switching | [audience](https://support.google.com/cloud/answer/15549945?hl=en) |
| Which links a published External app needs | [branding](https://support.google.com/cloud/answer/15549049?hl=en) |
| Copyright checks can take some time and are not final | [upload help](https://support.google.com/youtube/answer/57407?hl=en&co=GENIE.Platform%3DDesktop) |
| AI label is for content that looks realistic, and for AI music as the main focus | [AI disclosure](https://support.google.com/youtube/answer/14328491?hl=en) |
| Made for kids: the creator is responsible for the answer | [made for kids](https://support.google.com/youtube/answer/9528076?hl=en) |
| A Short's cover should be set only after processing has finished | [thumbnails.set](https://developers.google.com/youtube/v3/docs/thumbnails/set) |

**Tried on this machine:** Windows PowerShell opened a page served on `127.0.0.1` inside Ubuntu, so the sign-in can come back from Windows. A Python audit hook blocked opening a chosen
file and any connection outside `127.0.0.1`, also through `requests`.

**Not confirmed** (the live checks settle the first three):
- That a scheduled upload works in Testing with only `youtube.upload`. It follows from the pages: `publishAt` is a field of the same request and no exception is named.
- Category 27 (Education). The number is from memory. `invalidCategoryId` would come back if it is wrong.
- Personal mode with a channel that belongs to a Brand Account.
- When the daily limits reset. The messages say "try tomorrow".

**Public at once or with a time?** Both use the same permission. At once gives no moment to catch a copyright finding, a wrong channel or wrong text. With a time gives an hour, but a time
in the past publishes at once, so the program guards the clock (see "Hold rule"). Recommended and default: with a time. `--now` gives the other one.

## Design

**Two files:** `tools/youtube.py` (the program: standard library plus `requests`) and `tests/test_youtube.py` (tests, guard, fake Google and runner). Plus a short `docs/YOUTUBE-UPLOAD.md`.
Run as `python3 /home/justin/video-channel/tools/youtube.py <command>` in the Ubuntu window.

| Command | Does | Contacts Google |
|---|---|---|
| `check` | Lists what is ready and what is missing | Never |
| `login` | Signs in and saves the login | Yes |
| `preview <video folder>` | Checks the files and shows exactly what would be sent | Never |
| `upload <video folder>` | Preview, typed yes, upload or continue | Only after the yes |
| `forget <video folder>` | After a typed yes, clears the record of a video he deleted or confirmed is not on YouTube | Never |

Options for `preview` and `upload`: `--visibility public|unlisted|private` (default public), `--hold MINUTES` (default 60, at least 30), `--now` (public at once). There is no `--yes`.
Exit codes: 0 done, 1 refused or failed with a named reason, 2 wrong usage or an unexpected error.

`main(argv, settings)`: `Settings` holds addresses, private folder, clock and sleep. The real Google addresses are constants; no option or environment variable changes them. Tests pass their own `Settings`.

**`out/post.md`.** No such file exists yet, so this plan sets the format. `## YouTube` is optional and shows the defaults. A missing part, an unknown heading or an unknown setting is refused.
```
## Title
Why Snow Keeps You Warm
## Caption
One or more lines.
## Hashtags
#igloo #engineering
## YouTube
made for kids: no
AI label: no
category: 27
```
Description = caption, empty line, hashtags. Tags = hashtags without `#`. Limits: title 1 to 100 characters, description 5,000 bytes, tags 500 characters in total, no `<` or `>`.
The preview says in one line that a scene that could pass for a real place or event needs `AI label: yes`.

**Video.** `ffprobe` (30-second limit) must find one video track, one audio track and a length. Over 180 seconds or wider than tall gives a warning. The file is hashed (SHA-256) and kept
open; its size and change time are compared before every part, and a changed file stops the upload before the last part.

**Sign-in.**
- Link with upload permission only, S256, 32 random bytes of `state`, `prompt=select_account`. The link is printed, not opened, so he picks the right Chrome window (he used a wrong account before).
- Accept only a GET on `/` with the right `Host` and `state` (`hmac.compare_digest`). Everything else gets a 400 and the wait goes on, up to 10 minutes.
- `ThreadingHTTPServer`, 5 seconds per connection, no request log: Chrome opens spare silent connections that would block a single-threaded server. Fixed answer page, `no-store`, `no-referrer`.
- Check that the granted scope includes `youtube.upload`, then save. The old login stays until the new one is complete.

**Private files** in `~/.config/video-channel/`: `youtube_token.json` (refresh token, scope, client id, time; the access token stays in memory), `youtube_uploads.json` (record; its session addresses
count as secrets), `youtube.lock` (`flock`).
- Write to a new mode 600 file (`O_EXCL`), `fsync`, rename, `fsync` the folder. Refuse links, other owners and anything open to others.
- A login made with another client means "sign in again". A damaged record stops every upload and is never replaced by an empty one.

**Network.** Only `oauth2.googleapis.com` and `www.googleapis.com` over https. A session address must be https on a `googleapis.com` host before the token goes to it. `trust_env=False` (no `.netrc`, no
proxies), `allow_redirects=False` (308 is an upload answer), timeouts 10 and 120 seconds.

**Sending.** Parts of 8 MiB. After any break, ask how much arrived (`Content-Range: bytes */<size>`) and continue there. Retry connection errors, 408, 429, 500, 502, 503, 504 and `rateLimitExceeded`
after 1, 2, 4 up to 64 seconds plus a random bit, or `Retry-After` up to 5 minutes; stop after 8 failures in a row without progress. Refresh the access token once on 401.
Compare the answer with the request and report any difference. Save the channel name; the preview shows it as "last upload went to", or "not known yet".

**Hold rule.** The public time is set after the yes (now plus 60 minutes, sent in UTC, shown in New York time). The last part is never sent with less than 20 minutes left: the unfinished upload is dropped and
a new preview and yes are needed. If this computer's clock is more than 2 minutes off the `Date` in Google's token answer, stop before the upload starts (WSL clocks can drift).

**Never twice.** A video is the same when its hash **or** its folder was used before. Each state is on disk before the step it describes.

| State on disk | What a new run does |
|---|---|
| `started`: before asking for a session | No video data was sent. Start fresh, new yes |
| `sending`: session saved, last part not sent | Ask Google. 308: continue, new yes. 404: it never completed, start fresh, new yes |
| `last_part`: before the last part goes out | Ask Google. 200 or 201: record as done. 308: continue. 404: becomes `unclear` |
| `unclear` | Refuse: "It may already be on YouTube. Look in Studio, then run `forget` if it is not there" |
| `done` | Refuse and show the link. A private test of a real video is made public in Studio, not uploaded again |
| `failed`: Google named a reason from its `videos.insert` list | Start fresh, new yes |

A continued upload uses the text saved with it, and the preview says so when `post.md` has changed.

**Messages.** Each says what is wrong and the next step.

| Google says | Message |
|---|---|
| credential missing or not Desktop, `invalid_client`, `deleted_client` | Download the Desktop app file again |
| `invalid_grant` | The sign-in has ended (7 days in Testing). Run `login` |
| `access_denied`, or no return in 10 minutes | Cancelled, or this Gmail is not a test user, or not the account that made the Personal project |
| upload permission missing | The YouTube permission was not given. Run `login` again |
| `youtubeSignupRequired` | This account has no YouTube channel yet |
| `uploadLimitExceeded` / `quotaExceeded` | The channel's / the Google project's daily limit is reached. Try tomorrow |
| `accessNotConfigured`, `SERVICE_DISABLED` | Enable YouTube Data API v3 in this project |

**Secrets.** Every secret is registered with one `redact()` that all output passes through, in plain and URL-encoded form. `main` catches everything and prints only the error's class and line, never its text or a
traceback (`requests` puts addresses in its messages); threads too. No debug switch, no log, no secret in arguments.
The typed yes stops accidents and scripts, not an agent that fakes a terminal, so the `CLAUDE.md` rule stays: only Justin types it.

**Cover.** Seeing whether a Short has finished processing needs a wider permission, so Justin sets `out/cover.jpg` in Studio during the hour.

**A later "run" mode would need (not built):** a standing rule from Justin, a sign-in that does not end weekly, a quality pass for that exact file, permission to read YouTube's status, a confirmed channel, a daily maximum,
an off switch, and a message to him before and after each video.

## Acceptance criteria (all proposed)

"Fake Google" is a server on 127.0.0.1 inside the test file. Every AC without `(live)` is proven with it and a made-up credential.

- AC1 (proposed): `check` lists every missing or unsafe item in plain words (credential, sign-in, `requests`, `ffprobe`, folder and file rights), exits 1 if any is missing and 0 if none, and makes no network connection. Test: `test_check_names_everything_missing_without_network`
- AC2 (proposed): `login` asks for the upload permission only, with S256 and a random state, and saves the login as mode 600; a wrong or missing state, wrong host or other path exchanges no code and a silent connection does not block the right return; after 10 minutes it stops. Test: `test_login_accepts_only_the_right_return`
- AC3 (proposed): If saving breaks at any step, the old login is still complete; a linked folder, a folder open to others or a login file open to others is refused. Test: `test_login_file_survives_a_crash_and_unsafe_folders_are_refused`
- AC4 (proposed): Ended sign-in, missing, wrong, rejected or replaced credential, cancelled sign-in, missing permission, no channel, API not enabled, channel limit, project limit, and a privacy or public time changed by YouTube each give their own message with the next step; no daily limit is retried. Test: `test_each_problem_has_its_own_message`
- AC5 (proposed): No client secret, code, verifier, access token, refresh token or session address appears in any output, error, forced crash, command argument or file outside the private folder, in plain, URL-encoded or base64 form. Test: `test_no_secret_ever_leaves_the_private_folder`
- AC6 (proposed): `preview` contacts nobody and shows file, size, length, title, description, tags, category, made for kids, AI label, visibility in capitals and public time; an upload sends exactly the values its preview showed. Test: `test_preview_shows_exactly_what_is_sent`
- AC7 (proposed): An upload starts or continues only after a person at a terminal types the visibility shown; a wrong word, lower case, an empty line, end of input, piped input or no terminal sends nothing, and no option skips it. Test: `test_nothing_is_sent_without_the_typed_word`
- AC8 (proposed): Every upload request carries privacy, made for kids, AI label and category: the default sends private with a public time 60 minutes ahead, `--now` sends public without a time, private and unlisted are sent as such without a time. Test: `test_privacy_is_always_sent_explicitly`
- AC9 (proposed): With a public time set, the last part is never sent with less than 20 minutes left, neither in a slow upload nor in one continued later, and a clock more than 2 minutes off stops it before it starts. Test: `test_public_time_can_never_be_in_the_past`
- AC10 (proposed): After dropped connections, 5xx answers, a partly received part and an expired access token, the fake holds a byte-for-byte equal file and one video; after 8 failures in a row without progress it stops and a later run continues. Test: `test_upload_resumes_to_an_identical_file`
- AC11 (proposed): Killed at each state (`started`, `sending`, `last_part`, answer received but not saved) and run again, there is at most one video; an unclear case, a finished video, the same file in another folder, a new file in a used folder and a second run at the same time are refused. Test: `test_no_video_is_ever_uploaded_twice`
- AC12 (proposed): An empty, cut-off, silent, picture-less or missing video, a video changed after the yes, and a `post.md` with a missing part, an unknown setting, a too long text or `<` are refused by name, and no video is created. Test: `test_bad_files_and_texts_are_refused`
- AC13 (proposed): Any test that opens the real private folder or connects outside 127.0.0.1 fails, even when the program swallows the error, also in a separate process. Test: `test_guard_catches_real_credential_and_internet`
- AC14 (proposed) (live): Justin signs in from Chrome on Windows with the right account, and `check` then shows the sign-in as ready.
- AC15 (proposed) (live): A private test clip arrives on the right channel as private, and Justin deletes it in Studio.
- AC16 (proposed) (live): The first real video is private after the upload and public at the time that was shown.

## Git setup (task 0, the orchestrator does it once before the builder)

Shared with task 0 of `twenty-minute-video.md`. Skip steps 1 to 4 if `/home/justin/video-channel/.git` exists by then.
1. `git init -b main` in `/home/justin/video-channel`. No remote.
2. `.gitignore`: `references/`, `videos/*/out/`, `*.mp4`, `*.mov`, `*.wav`, `*.blend`, `__pycache__/`, `.venv/`, `client_secret*.json`, `youtube_token*.json`, `youtube_uploads*.json`.
3. `.git/info/exclude`: `CLAUDE.md`, and `videos/001-igloo/` until its agents are done.
4. First commit with named paths only: `.gitignore README.md docs tools brand`. Check that `CLAUDE.md` is not staged. The personal identity applies: pass no name or email, add no AI trailer.
5. Build in a separate copy, so no other agent's files move: `git -C /home/justin/video-channel worktree add -b youtube-uploader /home/justin/video-channel-youtube main`.

## Tasks, test first

For each: write the named test, see it fail, write the smallest code, run the whole test file, commit named files.

1. **Test base (proves the guard).** In `tests/test_youtube.py`:
   - Guard: `sys.addaudithook` on `open`, `os.listdir`, `os.rename`, `os.remove`, `os.chmod`, `socket.connect`, `socket.getaddrinfo`. Real folder from `pwd.getpwuid(os.getuid()).pw_dir`, not `$HOME`. It raises **and**
     records, and each test's clean-up fails on any record, because the program catches errors. Its own test uses a made-up folder as "real". `HOME` is a temporary folder in every test.
   - Runner: `python3 tests/test_youtube.py [name…]` prints `ok 1 - <name>` or `not ok 1 - <name>`, because `ac-check.sh` does not read `unittest`'s own output. An import error or unknown name is `not ok`; zero tests is a failure.
     So import `tools/youtube.py` inside the tests, not at the top.
   - `--drive <settings file>` mode: loads the guard, then runs the program against the fake in its own process, for the kill tests. It passes guard records back in a file.
   - Fake Google: token and upload addresses, switchable faults (drop after N bytes, 5xx, 404, short `Range`, lost answer, each named error), and a list of all requests.
2. **Private files, redaction, messages, `check`.**
3. **Video, `post.md`, `preview`.** Make clips with `ffmpeg -f lavfi`. Missing `ffmpeg` fails the test, it does not skip.
4. **Sign-in.** Fake clock for the 10 minutes. Open a connection that sends nothing, then send the right return.
5. **Record, upload, retries, hold rule.**
6. **Typed yes and killed runs.** `pty.openpty()` for terminal cases, pipes for the others. `os.kill(os.getpid(), signal.SIGKILL)` at named points, then run again and count videos at the fake.
7. **Secret search** over every flow and fault above plus one forced crash. Then `docs/YOUTUBE-UPLOAD.md`: the step-by-step section, `post.md` format, Google Cloud steps, messages.
8. **Walk-through** against the fake in a real terminal, with the sign-in return sent once from Windows PowerShell. One capture per AC.

At the finish, update "Uploading" in `/home/justin/video-channel/CLAUDE.md` (main folder, not tracked) and run the setup sync.

**Breaks the tests must catch**, each run against that AC's own test under the 4 GB limit from the global rules:
- Sign-in: state not compared; a wrong return ends the wait; single-threaded server. Saving: written straight into the old file.
- Secrets: error text printed; URL-encoded form not hidden. Yes: terminal check removed; lower case accepted; a continued upload does not ask.
- Privacy: field left out; made for kids left out; time sent with `--now`. Hold: checked only at the start; 20 minutes changed to 0; clock check removed.
- Resume: continue from what was sent instead of from `Range`. Twice: state saved after its step; 404 after the last part treated as "start fresh"; only hash or only folder compared; lock removed.
- Guard: raises but does not record.

```bash
cd /home/justin/video-channel-youtube
python3 tests/test_youtube.py
python3 tests/test_youtube.py test_no_video_is_ever_uploaded_twice
unshare -rn sh -c 'ip link set lo up && python3 tests/test_youtube.py'
```
The last line runs everything with no network except 127.0.0.1 (this way of using `unshare` was tried here and works). Expected: exit 0 and one `ok` line per test.

## Ready for sign-in means
All ACs without `(live)` accepted and the code merged into local `main`. `check` on the real folder reads the credential to test its shape and prints only "found" or "wrong kind", so Justin runs that himself.
Then come his Google Cloud steps and `login`.

## Risks
- **Wrong channel.** The program cannot see the channel before the first upload. The private test, the "last upload went to" line and the hour cover it.
- **Session lost right after the last part.** Only Studio can show whether the video exists, so the program refuses instead of guessing.
- **The hour can be too short** for the copyright check. `--hold` can be longer.
