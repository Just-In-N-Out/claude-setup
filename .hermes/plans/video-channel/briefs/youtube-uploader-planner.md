# Planner brief: YouTube uploader (Full pipeline)

Role: planner. You write a plan and change nothing else. Project: `/home/justin/video-channel` (not a git repo yet).
Load `engineering-best-practices`, `implementation-planning` and `security-best-practices`. Read the project's `CLAUDE.md`, `docs/BROWSER-SETUP.md`,
`docs/viral-study/notes-K-competition.md` (YouTube rules) and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.

## What Justin asked (2026-12-21)
"The YouTube credential is in place, but the Google app is still in Testing; publishing is disabled until branding is completed. Please continue the
YouTube uploader integration for this project using existing dependencies. Do not install software, authorize Google, upload or publish anything, or
display the credential. Tell us when it is ready for sign-in."
He chose the Full pipeline.

## Hard limits, for you and for every later role
- No installs of any kind. No Google sign-in, no token request, no upload, no call to Google's API or token addresses. Reading Google's public
  documentation is fine.
- Never open, print, log, copy or hash the real credential: `/home/justin/.config/video-channel/client_secrets.json` (mode 600, folder 700, a desktop
  app client, already checked). Tests use a made-up credential in a temporary folder and a fake Google server on 127.0.0.1, and must fail if anything
  tries to reach the real file or the real internet.
- Do not touch `videos/001-igloo`: other agents are working there. Do not use the graphics card.

## Facts already checked
- System Python 3.14.4 has `requests`, no Google libraries and no pytest. Use the standard library plus `requests`, and `unittest`. `ffprobe` is in
  `~/.local/bin`.
- Google Cloud: project with YouTube Data API v3, External, desktop client, scope `https://www.googleapis.com/auth/youtube.upload` only.
- While the app is in Testing, a refresh token stops working after 7 days. Since 2026-11-02 uploads from unverified projects are no longer forced
  to private, and an upload with no privacy setting goes out as public. Limit: 100 uploads a day. Check each on Google's own pages and cite it.
- The code runs in Ubuntu under WSL2; Justin's browser is Chrome on Windows. The sign-in has to return to the program from there.
- A finished video folder holds `out/final.mp4`, `out/cover.jpg` and `out/post.md` (title, caption, hashtags): see `videos/001-igloo/BRIEF.md`.

## What the uploader has to do
1. Check that everything is ready without any network call, and say in plain words what is missing.
2. Sign in once, only when Justin runs it himself: loopback address, PKCE and a state check, least access. The token is stored in
   `~/.config/video-channel/` as mode 600, written safely, never shown.
3. Upload one finished video: a dry run first that shows exactly what would be sent; resumable; careful retries. **Changed by
   Justin, 2026-12-21: videos go out public, not private.** The privacy setting is always sent explicitly. Each public upload needs his own yes for
   that one video after the dry run. No unattended posting in this version. Private and unlisted stay possible as a choice. Compare public straight
   away with private plus a publish time, and recommend one. Never upload the same video twice, also after a crash in the middle.
4. Give clear messages for: login expired (Testing), wrong or missing credential, not a test user, daily limit reached, no channel yet, bad file.
5. Never print or log a secret, code or token, also not in errors or tracebacks.

## Work out in the plan
- What Justin has to do in Google Cloud before the first sign-in works in Testing (is his Gmail a test user?), and what branding needs before
  publishing the app: which fields are required, with sources. Can he sign in and upload while it is still in Testing?
- What YouTube requires us to set or tell: made for kids, altered or synthetic content for clearly animated 3D with a computer voice, category, tags.
- Which of these cannot be proven without Google. Mark those ACs `(live)`.
- Git: the review and AC scripts need commits. Recommend the smallest safe setup: a local repo with no remote, `CLAUDE.md` in `.git/info/exclude`,
  large and generated files left out, no other agent disturbed. The personal git identity applies; never override it.

## Write
`~/.hermes/plans/video-channel/youtube-uploader.md`: questions at the top (at most three, only real decisions), playback, sources, design, numbered
acceptance criteria marked **proposed** with one named test each (`(live)` where only Justin can check), tasks in test-first order, files, risks.
Aim to finish in about 15 minutes. Final message: five lines on the design, the ACs one line each, the questions, what Justin has to do before
sign-in, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.

## Go given ahead of time (Justin, 2026-12-21)
"Once the plan is ready, proceed with the local build and tests under the existing constraints; do not install, authorize Google, upload, publish, or
enable unattended posting. Show the plan and results." So: no stop at the plan. The main session shows it, saves it as plan-approved.md and starts the
builder. This go covers local building and testing only, never a live step.
