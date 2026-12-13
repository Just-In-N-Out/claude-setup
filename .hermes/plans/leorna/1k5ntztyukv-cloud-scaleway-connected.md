# Cloud providers: show Scaleway as connected after the installer used it, and give connect steps that exist

Card: [Bug: Cloud providers offers "Connect" for Scaleway after the installer used it, and its instructions name an option the installer does not have](https://app.clickup.com/t/1k5ntztyukv) (Sprint 11 hunt finding F-011, page `/admin/cloud`). The card has no acceptance criteria and no comments.
Repo: `leorna-control-plane` only. Planned 2026-12-13 on **`8d014ca4c010f9cacb804ffa130bc95afc647cb5`** (branch `feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown`; = main `9851218` + the small admin fixes and teardown stories, not merged yet). The bug is still there on `8d014ca`: reproduced, see Root cause.
One of five admin-console stories planned at the same time (`1k5ntztyuna`, `1k5ntztyuny`, `1k5ntztyunw`, `1k5ntztyun2`, `1k5ntztyukv`): five branches, then one combined branch and one PR. This plan covers `1k5ntztyukv` only.
Plan only: nothing built in the repo, no branch, no ClickUp write, no server contacted. The planner ran the three AC tests and a prototype of the fix in scratch copies of `8d014ca` (files in `~/.hermes/plans/leorna/evidence/1k5ntztyukv/planner/`).

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. The card allows two results: "Scaleway shown as connected", or "a connect flow that works from the console". Which one?**
- A ⭐ Show it as Connected and fix the instructions
- B Also build a connect form in the console (own card)

B means typing or pasting a cloud key into the console, which the page was built to avoid (`internal/web/README.md:131-132`: "no API-key paste"). It is a feature, not this bug.

**Q2. What does the connect page say on a server where Scaleway is not connected?** (Never an installer install after sign-in; only a server someone runs by hand.)
- A ⭐ The real steps: installer does it; own server: 3 steps
- B One line: "ask the person who runs this server"
- C No steps page: the tile just says "Not connected"

**Q3. The setup page's database step has a similar sentence** ("run the Leorna launcher to link your Scaleway account", `internal/web/setup.go:482`). It is the setup story's page (`1k5ntztyunw`), and its link leads to the page this story fixes.
- A ⭐ Leave it; its link now lands on the right steps
- B Shorten that one sentence here too (1 line, shared file)

**Q4. The page's first line says "…managed databases for your tenant"** (`internal/web/cloud.go:104`; the admin-home story's planner found it too and left it to this story).
- A ⭐ Change "tenant" to "workspace" here (one word)
- B Leave it for a follow-up

## Playback

After Leorna is installed into a Scaleway project with the installer, the admin opens Cloud providers and sees a "Connect" button on Scaleway, as if nothing were connected. Pressing it opens a page that says to run the launcher and choose "Connect scaleway". The installer has no such choice. Wanted: the page shows Scaleway as connected, because the installer already gave the server its Scaleway key, and the instructions page names only steps that exist.

## Acceptance criteria (all proposed: the card has none)

