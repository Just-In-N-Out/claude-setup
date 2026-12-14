# Client versions: list the client releases and approve one with a click

Card: [Admins can approve the current client version without copying its tag and checksum from GitHub](https://app.clickup.com/t/1k5ntztyun5) (user story, Improvement Ideas list, Sprint 11 hunt finding F-020, page `/admin/client-versions`). The card has three rough acceptance lines ("optional; refine in review"), no comments, one picture (`062-client-versions.png`).
Repo: `leorna-control-plane` only. Planned 2026-12-14 on **`819993edb0fd99a955eea3676a1d5216d145d0ce`** (branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish` = GitHub main `e47f61c` + the five batch 2 stories, not merged yet). The gap is still there on `819993e`: batch 2 did not touch this page (`git diff e47f61c 819993e -- internal/web/client_versions.go` is empty), and the base binary was run (see "What the planner proved").
One of six admin-console stories planned at the same time (`1k5ntztyunh`, `1k5ntztyun5`, `1k5ntztyukt`, `1k5ntztyn1a`, `1k5ntztyn19`, `1k5ntztyn18`): six branches, then one combined branch and one PR. This plan covers `1k5ntztyun5` only.
Plan only: nothing built in the repo, no branch, no worktree, no ClickUp write, no server contacted. The planner built a prototype and its tests in scratch copies of `819993e` (files in `~/.hermes/plans/leorna/evidence/1k5ntztyun5/planner/`).

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. The client releases are private on GitHub, like the server's. Which token lets the server read them?**
- A ⭐ The Updates token, `LEORNA_UPDATE_FEED_TOKEN` (one setting)
- B Its own setting, `LEORNA_CLIENT_FEED_TOKEN`

With A, one read-only token that can read both Leorna repositories serves both pages, and whatever makes Updates work makes this list work. The token is sent to the client list only when that list is on the same host as the Updates feed, so it never reaches another host.

**Q2. How does the list stay fresh after a new client release?**
- A ⭐ The server reads it again every 15 minutes; no button
- B Add a "Check now" button, like the Updates page

B is one more form action with its own once-a-minute limit and tests. With A a release cut in the last 15 minutes can still be typed by hand.

**Q3. Do betas (`vX.Y.Z-rc.N`) show in the list?**
- A ⭐ Yes, marked "beta" (they can be approved today too)
- B Stable releases only

**Q4. The card's note says a wrong tag such as "latest" is not explained.** Today the page names only the checksum when both are wrong.
- A ⭐ Fix it here: one message per wrong field (AC5)
- B Leave the by-hand form's messages as they are

**Q5. Your Sprint 12 server has no GitHub token (the installer sets none), so there the page will say "needs a token" and offer the by-hand form.** What is checked live?
- A ⭐ That state, plus by-hand approve; the list on a local copy
- B I set a token on the server first; agents check the list live

With B you create a read-only GitHub token and set `LEORNA_UPDATE_FEED_TOKEN` on the server's container after the batch's redeploy (an installer redeploy sets the container's settings again, so a hand-set one may be dropped: read from the redeploy recipe, not tried). The live steps for both cases are written below (L1 to L4).

## Playback

Before any engineer can install or update the Leorna client, an admin has to approve a client version on the Client versions page. Today that means two free-text boxes: the admin must find the client release on GitHub, know which tag is current, copy the tag, open the release's `leorna-client.exe.sha256` file and paste its line. A mistyped checksum blocks every engineer's install. Wanted: the page lists the recent client releases with tag, date and checksum, each with one Approve button; typing by hand stays for servers that cannot reach the list.

## Acceptance criteria (all proposed; AC1 to AC3 start from the card's three rough lines, AC4 and AC5 from its notes)

- AC1 (proposed): When the server has read the release list, Client versions shows a "Client releases" section above the forms that lists the releases newest first, each with its tag, publication date and the SHA-256 of its `leorna-client.exe`, marks a beta as "beta", leaves out a draft, the rolling edge build, a release without a SHA-256 and one whose file is still uploading, and opening the page approves nothing — test `TestClientVersionsListsRecentReleasesWithTagDateAndChecksum`
  Verify: Postgres test in `internal/web` (the real page handler, the real list reader, a fake release list over TLS in GitHub's answer shape). Browser, local copy (real binary, the fake list serving the recorded real GitHub answer): sign in, admin home, click "Client versions"; expect four rows `v0.2.1-rc.1` (beta), `v0.2.0`, `v0.2.0-rc.2` (beta), `v0.2.0-rc.1` (beta) with dates and 64-character checksums, no `client-edge` row; screenshot `ac1-client-releases-list.png`. **Live server:** only if that server can read the list (L4). On the base the page has no such section.
- AC2 (proposed): A listed release that is not approved yet has one "Approve <tag>" button and nothing to type; pressing it approves that tag with the listed SHA-256 and the default download link and records it in Change history, after which its row says "Approved" with no button, the other rows are unchanged, and the version is under Approved versions and can be pinned — test `TestClientVersionsApprovesAListedReleaseInOneClick`
  Verify: Postgres test (reads the row's own form from the page, checks every field is hidden, posts exactly those fields, then reads the stored release, the audit record and the page). Browser, local copy: click "Approve v0.2.0"; expect the row to say "Approved" and `v0.2.0` with checksum `df311ac2…afc06` under Approved versions; screenshot `ac2-approved-with-one-click.png`. **Live server:** only if it can read the list (L4). On the base there is no such button.
- AC3 (proposed): On a server that cannot reach the release list (offline), the page still loads, says the list could not be reached and that a version can still be typed, asks for no access token, offers nothing to click in the section, and typing a tag and the `.sha256` line into "Approve a version" approves it as before — test `TestClientVersionsByHandStillWorksWhenTheListCannotBeReached`
  Verify: Postgres test (the fake list is shut before the first read; then the by-hand form is posted). Browser, local copy started with the list address on a closed local port: expect "The release list could not be reached." and the by-hand form; type `v0.2.0` and its `.sha256` line, press "Approve version"; expect it under Approved versions; screenshot `ac3-offline-by-hand.png`. **Live server** (L2): the by-hand approve. On the base the page says nothing about a list.
- AC4 (proposed): When the list is private and the server has no token for it (the list answers 404, as GitHub does), the page says the list is not readable without an access token, names the setting `LEORNA_UPDATE_FEED_TOKEN` and who sets it, keeps the by-hand form, and shows neither the list's address nor the list's raw answer — test `TestClientVersionsSaysWhichTokenIsMissingWhenTheListIsPrivate`
  Verify: Postgres test (the fake list answers 404 with GitHub's body). Browser, local copy with the fake list answering 404: expect the three short paragraphs under "Client releases" (why, which setting, "You can still approve…"); screenshot `ac4-needs-token.png`. **Live server** (L1): the same page on the Sprint 12 server, which has no token. On the base the page says nothing.
- AC5 (proposed): In the by-hand form, a tag that is not a release tag (such as "latest") together with a wrong checksum shows a message for each field, each alone shows only its own message, what was typed stays in the form, and nothing is approved — test `TestClientVersionsExplainsAWrongTagAndAWrongChecksumTogether`
  Verify: Postgres test (three posts: both wrong, only the tag, only the checksum). Browser, local copy: type `latest` and `not-a-checksum`, press "Approve version"; expect both sentences in the red line and both boxes still filled; screenshot `ac5-two-messages.png`. **Live server** (L3): the same two entries. On the base the page names only the checksum.

No `(live)` criterion: an agent can run every check. Justin's part is the one round of installer clicks for the combined redeploy (shared by the six stories), and, only if he picks Q5 B, setting the token.

## Current behaviour (file:line on `819993e`; re-checked, the base binary was run)

1. **Two free-text boxes.** `internal/web/client_versions.go:297-301`: the "Approve a version" form is `Release tag`, `SHA-256 (paste the line from leorna-client.exe.sha256)` and an optional download link. Nothing on the page says which releases exist.
2. **The server never reads the client's releases.** `docs/deploy/release-pipeline.md:207-211` says so in words ("paste the line … The control plane never reads GitHub"), and the only code that names the client's releases is the default download link (`internal/clientupdate/clientupdate.go:136-138`).
3. **The server already reads its own releases**, for the Updates page: `internal/update/feed.go:58` (`NewGitHubSource`: HTTPS only, no redirects, 1 MiB, 10 s), wired at `cmd/control-plane/main.go:437`, with the optional token `LEORNA_UPDATE_FEED_TOKEN` (`internal/config/runtime.go:225`). It keeps only stable control-plane releases whose notes carry an image digest line (`internal/update/release.go:134`), so it cannot list client releases as it is.
4. **GitHub's list holds everything the page needs.** Each release has `tag_name`, `published_at` and its files; the `leorna-client.exe` file carries `digest: "sha256:<64 hex>"`. For `v0.2.0` that digest (`df311ac2…afc06`) equals the release's `leorna-client.exe.sha256` file (downloaded and compared, 2026-12-14). No second request per release is needed.
5. **The client repository is private** (`gh api repos/LeornaAI/leorna-client --jq .private` → `true`), so without a token GitHub answers 404, the same as for Updates (sibling bug `1k5ntztyukt`). The installer sets no feed token (`git grep -i UPDATE_FEED 819993e -- cmd/launcher internal/launcher internal/installer` finds nothing), so an installed server has none unless someone sets it.
6. **One message at a time in the by-hand form.** `client_versions.go:120-124` checks the checksum first and returns; the tag is only checked later by the store, with the text at `:125`. Hunt edge step 92 typed `latest` and `not-a-checksum` and saw only the checksum sentence.

No schema, API or permission change is needed: the page, its route guard and its `approve` action exist (`internal/web/handler.go:269-270`, `requireSession` + `requireAdmin`; CSRF at `client_versions.go:85-90`; the store re-checks the admin and writes the audit record, `internal/store/postgres/client_updates.go:56-90`).

## The change

1. **A reader for the client release list** (new package `internal/clientfeed`, about 280 lines; `internal/clientupdate` stays pure rules). It reads a GitHub Releases answer over HTTPS and keeps a release only when it is not a draft, its tag is an approvable release tag (`clientupdate.ValidVersion`), and its `leorna-client.exe` file is uploaded and has a `sha256:` digest of 64 lower-case hex characters. Newest first by publication time, at most 10. A beta is a GitHub prerelease or an `-rc.N` tag. Same limits as the Updates reader: HTTPS only, redirects never followed (so the token never reaches another host), 1 MiB, 10 seconds. Every failure is one fixed sentence with no address and no token in it.
2. **Kept in memory, read in the background.** The server reads the list once at startup and again every 15 minutes (after a failure too, or when the list says to come back, between 1 minute and 6 hours). A failed re-read keeps the last good list. **A page view never reads the list**, so the page never waits on GitHub. A failed read is logged once per new reason.
3. **Settings.** `LEORNA_CLIENT_FEED_URL` (optional; default `https://api.github.com/repos/LeornaAI/leorna-client/releases?per_page=30`; HTTPS, no credentials in it). No new token setting (Q1 A): the list is read with `LEORNA_UPDATE_FEED_TOKEN` when both lists are on the same host and port, and with no token otherwise.
4. **The page.** A new section "Client releases" between "Current policy" and "Change versions":
   - a table: Release (with "beta"), Published, SHA-256, Approval;
   - a release not approved in this workspace: a button "Approve <tag>". It is a plain form holding the tag and the listed SHA-256 as hidden fields and posts the page's existing `approve` action, so every existing check applies unchanged (admin only, CSRF, the store's validation, the audit record) and there is **no new route and no new action**;
   - approved with the listed SHA-256: "Approved", no button;
   - approved with another SHA-256: a red sentence, no button: "Approved with a different SHA-256. Clients refuse a file that does not match the approved one. To use this file, remove <tag> under Approved versions and approve it here." (This is the mistyped-checksum case the card says blocks every install.)
   - when the list could not be read: why (the reader's sentence and the time), for a refusal the token paragraph, and always "You can still approve a version by typing its tag and SHA-256 under Approve a version."; with an older good list, the rows stay and the line says "could not be read again".
   The by-hand form stays where it is, with one small line under its heading: "By hand, for a release the list above does not show." The list is the same for every workspace on the server; what is approved stays per workspace. The page still runs no script and its CSP is unchanged.
5. **By-hand messages (Q4 A).** The tag is checked next to the checksum, and the red line holds one sentence per wrong field: "The release tag must be the tag's exact name, such as v1.2.3 or v1.2.3-rc.1." and the existing checksum sentence.

Page text when the list is private and no token is set (final wording; AC4's test pins the parts in bold):
> **Client releases**
> The release list could not be read (2026-12-14 03:03 UTC): **The release list is not readable without an access token.**
> The Leorna client releases are private on GitHub, so the server needs a read-only access token that can read them in its **`LEORNA_UPDATE_FEED_TOKEN`** setting (the Updates page uses the same token). **Ask the person who runs this server to set it.**
> **You can still approve a version by typing its tag and SHA-256 under Approve a version.**

Not changed: the store, migrations, the OpenAPI contract, routes, the `approve` action's fields (the client repo's end-to-end tests post them: `selfupdate/e2e_harness_test.go`), the page's `data-revision`, `data-version`, `data-release` and `data-installation` markers, the Updates reader (`internal/update/*.go`), the installer, the client repo. The new rows use their own markers, `data-listed` and `data-listed-state` (`new`, `approved`, `differs`).

**Trust, said plainly (goes into the README and the PR's security notes).** Builds are unsigned, so the approved checksum is the only integrity check. Today the admin copies it from GitHub by hand; after this change the server shows the checksum GitHub's API reports for the file, over TLS, and the admin still approves each version. Nothing is approved automatically. Whoever controls the list's answer (GitHub, or the address in the setting) can offer any checksum, which is the same trust the admin's own copy from GitHub has today. The button posts the checksum the admin saw on the page, so what was shown is what is approved.

## What the planner proved (scratch copies of `819993e`, Go 1.27.5, own Postgres container; files in `~/.hermes/plans/leorna/evidence/1k5ntztyun5/planner/`, sealed by `SHA256SUMS`)

- **The five AC tests fail on the base for their own reasons**, with real per-test fail lines, because the AC test file uses nothing the fix adds (it wires the list through an optional interface): `red-base-819993e.log` ("the page has no Client releases section", "the page lists no v1.4.0 release to approve", "an unreachable list is not explained", "a private list is not explained", "alert = …, want tag message true and checksum message true"). **With the prototype they pass**, with the four supporting page tests and the two existing page tests: `green-proto-acs.log`.
- **The touched packages' whole suites pass on the prototype** (`internal/web` in 363 s, `internal/clientfeed`, `internal/config`, `internal/clientupdate`, `cmd/control-plane`): `packages-proto.log`, `EXIT=0`. That run is without the race detector. With it, the whole `internal/web` package ran past Go's 10-minute default under the desktop's load and was cut off with no failed test (`packages-proto-race-timeout.log`); the race detector did pass on `internal/clientfeed`, `internal/config` and the two page tests that read the list while it is re-read. The builder's Task 10 runs the whole package with it and `-timeout 45m`. `gofmt`, `go vet` and `golangci-lint` on the four touched packages: 0 issues (`lint-proto.log`).
- **Today's real GitHub answer parses**: `real-answer-parse.log` (fetched with `gh`, parsed by the prototype: `v0.2.1-rc.1`, `v0.2.0` with `df311ac2…afc06`, `v0.2.0-rc.2`, `v0.2.0-rc.1`; `client-edge` left out). The recorded fixture `testdata/client-releases-2026-12-14.json` is that answer cut down to the fields the reader uses (no names, links or notes).
- **The real binary, five runs** (`e2e/e2e.sh`, results in `e2e/run-*/result.txt`): prototype + a local fake list → four rows, the `v0.2.0` row's form approves it (303), the row turns "Approved", and the fake list received 1 request with no Authorization header although the server had an Updates token set (another host); prototype + the fake answering 404 → the token text; prototype + a closed port → "could not be reached", no token text; **prototype + the built-in GitHub address with no token → GitHub's real 404 → the token text (this is what the Sprint 12 server will show)**, after one reload: a page opened in the first second after startup says "The release list has not been read yet. Reload this page in a moment."; base binary → no section. The probe token never appeared on a page or in the server log.
- **Pictures for the planner's own check** (not evidence for the card): `e2e/proto-list-after.png`, `e2e/proto-private-before.png`.
- `prototype.patch` applies cleanly on `819993e` and gives exactly the tested tree (`git apply --check`, then a tree compare).

## Tasks (in order; test first; see each RED fail for the reason named)

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna-control-plane-workflow.md` (Postgres test container, web test fixtures) and `leorna/references/gates.md`. Forecast: 2 to 3 hours of work plus the package runs (`go test ./internal/web` takes 6 to 10 minutes on the loaded desktop and longer with the race detector: always pass `-timeout 45m`, run it in the background and poll).

Proven files to start from: `~/.hermes/plans/leorna/evidence/1k5ntztyun5/planner/prototype.patch` (all source, tests and the fixture; `git apply --check` it on the worktree first). The builder may use them as they are; it still adds each test before the code it proves and sees each RED, in the order below, one commit per task.

**Task 0. Worktree.** `git -C ~/Leorna/leorna-control-plane worktree add -b feat/1k5ntztyun5-client-version-approve ~/Leorna/1k5ntztyun5-client-version-approve 819993edb0fd99a955eea3676a1d5216d145d0ce`. The base is that commit even if the batch 2 branch has moved since (say so in the report if it has). Never write in `~/Leorna/sprint12-batch2`. Own Postgres container (`postgres:18.6-alpine3.23`, database name ending `_test`, random loopback port, `--memory 768m`, own name such as `un5-b-pg`; never `leorna-test-pg` or a sibling's). The page tests skip without `LEORNA_TEST_DATABASE_URL`: every run of them is `-v` and must show PASS or FAIL, never SKIP. Toolchain: `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, `GOTOOLCHAIN=local`.

**Task 1. The reader.** Commit `feat(1k5ntztyun5): read the client release list`.
- Tests first (new `internal/clientfeed/clientfeed_test.go`, new `internal/clientfeed/testdata/client-releases-2026-12-14.json`): `TestParseKeepsOnlyApprovableReleasesWithAChecksum`, `TestParseOffersAtMostTenNewestFirst`, `TestParseReadsTheRecordedGitHubAnswer`, `TestParseRealAnswerFromFile` (runs only when `LEORNA_CLIENT_RELEASES_SAMPLE` names a file; skipped otherwise), `TestSourceSendsTheTokenOnlyToTheListAndNeverFollowsRedirects`, `TestSourceFailuresAreSentencesWithoutTheAddressOrToken`, `TestCacheKeepsTheLastGoodListWhenARereadFails`, `TestCacheRunReadsAtOnceAndStopsWithItsContext`. RED: the package does not build.
- New `internal/clientfeed/clientfeed.go`: `Release{Version, SHA256, Published, Beta}`, `FeedError{Reason, Access, RetryAt}`, `Parse(body) ([]Release, error)`, `Source` + `NewSource(feedURL, token, client)` + `Releases(ctx)`, `State{Releases, CheckedAt, Problem, Access, FailedAt}`, `Cache{Source, Now, OnProblem}` with `State()`, `Refresh(ctx)`, `Run(ctx)`; constants `MaxListed = 10`, `RefreshEvery = 15 * time.Minute`. Exactly as in the patch.
- GREEN: `go test -race -count=1 ./internal/clientfeed/`.

**Task 2. The settings.** Commit `feat(1k5ntztyun5): settings for the client release list`.
- Test first (`internal/config/runtime_test.go`, appended): `TestLoadRuntimeClientFeedSettings` (the default address; the Updates token is shared on the same host and port and never on another; a bad address is refused with an error that names the setting and not its value). RED: `runtime.ClientFeedURL undefined`.
- `internal/config/runtime.go`: constant `defaultClientFeedURL`; fields `ClientFeedURL`, `ClientFeedToken` at the end of `Runtime`; `loadClientFeedURL()` and `clientFeedToken(clientFeedURL, updateFeedURL, updateFeedToken)`; the call after `loadUpdateSettings()` in `LoadRuntime` and the two lines in its returned literal.

**Task 3. The list on the page.** Commit `feat(1k5ntztyun5): list the client releases on Client versions`.
- Test first (new `internal/web/client_versions_listed_test.go`): the helpers (`listedFeed`, `newListedFeed`, `listedEntry`, `listedBody`, `newListedFixture`, `listedSection`, `listedRow`) and `TestClientVersionsListsRecentReleasesWithTagDateAndChecksum`. This file must keep building against a server without the list: it reaches the new handler methods only through the optional interface in `newListedFixture`, and imports no new package. RED: "the page has no Client releases section".
- New `internal/web/client_release_list.go`: the alias `clientReleaseCache = clientfeed.Cache`, `clientVersionsListed`, `clientVersionsList`, `SetClientReleaseFeed(feedURL, token string, client *http.Client)`, `RefreshClientReleases(ctx) error`, `RunClientReleaseRefresh(ctx)`, and `clientReleaseList(approved []clientupdate.ReleaseRow) clientVersionsList` (it reads the cache's state and never calls the list).
- `internal/web/handler.go`: **one line**, the field `clientReleases *clientReleaseCache` right after `clientUpdates` (`:126`), with no trailing comment (a comment there makes gofmt re-align the line above).
- `internal/web/client_versions.go`: the field `List clientVersionsList` on `clientVersionsPage`; `List: handler.clientReleaseList(overview.Releases)` where the page is built (`:228`); the section's heading, intro and table in the template, before `<section id="approve"` (`:296`), with every row's last cell empty for now.

**Task 4. Approve with one click, and the row states.** Commit `feat(1k5ntztyun5): approve a listed client release with one click`.
- Tests first: `TestClientVersionsApprovesAListedReleaseInOneClick` (AC file) and, in a new `internal/web/client_versions_listed_support_test.go`, `TestClientVersionsWarnsWhenAnApprovedChecksumDiffersFromTheList` and `TestClientVersionsListIsTheSameForEveryWorkspaceButApprovalIsNot`. RED: "row form or button".
- Template: the last cell's three branches (the form with the four hidden fields and the "Approve <tag>" button; "Approved"; the red "different SHA-256" sentence). `clientReleaseList` already sets the state.

**Task 5. When the list cannot be read.** Commit `feat(1k5ntztyun5): say why the client release list is missing`.
- Tests first: `TestClientVersionsByHandStillWorksWhenTheListCannotBeReached`, `TestClientVersionsSaysWhichTokenIsMissingWhenTheListIsPrivate` (AC file); `TestClientVersionsKeepsTheLastListWhenAReReadFailsAndNeverReadsOnAPageView`, `TestClientVersionsListStatesBeforeAndWithoutReleases` (support file). RED: "an unreachable list is not explained", "a private list is not explained".
- Template: the three paragraphs for a failed read, "has no client release with a SHA-256 yet", "has not been read yet. Reload this page in a moment.", and the small "By hand…" line under "Approve a version" (only when the server has a list).

**Task 6. One message per wrong field (Q4 A).** Commit `feat(1k5ntztyun5): explain a wrong release tag on Client versions`.
- Test first: `TestClientVersionsExplainsAWrongTagAndAWrongChecksumTogether`. RED: "want tag message true and checksum message true".
- `client_versions.go:120-124`: collect the tag sentence (`!clientupdate.ValidVersion(value("version"))`) and the checksum sentence, and render them joined by a space; nothing else in the `approve` case changes. `TestClientVersionsPageFormsWithPostgres` (existing) stays green unchanged.

**Task 7. Start it with the server.** Commit `feat(1k5ntztyun5): read the client release list at startup`.
- `cmd/control-plane/main.go`: after `application.SetClientUpdates(repository)` (`:248`) add `application.SetClientReleaseFeed(runtimeConfig.ClientFeedURL, runtimeConfig.ClientFeedToken, nil)`; after `go updateReconciler.Run(ctx)` (`:417`) add `go application.RunClientReleaseRefresh(ctx)`.
- `.env.example`: a new four-line block **at the end of the file** (after `:48`, one blank line first), so it meets no line the sibling `1k5ntztyukt` edits (`:36-40`): three comment lines ("Optional client release list shown on Client versions (internal/clientupdate/README.md)."; same answer shape as the update feed, HTTPS only; read with `LEORNA_UPDATE_FEED_TOKEN` only when both addresses are on the same host) and `# LEORNA_CLIENT_FEED_URL=https://api.github.com/repos/LeornaAI/leorna-client/releases?per_page=30`.
- Proof: the real-binary runs of Task 9 (no unit test starts `main`).

**Task 8. Mutants** (`mutation-testing-discipline`; every run under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 …`). Each is killed by the named test, then restored:
- reader: offer a draft; skip the tag check; accept an empty or non-`sha256:` digest; ignore the file's state; take the first file's digest instead of `leorna-client.exe`'s (first AC test: the row's checksum; second: the stored one); reverse the order; drop the cap (`TestParseOffersAtMostTenNewestFirst`); follow redirects (`TestSourceSendsTheTokenOnlyToTheListAndNeverFollowsRedirects`); map 404 to a plain failure (fourth AC test); a failed re-read clears the list (`TestCacheKeepsTheLastGoodListWhenARereadFails`).
- settings: always hand the Updates token to the client list; compare host names without the port (`TestLoadRuntimeClientFeedSettings`).
- page: every row "new" (second AC test: the form is still there after approving); "differs" shown as approved (`…DiffersFromTheList`); drop or swap the hidden `sha256` field (second AC test); token paragraph always (third AC test) and never (fourth); read the list inside the page handler (`…NeverReadsOnAPageView`); state taken from another workspace's approvals (`…ApprovalIsNot`).
- by-hand: drop the tag check; keep only the first sentence (fifth AC test).

**Task 9. Local copy and pictures.** Two helper files from the planner's folder, proven: `e2e/e2e.sh` (starts the real binary in dev mode with its own database, no auto setup, a bare PATH) and `e2e/feed/main.go` (a local TLS fake of the list that writes its self-signed certificate to a file; the server trusts it through `SSL_CERT_FILE`, and is pointed at it with `LEORNA_CLIENT_FEED_URL`). Four local servers from the story head, in scratch with short paths (`~/.cache/un5b/…`): the fake serving `testdata/client-releases-2026-12-14.json`; the fake answering 404; a closed port; and the base binary for the before side. Pictures with Playwright (`playwright` skill; `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`), signing in through the sign-in page: `ac1-client-releases-list.png`, `ac2-approved-with-one-click.png`, `ac3-offline-by-hand.png`, `ac4-needs-token.png`, `ac5-two-messages.png`, and `base-client-versions.png`, into `~/.hermes/plans/leorna/evidence/1k5ntztyun5/builder/`. **The Approved versions table shows the approver's email**: mask that column in every picture that includes the table (Playwright's `mask` on `#releases td:nth-child(4)`), or frame the picture above it. Look at every picture: page content only, no address bar, no banner or label added, no id, token or email. Also write the live steps (L1 to L4 below) as one Playwright script that takes the server's address from a variable, and rehearse it against the local copies only.

**Task 10. Checks (tests now, gates later).** The five AC tests, the four support tests and the two existing page tests by exact name with `-v -count=1`, read per test; `go test -race -count=1 -timeout 45m ./internal/web/ ./internal/clientfeed/ ./internal/config/ ./internal/clientupdate/ ./cmd/control-plane/` (the time limit matters: with the race detector on the loaded desktop the `internal/web` package ran past Go's 10-minute default in the planner's first run, which ended in "panic: test timed out" with no failed test, `packages-proto-race-timeout.log`); `gofmt -l`, `go vet` and `golangci-lint run` on those packages; `LEORNA_CLIENT_RELEASES_SAMPLE=<a fresh gh answer> go test -v -run '^TestParseRealAnswerFromFile$' ./internal/clientfeed/`. `git diff --name-only 819993e...HEAD` lists no `.github/` path, no migration, no `contracts/` file and nothing under `internal/update/` except `README.md`. No full `make check`, no `delivery/stories.json`, no live check, no push: those belong to the combine and after. Stop at `ready-for-review` with `git diff --stat 819993e...HEAD`. Remove the own container and scratch servers.

**Task 11. Docs & records (last).** Commit `docs(1k5ntztyun5): the client release list`.
- `internal/clientupdate/README.md`: the rule at `:21-22` (approve a listed release with one click, or paste the line by hand); a new section "Release list" (what is listed and left out, the 15-minute read, the two settings, the same-host token rule, a list on another host is read without a token, the page never reads the list, the failure sentences); the **Trust limit** paragraph gains the text under "Trust, said plainly" above; the Endpoints line for the page; the new test names under Tests.
- `internal/web/README.md:82-96` (section "Client versions"): the "Client releases" section, its three row states and markers `data-listed` / `data-listed-state`, that its button posts the existing `approve` fields, the two by-hand messages.
- `docs/deploy/release-pipeline.md:204-211` ("Rolling a client release out to engineers"): approve the release from the list on Client versions (the server needs the token while the releases are private) or paste the line by hand; delete "The control plane never reads GitHub".
- `internal/update/README.md`: one new bullet at the **end of "Security boundary"** (after `:66`): "The feed token has one more reader: the client release list on Client versions is read with it when that list is on the same host as the feed (`internal/clientupdate/README.md`)." Not in the Settings row at `:15` and not after Discovery, which the sibling `1k5ntztyukt` rewrites: see Overlap.
- `delivery/stories.json`: **not touched on this branch.** One entry for `1k5ntztyun5` ("Admins can approve the current client version without copying its tag and checksum from GitHub") is appended on the combined branch with the combined PR's number, by the PR finisher, with the five siblings' entries.
- Hand-over drafts (finisher, after the combined head is accepted; never pushed or posted unasked): this story's part of the combined PR text (with security notes: a new outbound read, the token rule, the trust paragraph; no migration; rollback = revert), the review prompt, and the closing comment below.
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/clientfeed/clientfeed.go` (new), `internal/web/client_release_list.go` (new), `internal/web/client_versions.go`, `internal/web/handler.go` (one line), `internal/config/runtime.go`, `cmd/control-plane/main.go` (two lines and a comment), `.env.example`.
Tests: `internal/clientfeed/clientfeed_test.go` (new), `internal/clientfeed/testdata/client-releases-2026-12-14.json` (new), `internal/web/client_versions_listed_test.go` (new, the five AC tests), `internal/web/client_versions_listed_support_test.go` (new), `internal/config/runtime_test.go` (one test appended).
Docs: `internal/clientupdate/README.md`, `internal/web/README.md` (one section), `docs/deploy/release-pipeline.md` (one paragraph), `internal/update/README.md` (one bullet). On the combined branch only: `delivery/stories.json`.
Not touched: `internal/update/*.go`, `internal/web/control_plane_update.go`, `internal/web/admin_ui.go` and shared CSS, the admin home and setup templates in `handler.go`/`setup.go`, the store, migrations, `contracts/`, `.github/`, the installer and launcher code, the client repo, `deploy/local/`.

## Pipeline and timing (Justin's rule)

Full pipeline. The builder builds test-first on its own branch (tests are part of the build) and stops at `ready-for-review`. **No review, verifier, auditor or live check runs for this story until the previous batch's PR (`feat/1k5ntztyuna-sprint12-batch2-admin-polish`) has merged and the six stories are combined into one branch.** Then: the combine agent's full gates once (`make check` plus CI's extra steps) → this story's reviewer on the combined head, fix loop until `MOVE ON` → one redeploy of the combined head to the Sprint 12 server (route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md`, one round of Justin's installer clicks) → verifier, then blind auditor, each running the local checks and the live checks below → `ac-check.sh` → the live click-through agents.

## Live checks (run by agents after the combine; the planner contacted no server)

**When:** after the six are combined, the combined head is reviewed clean, and it is redeployed to Justin's Sprint 12 server with route (a). The verifier runs them, then the blind auditor runs them again on its own. This story changes server code only, so route (a), which rebuilds the server image, exercises all of it.

**Rules:** the address is read from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable and never printed; runs are wrapped in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock`; sign in only through the server's own sign-in page and sign out at the end; before the first check prove `git merge-base --is-ancestor <this story's head> <combined commit>` and that the deploy record lists that combined commit. Never the shared DEV server, Christian's or Yan's. Agents delete nothing in the cloud and never set a token. Pictures are page content only: no address bar, no id, token or email (mask the Approved column), no banner.

**First, read which state the server is in** (L1's page tells): the section shows the token paragraph (expected: the server has no token), or it shows rows (someone set a token: Q5 B). Both are valid; the report says which was found.

| # | For | Steps on the Sprint 12 server | Expected | Picture |
|---|---|---|---|---|
| L1 | criterion 4 | Sign in → admin home → click "Client versions" (if the section says "has not been read yet", reload after 5 seconds, up to 6 times) | Section "Client releases" says the list is not readable without an access token, names `LEORNA_UPDATE_FEED_TOKEN`, and says a version can still be typed; the by-hand form is there. (If it shows rows instead, note it and run L4.) | `live/l1-client-releases-needs-token.png` |
| L2 | criterion 3 (the by-hand part) | Note first whether `v0.2.0` is already under Approved versions. Under "Approve a version" type `v0.2.0` and the line of that release's `leorna-client.exe.sha256` (read it with `gh release download v0.2.0 -R LeornaAI/leorna-client -p leorna-client.exe.sha256`; it starts `df311ac2`), leave the link blank, press "Approve version" | The page comes back with `v0.2.0` and that checksum under Approved versions and no red line | `live/l2-approved-by-hand.png` |
| L3 | criterion 5 | Type `latest` and `not-a-checksum`, press "Approve version" | One red line with both sentences (the tag one and the checksum one); both boxes still hold what was typed; Approved versions unchanged | `live/l3-two-messages.png` |
| L4 | criteria 1 and 2, **only when L1 showed rows** | Compare the rows with `gh api 'repos/LeornaAI/leorna-client/releases?per_page=30'` (tags, dates, the `leorna-client.exe` digests); press "Approve <tag>" on the newest release that is not approved | Same tags and checksums as GitHub, betas marked, no `client-edge`; after the click that row says "Approved" and the tag is under Approved versions | `live/l4-list-and-one-click.png` |

**Old-code side, without an extra visit:** the deployer's before/after probe (one signed-in `GET` of the page, yes/no only) records `client_releases_section` false → true across the redeploy; today's server runs code without this story.
**To undo:** press "Remove" on each version the agent itself approved (L2's `v0.2.0` only if it was not approved before; L4's tag), and check the row is gone. Approving values that were already approved changes nothing, and then there is nothing to remove. Never pin or start a rollout (a pinned version cannot be removed and would reach real clients). L1 and L3 write nothing.
**If L1 shows neither the token paragraph nor rows** (for example "has not been read yet" after a reload a minute later, or a different reason): report the sentence shown; "could not be reached" would mean the server has no way out to GitHub, a new fact for Justin, not something to patch around.

## Overlap with the five sibling stories and with `819993e`

- **`1k5ntztyukt` (Updates cannot read the release feed; its plan was read, `1k5ntztyukt-updates-feed-token.md`):** the closest sibling. Its source files are `internal/update/feed.go`, `internal/update/service.go` and `internal/web/control_plane_update.go`; this story edits **none** of them, and that story edits neither `internal/config/runtime.go` nor `cmd/control-plane/main.go`. Its plan asks whether this story reuses its reader (`update.NewGitHubSource`, `*update.FeedError`, `update.Cache`) or pins one of its sentences: **no**. This story's reader is its own package with its own sentences about "the release list" (that story's are about "the release feed"), so its rewording of `statusError` changes nothing here. That plan's check `git grep -n "not readable without"` will find this story's own sentence "The release list is not readable without an access token." in `internal/clientfeed/clientfeed.go` and its tests: that hit is expected and not a dependency.
  - **Shared doc files, placed apart on purpose:** `.env.example` (that story adds a comment line inside `:36-40`; this story adds a block at the end of the file) and `internal/update/README.md` (that story rewrites the token row at `:15`, adds a section after Discovery and a Tests line; this story adds one bullet at the end of "Security boundary", after `:66`). No shared hunk is expected. That plan says those two files are "only this story"; with this plan they are shared, without a conflict.
  - **One thing to check at the combine:** both pages name the same setting, `LEORNA_UPDATE_FEED_TOKEN`, and say the same about who sets it (there: "Whoever runs this server sets it", with where and the redeploy; here: "Ask the person who runs this server to set it", and "the Updates page uses the same token"). If that story's setting name or advice changes in its review rounds, this page's token paragraph in `client_versions.go` and `TestClientVersionsSaysWhichTokenIsMissingWhenTheListIsPrivate` must follow: the combine agent greps both pages' templates for the setting's name and stops on a difference.
- **`1k5ntztyunh` (admin home grouped) and `1k5ntztyn18` (find Continue setup):** both edit the admin home in `internal/web/handler.go` (`adminTemplate`, about `:880-890`). This story's only line in that file is one struct field after `:126`; no shared hunk. The home's link text "Client versions" and its address are unchanged, and this story's live steps find the page by that link's name, wherever it is grouped.
- **`1k5ntztyn1a` (change history filters):** `internal/web/audit.go`. This story writes the same audit record as today (`client_release.approve`, target `client-versions`) and adds no new action or target, so nothing new appears in that story's filters; that plan names the one-click approval as "Approved a client version" under Client versions, which is this record.
- **`1k5ntztyn19` (database paths):** `internal/web/setup.go`. Nothing in common.
- **`cmd/control-plane/main.go` and `internal/config/runtime.go` (+ its test):** two inserted lines in `main.go` (`:248`, `:417`); in `runtime.go` a constant after `:24`, two fields at the end of `Runtime`, one call after `loadUpdateSettings()`'s, two lines at the end of the returned literal and two new functions; no existing line changes. None of the five sibling plans (all read, 2026-12-13 late evening) lists either file as touched.
- **All six:** `internal/web/README.md` (this story: the "Client versions" section, `:82-96`, in place) and `delivery/stories.json` (left to the combined branch).
- **Package `web` test names:** every helper this story adds starts with `listed…`/`newListed…`; test files are new.
- **`819993e`'s own work:** it does not touch any file this story edits. The fixtures used (`newPackFixture`, `newClientUpdateFixture`, `getClientVersions`, `postClientVersions`, `versionsForm`, `rowFor`) are the same on `e47f61c` and `819993e`.
- **Suggested merge order for the combine:** any position works for this story; no shared hunk is expected with any sibling. One preference only: merge **`1k5ntztyun5` and `1k5ntztyukt` back to back** (either first), so the token wording on the two pages is compared once with both in view. The sibling plans propose different overall orders (home stories first, or own-page stories first); none of them constrains this story. Merges, never rebases. Right after the combine: this story's five AC tests and four support tests by name, `go test ./internal/clientfeed/ ./internal/config/`, and one start of the combined binary to see the page (Task 9's script).

## Choices and assumptions

- The checksum comes from the `digest` GitHub's list gives for `leorna-client.exe` (one request for everything), not from downloading each `.sha256` file. The two were compared for `v0.2.0` and are equal. A release whose file has no digest is not listed.
- Newest first by publication time, at most 10. Betas are listed and marked (Q3).
- The button approves with the default download link (the GitHub release file), as a blank link does today. A different link is still a by-hand approval.
- The list is in memory only: after a restart it is read again within seconds; a page opened in that moment says "has not been read yet".
- The page names a server setting (`LEORNA_UPDATE_FEED_TOKEN`). An admin who does not run the server is told to ask the person who does. The token paragraph describes the built-in GitHub list; a list moved to another host with its own sign-in is not supported (the README says so).
- No "Check now" button (Q2) and no per-read log line beyond one per new failure reason.
- The reader repeats about 60 lines of the Updates reader's HTTP handling instead of sharing them, so the sibling bug can change that file freely; sharing is a follow-up (Other things found, 4).
- `SetClientReleaseFeed` takes plain values (address, token, HTTP client), which is also what lets the AC test file build and fail properly on the base.

## Risks

- **On the Sprint 12 server the list itself will not show** unless a token is set (Q5). The headline of the card is then proven by tests, by the real binary against the recorded real answer, and by today's real answer parsed by the reader, and live only if Q5 B.
- **GitHub's `digest` field.** Every current client release has it. If GitHub's answer ever lacks it, the page says "no client release with a SHA-256 yet" and the by-hand form still works; `TestParseRealAnswerFromFile` is the check to rerun.
- **The server calls out at startup and every 15 minutes**, in every environment (also dev runs and the client repo's end-to-end tests, which start this binary): one small GET in the background, 10 s at most, like the Updates feed does already. Without a token against the private repository that is a 404 every 15 minutes.
- **Tests that silently skip.** All page tests need Postgres; a run without the container passes by skipping. Every role runs them `-v` and reads PASS.
- **An email in a picture.** The Approved versions table shows the approver; the pictures mask or avoid it (Task 9).
- **The token's name is shared with the sibling bug** (Overlap): a rename there must reach this page's text.
- **A stale list on release day:** up to 15 minutes; the by-hand form covers it (Q2).

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the token rule and the reader's filters are guards), `security-best-practices` (a new outbound read with a token; untrusted list content on an admin page), `multi-tenant-auth-management` (one list for all workspaces, approval per workspace), `ux-frontend-workbench` (wording and the row states), `playwright` for the pictures. Reviewers: `requesting-code-review`, `code-review-practice`, plus the two security specialists. Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
Not needed: `backend-data-migrations` (no migration) and `api-contract-drift-guard` (the OpenAPI contract and the `approve` form's fields are untouched). Those two are the only ones named here with a "Mandatory Validation and Agent Defect Loop", and neither is loaded.

## Evidence

Folder `~/.hermes/plans/leorna/evidence/1k5ntztyun5/`: `planner/` (the proofs above), `builder/` (one picture per criterion, `base-client-versions.png`, logs and their captures), then `review-<n>/`, `verifier/`, `auditor/`, `live/` as the pipeline writes them. One screenshot per criterion, named in the Verify lines; page content only.

## Done bar

Every criterion accepted on one reviewed head of the combined branch, each with its test and picture; `make check` green on the combined head; the combined PR's CI green; `delivery/stories.json` holds the `1k5ntztyun5` entry with that PR's number; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyun5` passes (`delivery/README.md`); L1 to L3 (and L4 when the server can read the list) run on the redeployed Sprint 12 server by the verifier and by the auditor, and what they approved is removed again; the closing comment drafted. Nothing pushed or posted until Justin says so; the comment is posted only after the merge and "post".

Closing comment draft (`clickup-evidence.md` format; the finisher fills the brackets):
```
✅ Merged and done — Admins can approve the current client version without copying its tag and checksum from GitHub (1k5ntztyun5)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): Client versions now lists the newest client releases with tag, date and SHA-256, each with one Approve button. When the server cannot read the list, the page says why and which setting is missing, and typing by hand still works. A wrong tag and a wrong checksum each get their own message.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| The page lists the releases newest first with tag, date and SHA-256 | TestClientVersionsListsRecentReleasesWithTagDateAndChecksum + ac1-client-releases-list.png | ✅ |
| One "Approve <tag>" button approves a listed release | TestClientVersionsApprovesAListedReleaseInOneClick + ac2-approved-with-one-click.png | ✅ |
| Offline: the page says so and typing by hand still approves | TestClientVersionsByHandStillWorksWhenTheListCannotBeReached + ac3-offline-by-hand.png | ✅ |
| Private list, no token: the page names the missing setting | TestClientVersionsSaysWhichTokenIsMissingWhenTheListIsPrivate + ac4-needs-token.png | ✅ |
| A wrong tag and a wrong checksum each get a message | TestClientVersionsExplainsAWrongTagAndAWrongChecksumTogether + ac5-two-messages.png | ✅ |
- Gates on <sha7>: make check ✅ (gates-<sha7>.png)
- CI on merge: <checks> — <Actions run URL>
- Live run (<date>, Justin's Sprint 12 server from the 2026-12-09 install, redeployed with the combined build): <the state found: the page named the missing token | the list showed>; v0.2.0 approved by hand and removed again; the two messages seen — screenshots attached.

NOT VERIFIED
- <"The list and the one-click button were not seen on the live server: it has no GitHub token. They were checked by their tests and on a local copy with GitHub's recorded answer." | "nothing left">
```

## Other things found (not folded in)

1. **A one-click (or blank-link) approval points clients at a file they cannot download.** The default link is the GitHub release file (`internal/clientupdate/clientupdate.go:136-138`), and the client repository is private, so an engineer's client gets no file without a GitHub sign-in (`docs/deploy/release-pipeline.md:209-211` says so). Pinning such a version makes every client report `download_failed`. Existing behaviour, not made by this story, but the button makes that approval easier to reach. Medium to high; a product decision (public release files, or a download through the control plane).
2. **A hand-set token may not survive a redeploy.** The installer sets no feed token, and its resume run sets the container's settings again (`sprint12-redeploy-recipe.md`: "new image + env + secret env"). Read, not tried. It belongs with `1k5ntztyukt`. Medium.
3. **The back link says "Admin workspace"** on this page and twelve others (`git grep -c '>Admin workspace<' 819993e -- internal/web`), while batch 2 renamed the home's header to "Admin console". Low, wording.
4. **Two readers of GitHub's release list** (`internal/update/feed.go` and the new `internal/clientfeed`) repeat about 60 lines of request and status handling. Share one fetcher once the sibling bug has landed. Low.
5. **Sideways scroll at 420 px on Client versions** (already in `evidence/sprint12-batch2/follow-ups.md`); the new table has the same 64-character column as the existing one and wraps the same way. Low.

## Skill lessons

1. `implementation-planning`: an AC test file can be made to **build and fail with real per-test lines on the base even for a brand-new feature**, by giving the new wiring method plain parameter types and calling it through an optional interface (`any(handler).(interface{ SetX(string, string, *http.Client); RefreshX(context.Context) error })`), and by importing no new package in that file. A test file that imports a package the base lacks ends in Go's `[setup failed]`, which `ac-check.sh` counts as "never ran" (`never_re`), not as an old-code failure. Evidence: `red-base-819993e.log` (five `--- FAIL` lines on `819993e`), `ac-check.sh:126-127`.
2. `leorna` (control-plane notes): GitHub's Releases API gives each release file a `digest: "sha256:…"`, equal to the release's own `.sha256` file (compared for client `v0.2.0`), so a release's checksum needs no second download. Evidence: `real-answer-parse.log`, the planner's `gh` reads of 2026-12-14.
3. `leorna` (control-plane notes): a real local binary can be pointed at a fake HTTPS service without code changes: a tiny Go TLS server writes its self-signed certificate to a file and the binary is started with `SSL_CERT_FILE=<that file>` (Go on Linux then trusts only it). Evidence: `e2e/e2e.sh`, `e2e/feed/main.go`, `e2e/run-proto-list/result.txt`.
