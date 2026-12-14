# Updates: say which token is missing, who sets it and what to do

Card: [Bug: Updates cannot read the release feed and does not say which token is missing or what to do](https://app.clickup.com/t/1k5ntztyukt) (Sprint 11 hunt finding F-010, page `/admin/updates`). The card has no acceptance criteria and no comments; one picture (`059-updates.png`).
Repo: `leorna-control-plane` only. Planned 2026-12-14 on **`819993edb0fd99a955eea3676a1d5216d145d0ce`** (branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish`; = main `e47f61c` + the five batch-2 stories). The bug is still there on `819993e`: reproduced with tests and with the real server binary, see Root cause.
**New while this plan was written:** PR #190 merged at 2026-12-14 03:05Z; GitHub main is now `ce71984`. It differs from `819993e` in one file only, `delivery/stories.json` (the PR-number record); every code file is the same (`git diff --name-only 819993e ce71984`), so every proof below holds on main as well. The builder's base stays `819993e` as briefed unless the main session says main: either works for this story.
One of six admin-console stories planned at the same time (`1k5ntztyunh`, `1k5ntztyun5`, `1k5ntztyukt`, `1k5ntztyn1a`, `1k5ntztyn19`, `1k5ntztyn18`): six branches, then one combined branch and one PR. This plan covers `1k5ntztyukt` only.
Plan only: nothing built in the repo, no branch, no ClickUp write, no server contacted. The planner ran the three AC tests, a prototype of the fix, 15 mutants and the real binary in scratch copies of `819993e` (files in `~/.hermes/plans/leorna/evidence/1k5ntztyukt/planner/`).

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. The page cannot read the release list because no token is set. What does this story do about that?**
- A ⭐ Say it clearly on the page: which setting, who, what to do
- B Also make the installer pass a token to the server
- C Make the release list public (a team decision)

The card asks for A ("a message that says which setting holds it and who sets it"). B is installer code, which the live redeploy (route (a)) does not exercise, and it needs an answer to Q2 first; it is listed under Other things found.

**Q2. Should the page say where the token comes from?**
- A ⭐ No: name the setting, who sets it and where
- B Add "Ask Leorna for a release token"
- C Add "a GitHub token that can read the releases"

Nothing in the repository says who hands a token to a customer (`LEORNA_UPDATE_FEED_TOKEN` appears only in the config reader, `internal/update/README.md:15` and `.env.example:40`). That is the team's call, so the page does not guess.

**Q3. Do you want a live check with a real working token on your Sprint 12 server?**
- A ⭐ No: tests and a local copy cover the token cases
- B Yes: I set a real read-only token once (adds a `(live)` AC)

With A the live check shows the missing-token message on the real server (it has no token, like every installed server). What stays unseen live is the page with a working token; B would need you to create a token and put it on the server's container.

## Playback

On a server made with the installer, the Updates page says only "The release feed is not readable without an access token.", on the first visit and again after "Check now". It does not say which token, where it is set, or what to do, so the admin cannot learn whether an update exists. Wanted: when the release list needs a token, the page names the setting that holds it (`LEORNA_UPDATE_FEED_TOKEN`), says who sets it and what to do. (The picture's "Running version: unknown" is not part of this bug: the card says so.)

## Acceptance criteria (all proposed: the card has none)

- AC1 (proposed): On a server whose release feed answers "not found" to a request sent with no token (the state of every server made with the installer), the Updates page, on the first visit and again after "Check now", shows under the heading "Updates could not be checked" that this server has no access token for the release feed, with a "what to do" paragraph that names the setting `LEORNA_UPDATE_FEED_TOKEN`, says who sets it and where (whoever runs the server; a secret environment variable on the "control-plane" container at Scaleway, then a redeploy) and that until then the page can't tell whether an update exists; the status API's `unavailableReason` carries the same sentences; no feed address is shown — test `TestUpdatesPageNamesTheMissingFeedTokenAndWhoSetsIt`
  Verify: test in `internal/web` with no database, so it cannot skip (real feed client, cache and update service against a fake HTTPS feed answering 404; a signed-in admin's `GET /admin/updates`, `POST /admin/updates/check`, `GET /admin/updates`, `GET /v1/control-plane/update`; the feed saw 2 requests, neither with an Authorization header). Browser, local copy of the story head whose feed is a local stand-in answering 404, no token set: sign in, admin home, click "Updates", press "Check now"; expect the heading, the "no access token" sentence and the amber paragraph naming the setting; picture `ac1-updates-missing-token.png`. **Live server** (L1 below): the same clicks on the Sprint 12 server. On the base the same steps show only "The release feed is not readable without an access token."
- AC2 (proposed): When a token is set and the feed still refuses the server (it answers "not found", refuses the token, or answers "forbidden" without a rate limit), the Updates page never says the token is missing: it says the feed can't be read with this server's access token, or that the feed refused it, and the "what to do" paragraph names `LEORNA_UPDATE_FEED_TOKEN`, asks for a working read-only token and says who sets it and where; the token's value is nowhere on the page or in the status API — test `TestUpdatesPageSaysTheFeedTokenDoesNotWorkWhenOneIsSet`
  Verify: test in `internal/web` with no database (three cases: 404, 401 and 403 with a token; every request carried the token; the page and the API answer are searched for the token's value). Browser, local copy started with a fake token and the stand-in answering 401: Updates, "Check now"; expect "The release feed refused this server's access token." and the paragraph asking for a working token; picture `ac2-updates-token-refused.png`. No live check: it needs a token put on the server (Q3). On the base, a server that has a token and gets "not found" is told it has no token.
- AC3 (proposed): When the feed answered before and then refuses the token, the Updates page keeps the last good answer (the release on offer, or "up to date"), says the latest check failed because the feed refused this server's access token, and shows the same "what to do" paragraph naming `LEORNA_UPDATE_FEED_TOKEN` — test `TestUpdatesPageKeepsTheLastAnswerAndSaysWhatToDoWhenTheTokenStopsWorking`
  Verify: test in `internal/web` with no database (the fake feed lists v0.3.0 to a server running v0.2.0, then answers 401; "Check now"; the page still offers v0.3.0 and has the failure line and the paragraph, and no "could not be checked" box). Browser, local copy with a fake token: the stand-in first serves one release, then is switched to 401; "Check now"; picture `ac3-updates-token-stopped-working.png`. No live check (same reason as the second criterion). On the base the failure line names no setting.

No `(live)` AC: an agent can run every check. Justin's part is the one round of installer clicks for the combined redeploy (shared by the six stories).

## Root cause (file:line on `819993e`; reproduced, not only read)

1. **One fixed sentence for every "not found", whether or not a token was sent.** `internal/update/feed.go:124-142` (`statusError`) sees only the feed's answer. `:130-131` turns any 404 into "The release feed is not readable without an access token."; `:132-133` turns 401 into "The release feed refused the access token."; `:137-138` turns 403 into "…refused the request." The caller knows whether a token is set (`feed.go:81-83` sends it) but does not pass that on (`feed.go:89`). So the sentence can name neither the cause nor the setting, and it is plainly wrong when a token is set: the repo's own tests send a token and still expect "without an access token" (`internal/update/feed_test.go:135` with `:155`; `internal/web/control_plane_update_test.go:162` with `:509-514`).
2. **No install path ever sets the token.** The default feed is the private repository's releases (`internal/config/runtime.go:24`), the token comes only from `LEORNA_UPDATE_FEED_TOKEN` (`runtime.go:225`, read once at startup; the feed client is built once, `cmd/control-plane/main.go:437`), and the installer's list of settings for the server has no such entry (`internal/installer/orchestrator/steps.go:166-190`; `git grep UPDATE_FEED 819993e -- cmd/launcher internal/launcher internal/installer launch.bat launch.env.example` finds nothing). So every installed server gets a 404 on every check.
3. **The page prints that one sentence and nothing else.** `internal/update/service.go:111-118` copies the sentence into the page's reason; `internal/web/control_plane_update.go:414` prints it alone in an untitled box, and `:409` prints it after "The latest check failed:" when an earlier answer exists. The setting's name is only in `internal/update/README.md:15` and `.env.example:40`. The status API hands out the same sentence (`control_plane_update.go:303-306`).

**Proof (planner, scratch copies of `819993e`; own Postgres container, since removed):**
- The three AC tests fail on the base for the bug's own reason (`red-base-819993e.log`: "the page does not name the setting that holds the token (LEORNA_UPDATE_FEED_TOKEN); it says only "The release feed is not readable without an access token."", "a token is set, but the page says "without an access token"", "the latest check failed, but the page does not name the setting"). With the prototype they pass (`green-proto-acs.log`).
- The real binary, dev mode, its feed pointed at a local stand-in (no GitHub call): base, no token, feed 404 → the old sentence on the first visit and after "Check now", no setting named, in the status API too (`e2e/base-notoken.txt`). Prototype, same start → heading, "this server has no access token for it", the setting, who sets it; the feed got 2 requests with no Authorization header (`e2e/head-notoken.txt`). Prototype with a fake token: feed 401 (`e2e/head-token-401.txt`), feed 404 (`e2e/head-token-404.txt`), one release then 401 (`e2e/head-token-expired.txt`: still offers the release, names the setting). The fake token's value and the feed's address are on no page and in no server log.
- Whole `./internal/web` with Postgres, plus `./internal/update/...`, `./internal/config`, `./cmd/control-plane`, on the prototype: all pass (`web-head.log`, 536 s on the loaded desktop, `-timeout 45m`; an earlier run of the same package passed in 380 s, `web-head-run1.log`, and one ran into go's default 10-minute limit at load 26 with a 7-second-old test running, `web-head-run2-timeout.log`: a slow package, not a failure). On the base, `TestControlPlaneUpdateAC1OfferWithPostgres` passes as it is.
- 15 mutants of the prototype, each killed by the named tests (`mutants.log`, script `mutants.py`).
- Pictures of the page before and after, three states (`pictures/base-*.png`, `pictures/head-*.png`; rendered from the tests' pages, for wording only: the builder takes the real ones).

Not a schema, contract or auth change: no migration, no OpenAPI edit (`unavailableReason` stays a plain string, `contracts/control-plane.openapi.yaml:1923`), no new route, no new setting. The routes stay behind `requireSession` + `requireAdmin` (`internal/web/handler.go:361-363`).

## The fix

1. **The feed client says which case it is.** `statusError` learns whether this server sent a token. A failure gets a second sentence, `Fix` ("what to do"), only when the server's own token setting is the cause:

| Feed answer | Token set? | Reason (page and API) | What to do |
|---|---|---|---|
| 404 or 401 | no | The release feed can't be read: this server has no access token for it. | missing-token text |
| 404, or 403 without a rate limit | yes | The release feed can't be read with this server's access token. | token-can't-read text |
| 401 | yes | The release feed refused this server's access token. | token-refused text |
| 403 without a rate limit | no | The release feed refused the request. (unchanged) | none |
| rate limit, redirect, 5xx, unreachable, bad answer | either | unchanged | none |

2. **The texts (final wording; the tests pin the parts in bold).**
> Missing: Leorna's release list is private. To read it, the server needs a read-only access token in its **`LEORNA_UPDATE_FEED_TOKEN`** setting. **Whoever runs this server sets it**: on a server made with the Leorna installer, it is a **secret environment variable** on the "control-plane" container at Scaleway, followed by a **redeploy**. Until then, this page **can't tell whether an update exists**.
> Refused: The token in the server's **`LEORNA_UPDATE_FEED_TOKEN`** setting is wrong or has expired. The server needs a **working read-only token** there. Whoever runs this server sets it: … (same sentence).
> Can't read: The token in the server's **`LEORNA_UPDATE_FEED_TOKEN`** setting can't see the release list: it may be mistyped, expired or not allowed to read it, or the feed address in `LEORNA_UPDATE_FEED_URL` is wrong. The server needs a **working read-only token** there. Whoever runs this server sets it: … (same sentence).

Each claim is true on `819993e`: the setting and when it is read (`runtime.go:225`, `main.go:437`: at startup, hence the redeploy), the container's name (`steps.go:200`: namespace `leorna`, container `control-plane`), secrets as the place for it (`steps.go:166-176`, `internal/installer/scaleway/container.go:69`).

3. **The page.** A failed check with no earlier answer to show gets its own box: heading "Updates could not be checked", the reason (`#update-unavailable`, as today), and the "what to do" paragraph in the amber box the page already uses for reasons (`#update-feed-fix`, class `reason`). When an earlier answer is still shown, the paragraph sits under the "Release feed last checked … The latest check failed: …" line. It is on the page once, never twice. Failures that have no "what to do" (rate limit, unreachable) get the heading and their unchanged sentence. "Not checked yet" and "No stable release" stay as they are.
4. **The status API** (`GET /v1/control-plane/update`): `unavailableReason` is the reason plus the "what to do" sentence when the feed failure is the reason; any other reason is unchanged. Same field, same type.

Never shown or logged: the token's value and the feed's address (as today; each AC test checks it).

## Pipeline and timing (Justin's rule, 2026-12-13)

Full pipeline, batch method (`feature-dispatch/references/batch-combine.md`). The builder builds test-first on its own branch (tests are part of the build) and stops at `ready-for-review`. **No review, verifier, auditor, full `make check` or live check runs for this story until the previous batch's PR (#190, `feat/1k5ntztyuna-sprint12-batch2-admin-polish`; merged 2026-12-14 03:05Z, while this plan was written) has merged and the six stories are combined into one branch.** Then: the combine agent runs the full gates once on the combined head → review loop per story until clean → one redeploy of the combined head to the Sprint 12 server (route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md`, one round of Justin's installer clicks) → verifier, then blind auditor, each running the local checks and the live check below → `ac-check.sh` → live click-through agents.

## Tasks (in order; test first; see each RED fail for the reason named)

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna-control-plane-workflow.md` (Postgres test container; the Playwright line) and `leorna/references/gates.md`. Forecast: 45 to 75 minutes of work plus one run of `./internal/web` with Postgres (6 to 8 minutes on the desktop).

Proven files to start from (planner's scratch; the runs above used exactly these bytes): `evidence/1k5ntztyukt/planner/updates_feed_token_test.go` (the three AC tests and their helpers; it uses nothing the fix adds, so it compiles on the base), `updates_feed_token_support_test.go` and `feed_fix_test.go` (supporting tests; they use the fix's new names, so they are added with the code they guard), and `prototype.patch` (three source files and two existing test files; `git apply --check` it on the worktree first). The builder may use them as they are; it still proves each RED before each GREEN, in the order below, by applying the patch's hunks task by task.

**Task 0. Worktree.** `git -C ~/Leorna/leorna-control-plane worktree add -b feat/1k5ntztyukt-updates-feed-token ~/Leorna/1k5ntztyukt-updates-feed-token 819993edb0fd99a955eea3676a1d5216d145d0ce`. The base is that commit even though PR #190 has merged since (main `ce71984` adds only the `delivery/stories.json` record); if the main session names main as the base instead, use it and say so in the report. Never work in `~/Leorna/sprint12-batch2`. The three AC tests need no database and cannot skip. The other runs need an own Postgres container (`postgres:18.6-alpine3.23`, database name ending `_test`, random loopback port, `--memory 768m`, own name such as `ukt-b-pg`; never `leorna-test-pg` or a sibling's). Toolchain: `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, `GOTOOLCHAIN=local`.

**Task 1. The missing token (first criterion).** Commit `feat(1k5ntztyukt): Updates names the missing feed token setting and who sets it`.
- Test: add `internal/web/updates_feed_token_test.go` whole. RED on the base, all three; the first one's message: "first visit: the page does not name the setting that holds the token (LEORNA_UPDATE_FEED_TOKEN); it says only "The release feed is not readable without an access token."".
- `internal/update/feed.go`: `FeedError` gets `Fix string`. Add the unexported names `feedTokenSetting`, `feedURLSetting`, `feedWhoSetsIt` and the three exported texts `FixFeedTokenMissing`, `FixFeedTokenRefused`, `FixFeedTokenNoRead` (the wording above), as in `prototype.patch`; only the first is used in this task. `statusError(resp, sentToken bool)`; the call becomes `statusError(resp, s.token != "")`. New first case after the redirect case: `(404 or 401) && !sentToken` → reason "The release feed can't be read: this server has no access token for it.", `Fix: FixFeedTokenMissing`. The other cases stay as they are in this task.
- `internal/update/service.go`: `Overview` gets `FeedFix string`; `Status` sets `ov.FeedError, ov.FeedFix = state.Err.Reason, state.Err.Fix` (`:111-113`).
- `internal/web/control_plane_update.go`: `updatePageData` gets `FeedFix string` and `FeedProblem bool`; new `feedProblem(overview)` = a feed error that is the page's reason, with no release on offer and not up to date; `updatesView` fills both. Template `:414`: before the plain `{{else if .UnavailableReason}}` branch add `{{else if .FeedProblem}}<section id="update-feed-problem"><h2>Updates could not be checked</h2><p id="update-unavailable">{{.UnavailableReason}}</p>{{if .FeedFix}}<p id="update-feed-fix" class="reason">{{.FeedFix}}</p>{{end}}</section>`. `GetControlPlaneUpdate` (`:303-306`): when `feedProblem(overview)` and `FeedFix` is set, the reason is `reason + " " + FeedFix`.
- GREEN: `TestUpdatesPageNamesTheMissingFeedTokenAndWhoSetsIt`. The other two AC tests are still red here, as expected (planner: `stage1-after-task1.log`); every existing test still passes.
- With the code, from the support files: `TestCacheKeepsWhatToDoWithTheFailure`, `TestUpdatesPageGivesOtherFeedFailuresNoTokenAdvice`, `TestUpdatesPageKeepsItsPlainSentencesWhenNoCheckFailed` and the helper `fakeUpdatesPage`. Each supporting test goes in with the task that names it, so every commit is green.

**Task 2. A token that does not work (second criterion).** Commit `feat(1k5ntztyukt): Updates says when the feed token is set but does not work`.
- RED: `TestUpdatesPageSaysTheFeedTokenDoesNotWorkWhenOneIsSet`, three subtests ("a token is set, but the page says "without an access token"", and twice "the page does not name the setting that holds the token").
- `feed.go`: 404 with a token → "The release feed can't be read with this server's access token." + `FixFeedTokenNoRead`; 401 with a token → "The release feed refused this server's access token." + `FixFeedTokenRefused`; after the rate-limit case, 403 with a token → the 404-with-token answer; 403 without a token stays "The release feed refused the request.".
- Existing tests whose wanted text was the wrong sentence (they send a token): `internal/update/feed_test.go:135` and `:145` want "can't be read with this server's access token"; `internal/web/control_plane_update_test.go:509-514` (Postgres) the same, with its comment corrected. `internal/update/service_test.go:206-209` builds its own failure by hand and stays.
- GREEN: the second AC test, `TestGitHubSourceFailures`, and with a database `TestControlPlaneUpdateAC1OfferWithPostgres` (run `-v`, read PASS, not SKIP).
- With the code: `TestFeedFailureSaysWhatToDoOnlyWhenTheTokenSettingIsTheCause` (11 rows, one per line of the table above and its neighbours), `TestFeedFixesNameOnlySettingsThatExist` (every `LEORNA_…` name in the three texts is read by `internal/config/runtime.go` and listed in `.env.example` and `internal/update/README.md`).

**Task 3. Beside the last good answer (third criterion).** Commit `feat(1k5ntztyukt): Updates keeps the last answer and says what to do when the token stops working`.
- RED: `TestUpdatesPageKeepsTheLastAnswerAndSaysWhatToDoWhenTheTokenStopsWorking` ("the latest check failed, but the page does not name the setting that holds the token").
- Template `:409`: after the "Release feed last checked …" paragraph, inside its `{{if .CheckedAt}}`, add `{{if and .FeedFix (not .FeedProblem)}}<p id="update-feed-fix" class="reason">{{.FeedFix}}</p>{{end}}`.
- GREEN: the third AC test. With the code: `TestUpdatesPageShowsWhatToDoOnceWhenBothPlacesShowTheFailure`, `TestUpdateStatusAPIAddsWhatToDoOnlyToAFeedFailure`.

**Task 4. Mutants** (`mutation-testing-discipline`; every run under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 …`). The planner's 15 (`mutants.py`, all killed on the prototype) are the floor; rerun them on the story head and add any the build suggests: a server with no token told its token does not work, and the reverse; no "what to do" for a missing token, for a refused one; the setting's name dropped; "who sets it" dropped; 403 with a token left as before; the token's value put into the text; no box; the paragraph missing beside the last good answer; the paragraph twice; the API dropping it; the API gluing it onto another reason; the service dropping it; 401 with no token called a refused token.

**Task 5. Local copy, pictures, live script.** A local server from the story head in scratch (`~/.cache/uktb/…`, short paths: Chrome fails on long ones), own database, dev mode, its feed pointed at a local stand-in so nothing calls GitHub. Recipe proven by the planner: `evidence/1k5ntztyukt/planner/e2e/e2e.sh` and `feed.py` (env: `LEORNA_DEV_MODE=true`, `LEORNA_AUTO_SETUP=true`, an HTTPS placeholder `LEORNA_PUBLIC_BASE_URL`, a random `LEORNA_SECRET_ENCRYPTION_KEY`, `SSL_CERT_FILE` = the stand-in's self-signed certificate, `LEORNA_UPDATE_FEED_URL` = the stand-in, and for the second and third pictures a fake `LEORNA_UPDATE_FEED_TOKEN`; the stand-in's mode file switches its answer between 404, 401 and one release). Pictures with Playwright (recipe: `leorna-control-plane-workflow.md`, "Playwright for console captures"), signing in through the sign-in page and clicking from the admin home: `ac1-updates-missing-token.png`, `ac2-updates-token-refused.png`, `ac3-updates-token-stopped-working.png`, into `~/.hermes/plans/leorna/evidence/1k5ntztyukt/builder/`; the same three views from a server built from `819993e` as `base-*.png`. Look at every picture: page content only, no address bar, no banner or label added, no id, token, email or address. Also write the live check as a script (`builder/live-l1.cjs.txt`: the clicks of L1, reading the address from a variable) and rehearse it against the local copy only.

**Task 6. Checks for a batch builder.** In the worktree, with the own Postgres container: `gofmt -l`, `go vet ./...`, `go test -count=1 -timeout 45m ./internal/update/... ./internal/config/ ./cmd/control-plane/ ./internal/web/` (the timeout matters: with six builders at work `./internal/web` passed in 380 s at load 8 and ran into go's default 10 minutes at load 26; read `ok`; then the three AC tests and the Postgres update tests by name with `-v`, read per test). `make contracts-check` (the contract must be untouched). `git diff --name-only 819993e...HEAD` lists no `.github/` path, no migration, no `contracts/` file, no `internal/web/handler.go`, no installer or launcher file. No full `make check` (the combine agent runs it once), no live check, no `delivery/stories.json`, no push. Stop-and-show uses `git diff --stat 819993e...HEAD`. Stop at `ready-for-review`. Remove the own container and scratch servers.

**Task 7. Docs & records (last).**
- `internal/update/README.md`: the Settings row of `LEORNA_UPDATE_FEED_TOKEN` (`:15`) says the installer does not set it, and what the Updates page says without one and with one that does not work. New short section "Release feed token" after Discovery: the table from "The fix", how to set the token by hand (Scaleway console: namespace `leorna`, container `control-plane`, secret environment variable, redeploy), that an in-place update never sends secret values so Scaleway keeps it (already stated at `:61`), and one honest line: whether an installer resume keeps a token set by hand has not been checked on a real server, so look at Updates after a resume. Tests line: add the two new test files.
- `.env.example:36-40`: one more comment line: without the token the default (private) feed can't be read and the Updates page says so.
- `internal/web/README.md:546-576` ("Updates"): add `#update-feed-problem` (heading "Updates could not be checked") and `#update-feed-fix`, and that `unavailableReason` carries both sentences; add `updates_feed_token_test.go` and `updates_feed_token_support_test.go` to its test list.
- `delivery/stories.json`: **not touched on this branch.** One entry for `1k5ntztyukt` ("The Updates page says which token setting is missing or not working, who sets it and what to do") is appended on the combined branch with the combined PR's number, by the PR finisher, together with the five siblings' entries.
- Hand-over drafts (finisher, after the combined head is accepted; never pushed or posted unasked): this story's part of the combined PR text, the review prompt, and the closing comment below.
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/update/feed.go`, `internal/update/service.go`, `internal/web/control_plane_update.go`.
Tests: `internal/web/updates_feed_token_test.go` (new, the AC tests), `internal/web/updates_feed_token_support_test.go` (new), `internal/update/feed_fix_test.go` (new), `internal/update/feed_test.go` (two rows), `internal/web/control_plane_update_test.go` (one wanted text and its comment).
Docs: `internal/update/README.md`, `internal/web/README.md` (the Updates section), `.env.example` (one comment line). On the combined branch only: `delivery/stories.json`.
Not touched: `internal/web/handler.go` (the admin home and its update banner), `internal/web/admin_ui.go` and shared CSS, `internal/config`, `cmd/control-plane`, the store, migrations, `contracts/`, `.github/`, the installer and launcher code, the client repo, `deploy/local/`.

## Live checks (run by agents after the combine; the planner contacted no server)

**When:** after the six stories are combined, the combined head is reviewed clean, and it is redeployed to Justin's Sprint 12 server with route (a) of `sprint12-redeploy-recipe.md`. The verifier runs L1, then the blind auditor runs it again on its own. This story changes server code only (`internal/update`, `internal/web`), so route (a), which rebuilds the server image and keeps the installer, exercises all of it. The server has no feed token (no installer sets one), so the missing-token state is what an agent should find.

**Rules:** the address is read from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable and never printed; runs are wrapped in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock`; sign in only through the server's own sign-in page and sign out at the end; before the first check prove `git merge-base --is-ancestor <this story's head> <combined commit>` and that the deploy record lists that combined commit. Never the shared DEV server, Christian's or Yan's. Agents change no setting on the server and delete nothing in the cloud. Pictures are page content only: no address bar, no id, token or email, no banner.

| # | For | Steps on the Sprint 12 server | Expected | Picture |
|---|---|---|---|---|
| L1 | criterion 1 | Sign in → admin home → click "Updates" → read the page → press "Check now" → read it again | Both times: heading "Updates could not be checked"; "The release feed can't be read: this server has no access token for it."; the amber paragraph naming `LEORNA_UPDATE_FEED_TOKEN`, "Whoever runs this server sets it", the "control-plane" container and the redeploy; the old sentence "not readable without an access token" is gone | `live/l1-updates-missing-token.png` |

**Old-code side, without an extra visit:** the deployer's before/after probe (one signed-in `GET` of the Updates page, yes/no only) records `updates_names_token_setting` false → true across the redeploy; today's server runs `2d69ad0`, whose update code is this story's base.
**Second and third criteria:** no live step (they need a token on the server; Q3). Proven by their tests and the local copy.
**To undo:** nothing. L1 reads a page and presses "Check now", which re-reads the release feed and writes nothing; the only thing written is the agent's own session, ended by signing out.
**Two things that are not failures:** "Check now" within a minute of the last press answers "checked less than a minute ago" (wait a minute); and if GitHub rate-limits the server's address, the page says "The release feed is rate limited." under the same heading with no token advice: note the time, wait for the retry and press again.
**If L1 shows a working feed** (up to date, or an update on offer): someone has set a token on that server. That is a new fact for Justin, not a failure of the code; the criterion is then proven by its test and the local copy, and the report says so.

## Overlap and merge order

- **This story's three source files are its own.** None of the five siblings' pages lives in `internal/update/feed.go`, `internal/update/service.go` or `internal/web/control_plane_update.go`, and `819993e`'s five stories did not touch them (`git diff --stat e47f61c 819993e` on those paths is empty). This story does not touch `internal/web/handler.go` (`1k5ntztyunh`, `1k5ntztyn18`: admin home; the `#update-banner` block and the "Updates" link live there, `handler.go:884-890`), `internal/web/setup.go` (`1k5ntztyn19`, `1k5ntztyn18`), `internal/web/audit.go` (`1k5ntztyn1a`) or `internal/web/client_versions.go` (`1k5ntztyun5`).
- **One line a sibling might reach:** the Updates page's back link (`control_plane_update.go:408`, `<a href="/admin">Admin workspace</a>`; follow-up CT-3 of `1k5ntztyuna` is about these links). This story edits the next line (`:409`) and `:414`. If the admin-home story renames back links on every page, git reports a conflict in `updatesTemplate`; keep both: the sibling's link text and this story's two template edits.
- **A hidden dependency to check at the combine (`1k5ntztyun5`, client versions):** if that story reads GitHub releases by reusing this package (`update.NewGitHubSource`, `*update.FeedError`, `update.Cache`) or pins a feed sentence in a test, there is no text conflict but its page would show this story's new sentences, and a test pinning "not readable without an access token", "refused the access token" or, for a request with a token, "refused the request" would go red. `git grep -n "NewGitHubSource\|FeedError\|not readable without\|refused the access token" <its head>` answers it. `NewGitHubSource`'s signature is unchanged; `FeedError` only gains a field.
- **`internal/web/README.md` (shared with every story):** this story edits only its own "Updates" section (`:546-576`). **`.env.example`, `internal/update/README.md`:** only this story.
- **`delivery/stories.json`:** left to the combined branch (one append of six entries), so no conflict.
- **Package `web` test names:** this story adds the helpers `feedTokenHistory`, `feedTokenServer`, `newFeedTokenServer`, `wantFeedFix`, `fakeUpdatesPage` and the constants `feedTokenSettingName`, `feedTokenTestValue`; a sibling using one of these names fails the build with no text conflict (the combine's `go vet` shows it).
- **`819993e`'s own work:** nothing of it is used or changed. The AC tests sign in with the existing fake provider (`handler_test.go`), not the demo sign-in.
- **Suggested merge order:** any position works for this story; its files meet no sibling's. Put the two admin-home stories and the two setup stories next to each other and this one first or last. Merges, never rebases; after the combine run this story's three AC tests and the support tests by name on the combined head.

## Choices and assumptions

- "Who sets it" is "whoever runs this server". The installer does not set the token, so the page cannot name the installer as the one who does.
- The page names Scaleway, the container and "secret environment variable" because that is where an installed server's settings live (`steps.go:199-202`); the Updates page already speaks of Scaleway. A server run by hand reads the same setting from its own environment; the sentence starts with the general rule and gives the installed case as the example.
- The missing-token text says "Leorna's release list is private". True for the default feed. A server pointed at another feed that answers 404 with no token set gets the same text; the token-set texts name `LEORNA_UPDATE_FEED_URL` too.
- 403 without a rate limit counts as "this token can't read the feed" only when a token is set (GitHub answers 403 to a token an organisation's sign-in rules block). Without a token it stays "refused the request".
- Rate limits, redirects, server errors and an unreachable feed keep their sentences and get no token advice; they do get the heading, because the box is the same.
- The page does not test the token itself or call GitHub more often: one request per check, as today.
- The server's log line ("release feed check failed", reason) is unchanged.
- The setting's name is plain text in the paragraph, not a code box: the texts live in one place (`internal/update`) and go to the page and the API as they are.
- The texts are final wording for the build; Justin can change any word before "go".

## Risks

- **The live server may not show a 404.** GitHub can rate-limit an anonymous request by address, and the page then shows the rate-limit sentence; see "Two things that are not failures".
- **A resume may drop a token set by hand.** The installer's redeploy sends its own list of secret settings (`internal/installer/scaleway/container.go:171-177`); whether Scaleway keeps a secret that is not in that list is not something the planner could verify (the SDK's `UpdateContainerRequest` does not say, and its docs site refused the fetch). The page then says the token is missing again, which is true. The README gets the honest line; a fix would be Q1 B.
- **Longer text in the API field.** A reader that prints `unavailableReason` in a tight space gets three more sentences. Nothing reads it today but this handler: `git grep -il unavailableReason 819993e` finds the contract, its generated code, the update service and handler with their tests (and an unrelated field of the same name on the Integrations page); in the client repo it is only in the generated copy of the contract (`api/`).
- **Tests that silently skip.** The three AC tests need no database and cannot skip. The Postgres test whose wanted text changes can: run it `-v` and read PASS.
- **Evidence leaks.** The Updates page shows no id, handle or email; pictures are still looked at one by one. The fake token and the stand-in's address must be on no picture (the tests and the e2e script check the pages).

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the "never show the token" and "which case" checks must be able to fail), `security-best-practices` (no token value or feed address on a page, in the API or in a log), `ux-frontend-workbench` (the wording and the box), `playwright` for the pictures. Reviewers: `requesting-code-review`, `code-review-practice`, `security-best-practices`. Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
Not needed: `backend-data-migrations` (no migration), `multi-tenant-auth-management` (no auth or tenant read changes; the routes' guards are untouched) and `api-contract-drift-guard` (the contract file and the generated code are untouched; it is the only one of these with a "Mandatory Validation and Agent Defect Loop", and it is not loaded). If the builder finds it must edit `contracts/`, it stops and reports: that is outside this plan.

## Evidence

Folder `~/.hermes/plans/leorna/evidence/1k5ntztyukt/`: `planner/` (the proofs above), `builder/` (one picture per criterion, the three `base-*.png`, check logs and their captures), then `review-<n>/`, `verifier/`, `auditor/`, `live/` as the pipeline writes them. One screenshot per AC, named in the Verify lines; page content only, no banner or label on the image.

## Done bar

Every AC accepted on one reviewed head of the combined branch, each with its test and picture; `make check` green on the combined head; the combined PR's CI green; `delivery/stories.json` holds the `1k5ntztyukt` entry with that PR's number; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyukt` passes (`delivery/README.md`); L1 run on the redeployed Sprint 12 server by the verifier and by the auditor; the closing comment drafted. Nothing pushed or posted until Justin says so; the comment is posted only after the merge and "post".

Closing comment draft (`clickup-evidence.md` format; the finisher fills the brackets):
```
✅ Merged and done — Updates says which token is missing, who sets it and what to do (1k5ntztyukt)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): when the server cannot read the release list, the Updates page now says whether the token is missing or not working, names the setting (LEORNA_UPDATE_FEED_TOKEN), and says who sets it and where. The bare "not readable without an access token" line is gone.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| No token set: the page names the setting, who sets it and what to do, on the first visit and after Check now | TestUpdatesPageNamesTheMissingFeedTokenAndWhoSetsIt + ac1-updates-missing-token.png | ✅ |
| A token that does not work is never called missing; the page asks for a working one | TestUpdatesPageSaysTheFeedTokenDoesNotWorkWhenOneIsSet + ac2-updates-token-refused.png | ✅ |
| After a good check, a refused token keeps the last answer and says what to do | TestUpdatesPageKeepsTheLastAnswerAndSaysWhatToDoWhenTheTokenStopsWorking + ac3-updates-token-stopped-working.png | ✅ |
- Gates on <sha7>: make check ✅ (gates-<sha7>.png)
- CI on merge: <checks> — <Actions run URL>
- Live run (<date>, Justin's Sprint 12 server from the 2026-12-09 install, redeployed with the combined build): Updates shows "Updates could not be checked", that the server has no access token, and the setting to set — screenshot attached.

NOT VERIFIED
- The page with a real working token on a live server (the server has none); the token cases were checked by their tests and on a local copy with a stand-in feed.
```

## Other things found (not folded in)

1. **No install path gives the server a feed token, and nobody is named as the one who hands them out.** The installer sets no `LEORNA_UPDATE_FEED_TOKEN` (`internal/installer/orchestrator/steps.go:166-190`), so on every installed server Updates can never offer a release, and the one-click update built in `86bcxnykn` cannot be used without a hand-set secret. A product decision (a token per customer, a public release list, or a feed Leorna serves). Medium; candidate card.
2. **Unknown: does an installer resume keep a secret set by hand?** `internal/installer/scaleway/container.go:171-177` sends only the installer's own secret settings on a redeploy. Read from code, not tried. Medium if Scaleway replaces the whole list.
3. **A redeploy without a release version shows "Running version: unknown"** (the card says it is not this bug; `internal/installer/orchestrator/steps.go:194`). Low.
4. **The second "Check now" inside a minute answers with a raw error page** (429 problem JSON, `internal/web/control_plane_update.go:111-115`), where a sentence on the page would do. Low; same family as follow-up 6 of `1k5ntztyukv`.
5. **The Updates page's back link still says "Admin workspace"** while the home is "Admin console" (`control_plane_update.go:408`). Already logged as CT-3 in `evidence/1k5ntztyuna/follow-ups.md`. Low.
6. **After a failed check the page keeps saying "up to date" from the last good answer**, with only the grey failure line to say it may be stale (`internal/update/service.go:114-124`). With this story the amber paragraph sits beside it. Low.

## Skill lessons

- `leorna` (or `memory`, `leorna-control-plane-workflow.md`): the Updates page can be driven end to end with no database: the real `update.NewGitHubSource` + `update.Cache` + `update.NewService` over `updatetest.NewFeed`, a four-method stub for `update.Store`, and the fake-provider sign-in of `newFakeUpdateServer`; such tests cannot skip and run in 0.05 s. For the real binary, `SSL_CERT_FILE=<self-signed cert>` plus `LEORNA_UPDATE_FEED_URL=https://127.0.0.1:<port>/…` points the server at a Python stand-in whose mode file switches the answer (404, 401, a release) while the server runs. Evidence: `evidence/1k5ntztyukt/planner/updates_feed_token_test.go`, `e2e/e2e.sh`, `e2e/feed.py`. Enforce: none.
- `implementation-planning`: to make a patch from two scratch trees without committing (the git guard refuses `--no-verify`, and a scratch repo has no identity for the hooks), `git init` the base export, `git add -A`, copy the changed files in and take `git diff`: the index is the base. Evidence: `prototype.patch`, `git apply --check` OK on a fresh export. Enforce: none.