- AC1 (proposed): After an install with the installer (the server holds the installer's Scaleway credential for the workspace) and an administrator's sign-in, the Cloud providers page shows the Scaleway tile as "Connected" with its region and without a Connect link, shows no key or project id, and leaves the tile of a workspace that has no credential, and the three "coming soon" tiles, as before — test `TestCloudProvidersShowsScalewayConnectedAfterInstall`
  Verify: Postgres test in `internal/web` (real store; sign-in through the real `/dev/login` route with the credential loader wired as `cmd/control-plane/main.go:286-297` wires it; then `GET /admin/cloud`). Browser, local copy started the way the installer starts the server (dev mode, auto setup, a sealed fake credential in `LEORNA_BOOTSTRAP_CREDENTIAL_B64`): sign in, open the admin home, click "Cloud providers"; expect "Connected" on the Scaleway tile and no Connect button there; screenshot `ac1-cloud-connected.png`. **Live server** (L1 below): the same clicks. On the base the same steps show the Connect button.
- AC2 (proposed): For that connected workspace the connect page (`/admin/cloud/scaleway/connect`) says "Scaleway is connected", gives no connect steps and shows no key or project id, and a workspace with no credential does not get that message — test `TestConnectPageSaysAlreadyConnectedAfterInstall`
  Verify: Postgres test (same sign-in as above, then `GET /admin/cloud/scaleway/connect`; a second workspace's admin reads the same address). Browser, local copy: type that path after the server's address (no link leads there once connected); expect the heading "Scaleway is connected" and a link back; screenshot `ac2-connect-page-connected.png`. **Live server** (L2 below): the same. On the base the page shows the launcher instructions.
- AC3 (proposed): For a workspace that is not connected, the connect page no longer tells the admin to choose "Connect scaleway" in the launcher: it says Scaleway is not connected, says the installer connects it during the install, names the real steps for a server run by hand, and every command, setting and file it names exists in the repository's launcher files (`launch.bat`, `launch.env.example`, `cmd/launcher/README.md`), and the page still has no form — test `TestConnectPageNamesOnlyStepsThatExist`
  Verify: Postgres test (an admin with no credential reads the page; every `<code>…</code>` text on it must be found in those three files). Browser, local copy started with no credential: Cloud providers → click "Connect" on Scaleway; expect the two cases ("Installed with the Leorna installer?", "Running the server yourself?") and no "choose"; screenshot `ac3-connect-page-steps.png`. No live check: the live server is connected, and making it not connected would mean deleting its stored key, which agents never do.

No `(live)` AC: an agent can run every check. Justin's part is the one round of installer clicks for the combined redeploy (shared by the five stories) and every delete.

## Root cause (file:line on `8d014ca`; reproduced, not only read)

1. **The page never looks at what is stored.** `internal/web/cloud.go:32-41` builds each tile from the provider list only, and the template (`cloud.go:111-112`) shows the Connect link whenever the provider can be connected at all (`CanConnect: provider.Capabilities().Authenticate`). Nothing on the page reads the workspace's stored credential.
2. **The credential is there after an install.** The installer seals a Scaleway key and hands it to the server (`internal/launcher/installer_secrets.go:45-47`, `internal/installer/orchestrator/steps.go:175`: `LEORNA_BOOTSTRAP_CREDENTIAL_B64`). The server stores it for the workspace when its administrator signs in (`cmd/control-plane/main.go:275-297`, `internal/web/handler.go:484-490`, `internal/store/postgres/bootstrap_credentials.go:26-30`, table `cloud_credentials`). The setup wizard already treats that row as "connected" (`internal/web/setup.go:95`).
3. **The instructions were never true for the installer.** `internal/web/cloud_connect_form.go:57-58` is fixed text: "Run the Leorna launcher on your machine and choose "Connect {{.Provider}}"". The installer's pages have no such choice (`git grep -i connect 8d014ca -- internal/launcher/ui_installer.go internal/launcher/ui.go` finds only "Connect a cloud platform to get started" and the client-domain hint). The page also prints the raw path value ("Connect scaleway") and answers for any value (`/admin/cloud/aws/connect` shows the same Scaleway text).

**Proof (planner, scratch copies of `8d014ca`, own Postgres container, since removed):**
- The three AC tests fail on the base for the bug's own reason: `red-base-8d014ca.log` ("…the Scaleway tile should say Connected", "…should say Scaleway is connected", "…still names a launcher option that does not exist"). With the prototype they pass: `green-proto-acs.log`.
- The real binary, started as the installer starts it (dev mode, auto setup, sealed fake credential): base → Connect link yes, "Connected" no, the "choose "Connect" text yes (`e2e/base-installer.txt`); prototype → "Connected" yes, Connect link no, "Scaleway is connected" yes, fake key id and project id not on the page (`e2e/head-installer.txt`); prototype with no credential → the steps page (`e2e/head-nocred.txt`).
- Whole `./internal/web` package: base passes everything but the three new tests (`web-base.log`); prototype passes all (`web-head.log`, 480 s on the loaded desktop).

Not a schema, API or auth change: one more read of an existing tenant-scoped row on two admin-only pages (`handler.go:379`, `:381`, both behind `requireAdmin`). No migration, no OpenAPI edit, no new route.

## The fix

1. **Tile.** `cloudTiles` asks, for each provider that can be connected, whether the signed-in workspace has a stored credential (`GetCloudCredential`, the same read the setup wizard uses, through the already-wired `handler.setupStore`). Yes → the tile says "✓ Connected", "Leorna is linked to this Scaleway account (region fr-par). Nothing more to do here.", and has no Connect link. No → the Connect link, as today. A store error → the page fails with the usual 500 answer; it never falls back to "Connect".
2. **Connect page.** It looks the provider up. Unknown, or not connectable yet (AWS, Google Cloud, Azure) → back to Cloud providers (303), no page. Connected → "Scaleway is connected … nothing to do here" and a link back. Not connected → the real steps (Q2 A), with the provider's display name ("Scaleway", not "scaleway").
3. **One word (Q4 A).** "for your tenant" → "for your workspace" on the page's first line.

Only the region is read for display; the key id, the sealed key and the project id are never put in the page data.

Page text, not connected (final wording; AC3's test pins the parts in bold):
> **Connect Scaleway**
> **Scaleway is not connected** on this server yet. It cannot be connected from this page.
> **Installed with the Leorna installer?** The **installer** connects Scaleway while it installs. There is no separate step to choose. If this page still says not connected, sign out, sign in again and open cloud providers.
> **Running the server yourself?** The person who runs it connects Scaleway: they run **`launch.bat launcher`**, sign in to Scaleway in the browser it opens, and start the server with **`LEORNA_BOOTSTRAP_CREDENTIAL_FILE`** set to the file it writes. The full steps are in `cmd/launcher/README.md`.
> When it is connected, cloud providers shows Scaleway as Connected.

Each claim is true on `8d014ca`: the sign-in load (`handler.go:484-490`), `launch.bat launcher` (`launch.bat`, label `:launchercmd`, runs `go run ./cmd/launcher --out …`), the setting (`launch.env.example:50`, `cmd/control-plane/bootstrap.go:23`), the README (`cmd/launcher/README.md:15-16`).

## Pipeline and timing (Justin's rule, 2026-12-13)

Full pipeline. The builder builds test-first on its own branch and stops at `ready-for-review`. **No review, verifier, auditor or live check runs for this story until the current combined PR (`feat/1k5ntztyukj-1k5ntztyx6q-admin-fixes-teardown`) has merged and the five stories are combined into one branch.** Then: review loop on the combined head until clean → one redeploy of the combined head to the Sprint 12 server (route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md`, one round of Justin's installer clicks) → verifier, then blind auditor, each running the local checks and the live checks below → `ac-check.sh`.

## Tasks (in order; test first; see each RED fail for the reason named)

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna-control-plane-workflow.md` (Postgres test container) and `leorna/references/gates.md`. Forecast: 60 to 90 minutes of work plus one `make check` (15 to 25 minutes on the desktop).

Proven files to start from (planner's scratch, byte-checked by the runs above): `~/.hermes/plans/leorna/evidence/1k5ntztyukv/planner/cloud_connected_test.go` (the three AC tests and their helpers) and `prototype.patch` (the two source files and the one existing test line; `git apply --check` it on the worktree first). The builder may apply them as they are; it still proves each RED before each GREEN, in the order below.

**Task 0. Worktree.** `git -C ~/Leorna/leorna-control-plane worktree add -b feat/1k5ntztyukv-cloud-scaleway-connected ~/Leorna/1k5ntztyukv-cloud-scaleway-connected 8d014ca4c010f9cacb804ffa130bc95afc647cb5`. The base is that commit even if the admin-fixes branch has moved since (say so in the report if it has). Never work in `~/Leorna/sprint12-combined-ukj-x6q`. Start an own Postgres container (`postgres:18.6-alpine3.23`, database name ending `_test`, random loopback port, `--memory 768m`, own name such as `ukv-b-pg`; never `leorna-test-pg` or a sibling's). All three AC tests skip without `LEORNA_TEST_DATABASE_URL`: every run of them is `-v` and must show PASS or FAIL, never SKIP. Toolchain: `~/.local/leorna-toolchain/go1.27.5/bin` first on PATH, `GOTOOLCHAIN=local`.

**Task 1. The tile.** Commit `feat(1k5ntztyukv): show Scaleway as connected on Cloud providers`.
- Test (new file `internal/web/cloud_connected_test.go`): the helpers `newCloudConnectedFixture` (the Postgres pack fixture, with `scaleway.New()` registered on `handler.cloud` and `handler.SetSetup(nil, repository)`: the pack fixture's handler has an empty provider registry, so without this the page has no Scaleway tile), `cloudConnectedSignInAfterInstall` (`EnableDevLogin`, `SetBootstrapLoader` calling `repository.PutBootstrapCredential(…, "scaleway", …, "fr-par")`, then the existing `signInThroughDevLogin` of `setup_auto_test.go:144`), `cloudConnectedTile` (the Scaleway `<section class="tile">`), and `TestCloudProvidersShowsScalewayConnectedAfterInstall`. RED on the base: "after the installer's credential is stored the Scaleway tile should say Connected".
- `internal/web/cloud.go`: add `cloudConnection(ctx, tenantID, provider) (connected bool, region string, err error)`: `handler.setupStore == nil` → not connected; `store.ErrNotFound` → not connected; any other error → returned; found → `true` and the region. In `cloudTiles`, add `Connected bool` and `Region string` to `tileView`; for each registered provider with `CanConnect`, call it with `session.Principal.TenantID`; on error `handler.writeProblem(w, r, http.StatusInternalServerError, "CLOUD_STATE_FAILED", "The cloud page could not be loaded", err)` and return. Template: one CSS rule `.connected { margin: .75rem 0 .25rem; color: #70d6c7; font-weight: 800; }`, and the tile's action block becomes `{{if .Connected}}<p class="connected">✓ Connected</p><p class="meta">Leorna is linked to this {{.DisplayName}} account{{if .Region}} (region {{.Region}}){{end}}. Nothing more to do here.</p>{{else if .CanConnect}}…the Connect link, unchanged…{{else}}…the coming-soon button, unchanged…{{end}}`. The word "Connected" carries the state; the colour and the tick only repeat it.
- GREEN: the test above, plus `TestCloudTilesRendersRegisteredProviders` and `TestCloudTilesUnauthenticatedRedirects` (existing, unchanged).

**Task 2. The connect page.** Commit `feat(1k5ntztyukv): connect page says connected, or names steps that exist`.
- Tests (same file): `TestConnectPageSaysAlreadyConnectedAfterInstall` and `TestConnectPageNamesOnlyStepsThatExist`. RED on the base: "should say Scaleway is connected" and "still names a launcher option that does not exist".
- `internal/web/cloud_connect_form.go`: `cloudConnectPage` becomes `{Nonce, DisplayName string; Connected bool; Region string}` (the `Provider` field goes; `renderCloudConnect` has no other caller). `cloudConnectForm`: session from context (401 problem if missing, as `cloudTiles` does); `handler.cloud.Lookup(cloud.ProviderID(r.PathValue("provider")))`; on a lookup error or `!Capabilities().Authenticate` → `Cache-Control: no-store` and `http.Redirect(w, r, "/admin/cloud", http.StatusSeeOther)`; then `cloudConnection`; error → the same 500 problem as the tile page; then render. Template: title `Leorna — {{if .Connected}}{{.DisplayName}} is connected{{else}}Connect {{.DisplayName}}{{end}}`; one CSS rule `code { color: #eef6ff; }`; `<main>` holds the two branches exactly as in `prototype.patch` (the text under "The fix" above). Headers and CSP stay as they are.
- `internal/web/cloud_connect_form_test.go:48` (`TestConnectFormRenders`, existing): its fake provider is named "Test", so the wanted texts become `"launcher", "Connect Test", "Test is not connected"`; its header checks and its "no form, no secret input" checks stay.
- GREEN: both new tests and `TestConnectFormRenders`.

**Task 3. The word (Q4 A).** Commit `feat(1k5ntztyukv): say workspace, not tenant, on Cloud providers`. Supporting test `TestCloudProvidersIntroSaysWorkspace` (new file `internal/web/cloud_connected_support_test.go`; RED: the page contains "tenant"). `cloud.go:104`: "…managed databases for your workspace."

**Task 4. Supporting tests** (same new support file; they guard the new code and are not ACs). Commit with the code they guard or as `test(1k5ntztyukv): guard the Cloud providers connected state`.
- `TestCloudPagesFailOnAStoreErrorInsteadOfOfferingConnect`: a fake `setupRepository` whose `GetCloudCredential` returns a plain error; both pages answer 500 with code `CLOUD_STATE_FAILED`, and neither body holds the Connect link or the steps.
- `TestConnectPageForUnknownOrComingSoonProviderGoesBackToTheList`: `/admin/cloud/aws/connect`, `/admin/cloud/nope/connect` and a registered provider whose `Authenticate` capability is false each answer 303 to `/admin/cloud`.
- `TestConnectPageIsAdminOnly`: the fixture's member gets 403 on `/admin/cloud/scaleway/connect` (the tile page's 403 is already in `teams_test.go:692-710`).
- `TestCloudProvidersShowsConnectedAfterConnectAPI`: a credential stored the connect API's way (`secret.NewVault(enc, repository).Store(…)`, as `setup_test.go:83-88` does) also shows "Connected": both routes land in the same row.

**Task 5. Mutants** (`mutation-testing-discipline`; every run under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 …`). Each is killed by the named test, then restored: `Connected` always true (killed by the first AC test's other-workspace check); drop the `{{if .Connected}}` branch of the tile; read the credential for a fixed provider name instead of the tile's; treat a store error as "not connected" (killed by the store-error test); put the key id or the project id into the tile text (killed by the first AC test's "no key or project id" check); make the connect page ignore `Connected` (second AC test); put `choose "Connect` back, and separately name a command that is in none of the three files inside `<code>` (third AC test); drop the lookup-and-redirect (the unknown-provider test).

**Task 6. Local copy and pictures.** Two local servers from the story head, in scratch (`~/.cache/ukvb/…`, short paths: Chrome fails on long ones), own Postgres database each: one started as the installer starts it, one with no credential. Recipe proven by the planner: `evidence/1k5ntztyukv/planner/e2e.sh` (env: `LEORNA_DEV_MODE=true`, `LEORNA_AUTO_SETUP=true`, `LEORNA_PUBLIC_BASE_URL` an HTTPS placeholder as the hunt's `driver/local/up.sh` uses, a random `LEORNA_SECRET_ENCRYPTION_KEY`, and for the first server `LEORNA_BOOTSTRAP_CREDENTIAL_B64` made by `seal-fake-credential.go.txt` with that same key; the credential is fake and reaches no cloud). Pictures with Playwright (`playwright` skill), signing in through the sign-in page: `ac1-cloud-connected.png` (the tile grid), `ac2-connect-page-connected.png`, `ac3-connect-page-steps.png`, into `~/.hermes/plans/leorna/evidence/1k5ntztyukv/builder/`. Also the same three views on a server built from `8d014ca`, as `base-*.png`, for the before side. Look at every picture: page content only, no address bar, no banner or label added, no id, token or email (the page shows only the admin's display name).

**Task 7. Gates.** `make check` in the worktree with the own Postgres container (it includes `contracts-check`, which must show the contract untouched). The three AC tests and the support tests by name with `-v -count=1`, read per test. `git diff --name-only 8d014ca...HEAD` lists no `.github/` path, no migration, no `contracts/` file, no `internal/web/handler.go`, no `internal/web/setup.go`. Stop-and-show uses `git diff --stat 8d014ca...HEAD` (the base is not `origin/main`). Stop at `ready-for-review`. Never push. Remove the own container and scratch servers.

**Task 8. Docs & records (last).**
- `internal/web/README.md:129-147`, the sections "Cloud connect form" and "Cloud tiles": the tile shows **Connected** when the workspace has a stored credential (the installer's sealed credential, loaded at sign-in, or the connect API); the connect page says connected, or gives the steps, or sends an unknown provider back to the list. Also correct `:136-139`, which says the launcher calls `POST /v1/cloud/{provider}/connect`: no launcher code calls it (`git grep 'v1/cloud' 8d014ca -- cmd internal/launcher internal/installer` finds only a README of the manual capture tool); the credential arrives as the sealed bootstrap credential. Leave `:165` (inside the Setup wizard section, the setup story's) as it is.
- `cmd/launcher/README.md:1-16`: the opening describes the old default. Say first that with no flags it is the installer, which installs Leorna and connects Scaleway for the new server itself (nothing to choose); then keep the existing four steps under "Connect Scaleway to a server you run yourself (`--out`, `launch.bat launcher`)", with `LEORNA_BOOTSTRAP_CREDENTIAL_FILE` and `LEORNA_CLIENT_TENANT_ID` (not needed in dev mode, where the credential loads at the demo sign-in). AC3's test reads this file: `launch.bat launcher` and the setting name must stay in the repo files it checks.
- `delivery/stories.json`: **not touched on this branch.** One entry for `1k5ntztyukv` ("Cloud providers shows Scaleway as connected after an install, and the connect page names steps that exist") is appended on the combined branch with the combined PR's number, by the PR finisher, together with the four siblings' entries.
- Hand-over drafts (finisher, after the combined head is accepted; never pushed or posted unasked): this story's part of the combined PR text, the review prompt, and the closing comment below.
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/web/cloud.go`, `internal/web/cloud_connect_form.go`.
Tests: `internal/web/cloud_connected_test.go` (new, the AC tests), `internal/web/cloud_connected_support_test.go` (new), `internal/web/cloud_connect_form_test.go` (one line).
Docs: `internal/web/README.md` (two sections), `cmd/launcher/README.md` (the opening). On the combined branch only: `delivery/stories.json`.
Not touched: `internal/web/handler.go`, `internal/web/setup.go`, `internal/web/admin_ui.go` and shared CSS, the store, migrations, `contracts/`, `.github/`, the installer and launcher code, the client repo, `deploy/local/`.

## Live checks (run by agents after the combine; the planner contacted no server)

**When:** after the five stories are combined, the combined head is reviewed clean, and it is redeployed to Justin's Sprint 12 server with route (a) of `sprint12-redeploy-recipe.md`. The verifier runs them, then the blind auditor runs them again on its own. This story changes server code only (`internal/web`), so route (a), which rebuilds the server image and keeps the installer, exercises all of it. The redeploy mints or reuses the installer's key and passes it to the new image, and the server keeps the workspace's stored credential (same database), so the connected state is what an agent should find.

**Rules:** the address is read from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) into a variable and never printed; runs are wrapped in `flock ~/.hermes/plans/leorna/live/sprint12-live.lock`; sign in only through the server's own sign-in page and sign out at the end; before the first check prove `git merge-base --is-ancestor <this story's head> <combined commit>` and that the deploy record lists that combined commit. Never the shared DEV server, Christian's or Yan's. Agents delete nothing in the cloud. Pictures are page content only: no address bar, no id, token or email, no banner.

| # | For | Steps on the Sprint 12 server | Expected | Picture |
|---|---|---|---|---|
| L1 | criterion 1 | Sign in → admin home → click "Cloud providers" | The Scaleway tile says "Connected" and its region and has no Connect button; AWS, Google Cloud and Azure still say "coming soon" | `live/l1-cloud-connected.png` |
| L2 | criterion 2 | Add `/admin/cloud/scaleway/connect` after the address (no link leads there once connected) | Heading "Scaleway is connected", no launcher steps, a link back to cloud providers | `live/l2-connect-page-connected.png` |

**Old-code side, without an extra visit:** the deployer's before/after probe (one signed-in `GET` of the Cloud providers page, yes/no only) records `scaleway_connected` false → true and `scaleway_connect_link` true → false across the redeploy; today's server runs `8d014ca`, which is this story's base.
**Third criterion:** no live step (see its Verify line); proven by its test and the local copy.
**To undo:** nothing. Both checks are page reads; the only thing written is the agent's own session, ended by signing out.
**If L1 shows "Connect" on the live server:** the stored row is missing there, which the code does not explain. That is NOT ACCEPTED and a new fact for Justin (the server's own log would say whether the sign-in load failed); it is not patched around.

## Overlap and merge order

- **This story's two source files are its own.** No sibling plan lists `internal/web/cloud.go` or `internal/web/cloud_connect_form.go`, and this story touches neither `internal/web/handler.go` (the admin-home story `1k5ntztyuna`: `adminPageData`, `admin()`, `adminTemplate`) nor `internal/web/setup.go` (the setup story `1k5ntztyunw`, which expected this story might edit `setup.go:479-483`: with Q3 A it does not).
- **`internal/web/README.md` (shared with all four):** this story rewrites lines 129-147 in place (sections "Cloud connect form" and "Cloud tiles"). `1k5ntztyunw` edits the Setup wizard rows from line 157; `1k5ntztyuna` and `1k5ntztyuny` add sections elsewhere. Ten unchanged lines separate this story's block from the setup rows, so git should merge them; if it does not, keep both sides.
- **`cmd/launcher/README.md`:** only this story among the five; the base (`8d014ca`) added an audit paragraph lower down (from line 33), which stays.
- **`delivery/stories.json`:** left to the combined branch (one append of five entries), so no conflict.
- **Package `web` test names:** every helper this story adds starts with `cloudConnected…`; test files are new except the one line in `cloud_connect_form_test.go`.
- **`8d014ca`'s own work:** the first two AC tests use `signInThroughDevLogin` (`internal/web/setup_auto_test.go:144`), which exists on `8d014ca` and not on main `9851218`. Fine while the builder branches from `8d014ca`; the combined branch must contain that work (it will, once its PR has merged). `autoSetupAtSignIn` runs in the same sign-in handler and does nothing in these tests (auto setup is off in the fixture).
- **A hidden dependency to check at the combine:** none found. No sibling reads or writes `cloud_credentials`, and none changes `/dev/login` or the provider registry.
- **Suggested merge order:** any position works for this story. The setup story's proposal fits: `1k5ntztyun2`, `1k5ntztyuny`, `1k5ntztyunw`, `1k5ntztyukv`, then `1k5ntztyuna` last. Merges, never rebases; after the combine run this story's three AC tests and the support tests by name on the combined head.

## Choices and assumptions

- "Connected" means what the setup wizard already means by it: the workspace has a stored credential for the provider. The page does not call Scaleway to test the key on every visit.
- The tile shows the region (a place name such as `fr-par`), never the project id or the key id.
- A connected tile has no button. The console's own "provision a database" page is not linked from it (see Other things found, 2).
- On a server with no credential the tile keeps its "Connect" link and label; only the page behind it changes.
- An address for a provider that cannot be connected goes back to the list rather than showing a raw error page.
- A server where the credential reader is not wired (only in unit tests; `cmd/control-plane/main.go:306` always wires it) behaves as today.
- The steps for a self-run server name `launch.bat launcher` and one setting and point to the README for the rest; they are not repeated in full on the page.

## Risks

- **The live row.** The planner proved the chain with the real binary and a fake credential, not on the live server. If the Sprint 12 server's workspace has no stored row, L1 fails; see "If L1 shows Connect".
- **A stored key can be dead.** The stored row is never refreshed (Other things found, 1), so "Connected" can be shown for a key the installer has since replaced. Same meaning as the setup wizard's "connected"; not made worse by this story.
- **Tests that silently skip.** All three AC tests need Postgres; a run without the container passes by skipping. Every role runs them `-v` and reads PASS.
- **A raw error page on a store failure.** A database error on Cloud providers answers with the standard problem JSON, as the page's render failure already does. Kept, so a failure is never shown as "not connected".
- **Evidence leaks.** These two pages show no id, handle or email, only the admin's display name; pictures are still looked at one by one.

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the per-workspace read is a guard), `multi-tenant-auth-management` (tenant-scoped read on admin pages), `security-best-practices` (nothing of the key on the page), `ux-frontend-workbench` (wording and the tile state), `playwright` for the pictures. Reviewers: `requesting-code-review`, `code-review-practice`, plus the two security specialists. Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
Not needed: `backend-data-migrations` (no migration) and `api-contract-drift-guard` (the contract is untouched; it is the only one of these with a "Mandatory Validation and Agent Defect Loop", and it is not loaded).

## Evidence

Folder `~/.hermes/plans/leorna/evidence/1k5ntztyukv/`: `planner/` (the proofs above), `builder/` (one picture per AC, the three `base-*.png`, gate logs and their captures), then `review-<n>/`, `verifier/`, `auditor/`, `live/` as the pipeline writes them. One screenshot per AC, named in the Verify lines; page content only.

## Done bar

Every AC accepted on one reviewed head of the combined branch, each with its test and picture; `make check` green; the combined PR's CI green; `delivery/stories.json` holds the `1k5ntztyukv` entry with that PR's number; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyukv` passes (`delivery/README.md`); L1 and L2 run on the redeployed Sprint 12 server by the verifier and by the auditor; the closing comment drafted. Nothing pushed or posted until Justin says so; the comment is posted only after the merge and "post".

Closing comment draft (`clickup-evidence.md` format; the finisher fills the brackets):
```
✅ Merged and done — Cloud providers shows Scaleway as connected after an install (1k5ntztyukv)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): Cloud providers now shows Scaleway as Connected when the server holds the installer's key, and the connect page says so or gives the steps that exist. The "choose Connect scaleway" instruction is gone.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| After an install, the Scaleway tile says Connected, with no Connect button | TestCloudProvidersShowsScalewayConnectedAfterInstall + ac1-cloud-connected.png | ✅ |
| The connect page of a connected workspace says "Scaleway is connected" | TestConnectPageSaysAlreadyConnectedAfterInstall + ac2-connect-page-connected.png | ✅ |
| A workspace that is not connected gets steps that exist, no "choose Connect scaleway" | TestConnectPageNamesOnlyStepsThatExist + ac3-connect-page-steps.png | ✅ |
- Gates on <sha7>: make check ✅ (gates-<sha7>.png)
- CI on merge: <checks> — <Actions run URL>
- Live run (<date>, Justin's Sprint 12 server from the 2026-12-09 install, redeployed with the combined build): Cloud providers shows Scaleway as Connected; the connect page says it is connected — screenshots attached.

NOT VERIFIED
- The steps page was not seen on the live server (it is connected there); it was checked by its test and on a local copy.
```

## Other things found (not folded in)

1. **A stored Scaleway key is never refreshed.** The server stores the installer's key only when none is stored (`internal/store/postgres/bootstrap_credentials.go:26-30`, `ON CONFLICT … DO NOTHING`), while a later installer run deletes and re-mints that key when its cached copy is missing or near expiry (`internal/cloud/scaleway/iam_ensure.go:59`). The server then keeps a deleted key, and anything that uses it would fail while the pages say connected. Read from code, not reproduced. Medium.
2. **Connected, but nowhere to go.** The card's impact line is about managed databases for a team. The console's provisioning page (`/admin/cloud/{provider}/provision`, `internal/web/handler.go:380`, `internal/web/cloud_plan.go:41`) has no link from any page (only its own "Provision another", `cloud_plan.go:195`), answers for any provider value, and the installed server cannot run its tool (`internal/web/setup.go:109`: "the distroless container can't run OpenTofu"). A product decision, not this bug. Medium.
3. **The setup page repeats the launcher sentence** (`internal/web/setup.go:482`; Q3). Low.
4. **"0 regions" on the coming-soon tiles** (AWS, Google Cloud, Azure; `internal/web/cloud.go:53` builds them with no regions, the template prints the count). Low.
5. **The Connect button's text sits at the top of the button** (`a.connect`, `cloud.go:97`: a 44 px minimum height with no vertical centring; visible in the hunt's `walks/happy/shots/068-cloud.png`). Low, cosmetic.
6. **Admin pages answer a failed read with raw problem JSON in the browser** (`writeProblem`, `internal/web/handler.go:742-788`; the forms were fixed by `1k5ntztyukc`, page loads were not). Low.

## Skill lessons

- `memory` (`leorna-control-plane-workflow.md`): a local server can be put in the "installed by the installer" state with no cloud: dev mode, auto setup, and `LEORNA_BOOTSTRAP_CREDENTIAL_B64` holding a fake envelope sealed with the same `LEORNA_SECRET_ENCRYPTION_KEY` (`bootstrapcred.Seal`); the row is stored at the demo sign-in. The hunt's `driver/local/up.sh` instance I has no such credential, so it shows the not-connected state. `LEORNA_PUBLIC_BASE_URL` must be HTTPS even locally, and the session cookie is Secure, so `curl` over loopback HTTP must send the cookies as a header. Evidence: `evidence/1k5ntztyukv/planner/e2e.sh`, `e2e/*.txt`. Enforce: none.
- `memory` (`leorna-control-plane-workflow.md`): in `internal/web` tests the pack and setup fixtures build the handler with an empty provider registry (`packs_test.go:105`; `newSetupFixture` registers its provider only in the provisioning service's registry), so `/admin/cloud` shows no Scaleway tile there unless the test registers one on `handler.cloud` through the fixture's `configure` hook. Evidence: `evidence/1k5ntztyukv/planner/cloud_connected_test.go`. Enforce: none.
