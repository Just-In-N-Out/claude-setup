# speak-coach — notes for agents

Never commit this file (it is in `.git/info/exclude`). Personal repo: git's default identity
(`Justin <issajustin04@gmail.com>`), no `-c user.*`, no `--author`, no Co-Authored-By lines. No remote, no push.

Plan (read it before building a slice): v1's `evidence/speak-coach-v1/plan-approved.md` lives only on the desktop;
on this Mac the v1 plan is `~/.hermes/plans/speak-coach/speak-coach-v1.md`. Post-v1 plans:
`~/.hermes/plans/speak-coach/alex-roles.md`, `room-pressure.md`.

## Commands

- `npm run check` (tsc), `npm test` (Vitest, `tests/unit/**`), `npm run e2e` (Playwright, `tests/e2e/**`).
- `npm run build`, `npm start` (`server/index.mjs`, serves `dist/`), `npm run dev` (Vite, same handler).
- `npm run models` (speech: Vosk + Whisper), `models:test` (SmolLM2-135M, the tests' partner model),
  `models:partner` (SmolLM2-1.7B, 1.11 GB: no agent downloads it). Seed from a folder:
  `SPEAK_COACH_MODEL_SEED=<dir> npm run models`. Files land in `~/.cache/speak-coach/models/` (shared by all
  worktrees), served at `/models/<path>`; a missing file answers 404.

## Ports and caches (one per slice, so parallel test servers never collide)

`SPEAK_COACH_PORT`: F1 4173, F2 4174, A 4175, B 4176, C 4177, D 4178, E 4179, I 4173. Post-v1 jobs: room-pressure
4180, alex-roles 4181 (their reviewers and auditors used 4182–4184).
`SPEAK_COACH_CACHE_DIR=~/.cache/speak-coach-v1-<role>` (Chrome profiles go in its `profiles/`), and
`TMPDIR` there too: `/tmp` is a small RAM disk on the WSL desktop.
Run browser suites under a memory cap: `systemd-run --user --scope -p MemoryMax=8G -p MemorySwapMax=0 npx playwright test`
(4G for one spec). Exit 137/143 or "Killed": check earlyoom before reading it as a result.
**On the Mac** (`/Users/justin`, zsh): no `systemd-run` or earlyoom, so run bare with `--workers=2` at most. Playwright 1.66
needs Chromium 1259 (installed in the shared `~/Library/Caches/ms-playwright` on 2026-12-15); a suite where every
test dies in milliseconds with "Executable doesn't exist" means a missing browser build, not results
(`npx playwright install chromium --no-shell`). Under two parallel jobs AC18, "review: a double click on a mark's Not
a button…", "recording … (R1-202)" and "alex-roles AC6 the interviewer prompt is what the page sends to the local
model" (times out on 'my-caption' beside CPU-heavy work and can hang about 4 min in teardown; alone it passes in
15–22 s) can fail once; rerun them alone before reading it as the app's.

## Rules of the house

- **Feature folders.** A slice adds `src/features/<name>/feature.ts` (default export: a `Feature`) and edits no
  shared file. `src/app/features.ts` finds it with `import.meta.glob`. A feature's CSS lives in its folder
  (`import "./x.css"` from its component).
- **The base owns packages and database stores.** No slice adds a package or bumps the IndexedDB version;
  all nine stores exist at version 1 (`src/shared/db.ts`). Ask for a plan change instead.
- **Registry** (`src/app/registry.ts`): the plan's contract plus two base additions:
  `Feature.pipeline = { priority, create(session) => SpeechPipeline }` (F2 registers the real pipelines; the
  highest priority wins, the `FakePipeline` otherwise) and `Feature.settings = [{ order, title, component }]`
  (sections on `#/settings`).
- **Room slots** (`src/app/room-slots.tsx`): a stage component renders `<SelfBadges />` on my tile and reads
  `roomParticipants()`. The base's plain stage is priority 0; a higher one replaces it.
- **Session** (`src/app/session.ts`): `activeSession` and `phase` signals. The session is saved when it starts,
  again with the pipeline's words/events/metrics when it ends, and after each `afterSession` step's patch. An
  after step that has async work (slice A's recording) can render nothing and call `onDone(patch)` when done.
  After the steps the host goes to `#/review/<id>` if a feature has that route.
- **Settings**: shared ones have defaults in `src/shared/settings.ts`; a slice's own use
  `getSetting("<slice>.<name>", fallback)` / `settingSignal(...)`. Shared: `headphones.confirmed` (one answer
  for read-along, the partner and Hear myself late), `user.name`, `partner.use`/`partner.model`, the `rules.*`
  thresholds. The partner's own `partner.role` is colleague | interviewer | client | manager, read with `roleFrom`
  (`src/features/partner/roles.ts`); anything else counts as the colleague. A partner session's row can hold
  `partnerRole`, set from PartnerSetup's `onReady` and read with `roleOf(session)`; a row without it is the
  colleague's.
- **The joined app (v1).** Pipelines: speech-core 10, partner 30 (delegates every non-partner kind to the next
  one); `tests/unit/app/pipelines.test.ts` pins the list, so a new pipeline means looking at both. After-session
  steps run in feature-folder order: delay, nervousness, read-along, recording; a step that writes `aids` spreads
  `{...session.aids}` (`SessionRun.patch` merges shallowly). Every session passes the nervousness question
  before the room and after End. The kind buttons keep the chosen kind's setup when it is pressed again.
  Toolbar: Record 10, Share 20, Script 30, Read-along 40, Delay 50, PartnerDone 60. Nav: Practice 0, Warm-up 10,
  Drill 20, Review 30, Scripts 30, Progress 40, Settings 90, About 100. The strip and Script/Read-along buttons
  render nothing without `scriptText` (partner sessions use the partner strip).
- **Tone.** Supportive, plain, never blaming. Screen text lives in `copy.ts` files (strings, or functions that
  return strings; no imports with side effects: AC21's test imports every `copy.ts` in Node and checks every
  string against `src/shared/tone.ts`). No red for anything about speech (red is only the recording dot);
  marks never by colour alone; sentence case; no running counts while the user speaks.
- **Privacy.** The CSP allows only the app's own origin. No CDN, no fonts or wasm from elsewhere, no data:
  fonts (`assetsInlineLimit: 0`).

## Browser test recipe (`tests/e2e/helpers/`)

- `micPage(clip)` (from `helpers/mic.ts`): fresh Chrome (full Chromium, new headless) with a fake camera, a
  fake microphone playing `tests/fixtures/audio/<clip>.wav` once (`%noloop`), an auto-picked screen share.
  `micPage(null)` = Chrome's own beeping fake mic. Each call launches a new Chrome.
- Facts seen on Chrome 160: the clip starts when the page first opens the microphone (not at launch); a
  second `getUserMedia` while the first is open does not restart it; the clips have about 0.8 s of silence
  before the voice; `%noloop` gives silence after the clip.
- `installSpeechStub(context)` before `goto`: a `speechSynthesis` stand-in with one local and one remote
  voice; `spokenCalls(page)` returns `{text, volume, voiceURI, localService, at, endedAt}` per `speak()`.
- `dbAll/dbGet/dbPut/dbStoreNames(page, …)`: read and seed the app's IndexedDB (load the app first).
- `collectRequests(context)`: every request URL; `.offOrigin(baseURL)` lists any that left the app.
- `closeFirstRunNote(page)`: a fresh profile shows the first-run note on its first visit.
- `skipNervousQuestion(page)` (`helpers/app.ts`): call it after Start and after End in any test that isn't about
  the nervousness question.
- Saved means saved: wait for the review's `Session saved.` status (it shows once every after-session step is
  done) before reading a session from the database; its length is saved earlier than the steps' patches.
- An AC's test makes its own first `expect()` on the feature's UI before any shared helper, so on the base
  commit `ec1c749` it fails on its own assertion, not inside `closeFirstRunNote`.
- An AC's test ends with a screenshot in `test-results/ac/`. Join checks (AC20 privacy, AC22 accessibility, the
  whole-app session, cross-slice checks) are in `tests/e2e/whole-app.spec.ts`.
- A fresh Chrome profile's IndexedDB can take over 30 s to open when the disk is saturated by another job
  (`/proc/pressure/io` "full" near 90%): `closeFirstRunNote` then times out on "read". Check the pressure before
  reading such a failure as the app's. The same load makes AC2/AC3's 15 s "Recording saved" wait, AC4's last word,
  AC13's blocked words and AC17's 2 s answer fail; on a quiet disk they pass (join run, 2026-12-13).
- Screen scans and pictures wait for each screen's content first (`openScreen` in `whole-app.spec.ts`): drill,
  progress and settings render a heading before their data.
