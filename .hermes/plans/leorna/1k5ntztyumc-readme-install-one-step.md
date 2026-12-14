# New admins can find how to install Leorna from the README in one step (1k5ntztyumc)

Plan for [New admins can find how to install Leorna from the README in one step](https://app.clickup.com/t/1k5ntztyumc). Repo: `~/Leorna/leorna-control-plane`. Full pipeline, batch 4 (seven installer stories, combined into one branch and one PR). Planner: Fable 5.2 high, 2026-12-14. Docs and tests only: no product code changes.

## Open questions (each has a recommended answer; the plan is written as if the ⭐ ones are chosen, so "go" needs no re-plan)

1. **Where does the page live?**
   - A ⭐ `docs/install.md`, titled "Install Leorna"
   - B `docs/deploy/install.md`, next to the build pages
   - C a section inside `README.md`, no new file
2. **Costs.** The card's note says nothing tells an admin what the install costs; its criteria ask only what it creates.
   - A ⭐ name each resource and size, say Scaleway bills them, no prices
   - B add monthly euro figures (you give me the numbers)
   - C say nothing about cost
3. **The time the page gives.** Two measured runs: 7 min 12 s for a whole first install (2026-12-09), and about 4 min for the databases alone (2026-12-07).
   - A ⭐ "about 5 to 10 minutes"
   - B "a few minutes", no number
   - C a number you give
4. **Demo sign-in.** The installer always makes a demo install; the admin home already says "Anyone who opens this server's address can sign in as its administrator with the demo sign-in. Do not keep company data here."
   - A ⭐ the page quotes that notice, so an admin knows before installing
   - B leave it out of the page

## Playback

The card asks for one page a new company admin can reach from the first screen of the README, which says where the installer file is, what to click, how long it takes and what it makes in their Scaleway project, and for `cmd/launcher/README.md` to describe the pages the installer really shows. Today the README's first screen sends a newcomer to the developer build guide, and no page describes the install for an admin.

## Acceptance criteria

The card has three rough criteria ("optional; refine in review"). They are kept in the card's words and marked **card**; two more are **proposed** and are approved with this plan. No criterion is `(live)`: nothing here needs Justin's machine or a real install.

- AC1 (card): The README links an "Install Leorna" page in its first screen. Test: `TestAC1_ReadmeFirstScreenLinksInstallPage`
  Verify: unit test in `internal/launcher/install_docs_test.go` reading `README.md`. The first link in the file is `[Install Leorna](docs/install.md)`, it sits in the first 10 lines, the page starts with the title "# Install Leorna", and the sentence that sent a newcomer to the developer guide ("New to Leorna? Start with the getting-started guide") is gone. Expected: passes on the branch, fails on `b348ebc` (the first link there is the client repository). Picture: the rendered README at 1280 × 800, link visible without scrolling.
- AC2 (card): The page names the installer download, the steps, the time it takes and what it creates in the cloud project. Test: `TestAC2_InstallPageNamesDownloadStepsTimeAndWhatItCreates`
  Verify: unit test in `internal/launcher/install_docs_test.go`. It serves the installer's real pages with fakes (no cloud) and reads `docs/install.md`. Download: the page names `leorna-installer-windows-amd64.exe` (the name `scripts/dist.sh` builds), the releases address and the "Unknown publisher" warning. Steps: the page names each page's heading in the order the installer shows them, every button and field to use, every progress tile and the region, all read from the served pages; every bold word on the page is text a served page shows; it asks for Google Chrome and does not offer Edge (the code refuses Edge on Windows). Time: "How long it takes" gives "N to M minutes". What it creates: the five resources, the four IAM application name prefixes (read from the code's key kinds), `deployment.log` and that Scaleway bills them; every name written in code style exists in the installer's code. Supporting test `TestInstallPageNamesTheDefaultsItProvisions` (`internal/installer/scaleway/install_docs_test.go`) checks the names and sizes in the table against the provisioners' own defaults. Expected: both pass on the branch, both fail on `b348ebc` (no such page). Picture: the rendered page, whole.
- AC3 (card): cmd/launcher/README.md matches the installer's pages. Test: `TestAC3_LauncherReadmeMatchesInstallerPages`
  Verify: unit test in `internal/launcher/install_docs_test.go`. The README's new section "The installer's pages" names all five pages by their headings in order, their buttons, fields and tiles, read from the served pages; every bold word in that section is text a served page shows; "Requirements" asks for Google Chrome, does not offer Edge, and no longer lists `LEORNA_SECRET_ENCRYPTION_KEY` as needed by the installer. Expected: passes on the branch, fails on `b348ebc` (no such section). Local check beyond the test: the installer's five pages, served from the branch with fakes, are pictured in a headless browser and each heading printed next to the README's list. Picture: the rendered README section.
- AC4 (proposed): Every link in the install page and in the launcher README opens a file and heading that exist, and the README, the launcher README, the packaging page and the developer guide each link to the install page. Test: `TestAC4_InstallDocsLinksResolve`
  Verify: unit test in `internal/launcher/install_docs_test.go`. Relative links are resolved from each file's folder; a `#heading` part must match a heading of the target file. Expected: passes on the branch, fails on `b348ebc`. Picture: a terminal picture of the test run (nothing visual).
- AC5 (proposed): The page says how to come back to an install and how to delete it, in the words of the installer's "Leorna is installed" page. Test: `TestAC5_InstallPageNamesComingBackAndDelete`
  Verify: unit test in `internal/launcher/install_docs_test.go`. The sections "Come back to it later" and "Delete it" name "Leorna is installed", "Company domain for leorna-client", "Open setup wizard", "Open admin", "Delete this Leorna instance" and "Delete instance", each read from the served installed page, say to pick the same project, to type `delete`, and that it cannot be undone. Expected: passes on the branch, fails on `b348ebc`. Picture: those two sections of the rendered page.

## Current behaviour on `b348ebc` (the gap still exists)

Base: `b348ebc9f23672e9ba7307bb4e5ddc181878d453` (batch 3's head = GitHub main `4bf878b` + six admin console stories). The card was written against `cde98ce`. Re-checked on `b348ebc`:

- `README.md:19-20`: "New to Leorna? Start with the [getting-started guide](docs/getting-started.md): it sets up, builds and tests both this repository…". This is the only "start here" in the first screen, and it is the developer guide. The first link in the file is the client repository (`README.md:15`). No link anywhere to an install page: `git grep -n -i 'install leorna' b348ebc -- '*.md'` finds only old plans under `docs/superpowers/`.
- `docs/deploy/packaging.md:1-9` is about building the exe (`make dist`); it does not say where a customer gets it.
- `cmd/launcher/README.md:3-7`: **partly fixed since the card** by `62beb56` (card 1k5ntztyukv): it now says that with no flags the launcher is the installer, in one paragraph. Still missing or wrong:
  - It never names the installer's pages. The pages are in `internal/launcher/ui_installer.go`: "Welcome to Leorna" / "Access Leorna" (`:123`, `:130`), "Choose your cloud platform" / "Scaleway" (`:214`, `:223`), "Where should Leorna live?" / "Project", "Region", "Install Leorna" (`:350-370`), "Installing Leorna" with eight tiles (`:485-539`), "Leorna is installed" (`:703-740`).
  - `cmd/launcher/README.md:29`: "Google Chrome / Chromium / Edge installed". The code refuses Edge: `internal/launcher/chrome.go:23-24` ("It never falls back to Edge") and `:44-49` (only Chrome paths on Windows).
  - `cmd/launcher/README.md:30-31` lists `LEORNA_SECRET_ENCRYPTION_KEY` under "Requirements" with no mode named. Only `--out` needs it (`cmd/launcher/main.go:136-139`); the installer makes its own.
- Nothing says how long an install takes or what it creates. The facts exist only in code and notes: resources and sizes in `internal/installer/scaleway/provisioners.go:119-198` and `internal/installer/orchestrator/steps.go:66-213`; the four IAM applications in `internal/launcher/reusekey.go:26-31`; the release file name in `scripts/dist.sh:21`; the demo install in `internal/launcher/installer_secrets.go:45` and `internal/web/handler.go:881`.
- Proof by test: with only the new test files added to a clean export of `b348ebc`, all six tests fail, each on its own assertion (`evidence/1k5ntztyumc/planner/red-base-b348ebc.log`).

No test in the repository reads the root `README.md`, `docs/getting-started.md` or `docs/deploy/packaging.md`. One reads `cmd/launcher/README.md`: `TestConnectPageNamesOnlyStepsThatExist` (`internal/web/cloud_connected_test.go:154`) needs the words `launch.bat launcher` and `LEORNA_BOOTSTRAP_CREDENTIAL_FILE` to stay in it. They stay.

## The change

Five doc files and two new test files. No Go product code, no template, no CSS, no migration, no API change.

| File | Change |
| --- | --- |
| `docs/install.md` | **New.** The install page, text below. |
| `README.md` | New second paragraph (lines 3-4): "**Installing Leorna for your company?** Follow [Install Leorna](docs/install.md): download the installer, run it, sign in to Scaleway, pick a project and wait about 5 to 10 minutes." Lines 19-20 reworded to "Building or changing Leorna itself? Start with the [getting-started guide]…". Nothing else. |
| `cmd/launcher/README.md` | After the first paragraph: a link to the install page and a new section "The installer's pages" (five pages, in the installer's words, plus the two test names). "Requirements": Chrome only, never Edge; the key is "for `--out` only". The `--out`, audit and custom-domain text is untouched. |
| `docs/deploy/packaging.md` | One line after the title: "Installing Leorna, not building it? See [Install Leorna](../install.md)." |
| `docs/getting-started.md` | One line after the title: "Installing Leorna for your company, not building it? See [Install Leorna](install.md)." |
| `internal/launcher/install_docs_test.go` | **New.** The five AC tests and their helpers (all named `installDocs…`, so no clash with a sibling's helper). |
| `internal/installer/scaleway/install_docs_test.go` | **New.** `TestInstallPageNamesTheDefaultsItProvisions`. |

The exact text of every change is in two patches the planner built and proved (see Tasks): `~/.hermes/plans/leorna/evidence/1k5ntztyumc/planner/prototype/01-tests.patch` and `02-docs.patch`. The page as it will read (a picture of it rendered: `evidence/1k5ntztyumc/planner/shots/doc-install-page.png`):

````markdown
# Install Leorna

This page is for a company admin who installs Leorna for the first time. You download one
file, run it on a Windows PC, sign in to Scaleway and pick a project. The installer then
creates the Leorna server in that project. It takes about 5 to 10 minutes.

To build Leorna from source instead, see the [getting-started guide](getting-started.md).

## Before you start

You need:

- A 64-bit Windows PC with Google Chrome installed. The installer opens its own Chrome
  window.
- A Scaleway account that may create IAM applications, policies and API keys in your
  organization, and resources in the project you pick.
- A Scaleway project for Leorna. A project of its own is the easiest to recognise in the
  list and to delete later.

## 1. Download the installer

Open the [latest release](https://github.com/LeornaAI/leorna-control-plane/releases/latest)
and download `leorna-installer-windows-amd64.exe`. The file
`leorna-installer-windows-amd64.exe.sha256` next to it holds its checksum.

The installer is not signed yet, so Windows may warn about an `Unknown publisher`. To check
the file before you run it, see [Verifying a release](../README.md#verifying-a-release).

## 2. Run it and follow its pages

Start `leorna-installer-windows-amd64.exe`. A console window and a Chrome window open. Keep
both open until the install is done. The Chrome window shows these pages, in this order:

1. **Welcome to Leorna.** Press **Access Leorna**.
2. **Choose your cloud platform.** Press **Scaleway**; the other platforms say "Coming
   soon". The window goes to Scaleway's own sign-in page. Sign in there as you always do:
   your password goes to Scaleway only.
3. **Where should Leorna live?** Pick the **Project**. The **Region** is Paris (`fr-par`),
   the only region with every service the installer needs. Press **Install Leorna**.
4. **Installing Leorna.** Wait. The page has one tile for each part and marks it "Done ✓"
   when that part is ready: Scaleway account, Scoped access key, Container registry,
   Control-plane image, Managed PostgreSQL, Managed MongoDB, ClickHouse data warehouse and
   Control-plane service.
5. When every tile is done, the window opens your new Leorna server on its setup page. Setup
   finishes by itself: the admin home says "Setup complete".

The installer makes a demo install. Its admin home says so: "Anyone who opens this server's
address can sign in as its administrator with the demo sign-in. Do not keep company data
here." Share the address only with people you trust.

## How long it takes

About 5 to 10 minutes after you press **Install Leorna**. The three databases take the
longest; they are made at the same time. A measured install in December 2026 took 7 minutes,
the Scaleway sign-in included.

## What it creates in your Scaleway project

Everything is made in the project and region you picked, and carries the tag
`leorna-install`:

| What | Name | Size |
| --- | --- | --- |
| Container Registry namespace | starts with `leorna` | holds no image unless Leorna is built from source |
| Managed PostgreSQL, the server's own data | `leorna-cp` | `DB-DEV-S`, 10 GB |
| Managed MongoDB, the AI context | `leorna-mongo` | `mgdb-pro2-xxs`, 5 GB |
| Data Warehouse for ClickHouse, the session history | `leorna-clickhouse` | 2 vCPU, 8 GB memory |
| Serverless Containers namespace with one container, the Leorna server | `leorna` and `control-plane` | 1 GB memory, one instance always running |

It also creates four IAM applications in your Scaleway organization, each with one policy and
one API key. The first three are named after the project, the last after the organization:

- `leorna-deploy-`: creates and deletes the resources above.
- `leorna-bootstrap-`: lets the server create a managed database from the admin console.
- `leorna-update-`: lets the admin console update the server to a newer release.
- `leorna-directory-`: lets the admin console read your organization's users, so you can
  add people to teams by name. It is shared by every Leorna install of the organization.

Scaleway bills these resources for as long as they exist. Scaleway's price list has the
price of each size named above.

On your PC, the installer writes `deployment.log` in the folder you started it from. It
records each step.

## Come back to it later

Start the installer again, press **Access Leorna** and **Scaleway**, and pick the same
project. The installer finds the install and shows **Leorna is installed**, with:

- **Company domain for leorna-client**: the domain your engineers type into the Leorna
  desktop app.
- **Open setup wizard** and **Open admin**: the server's setup page and admin console.
- The custom company domain form: put the server on a subdomain you own.

## Delete it

On **Leorna is installed**, the box **Delete this Leorna instance** removes the server, the
registry, the databases with all their data, and the project's Leorna access keys in
Scaleway IAM. Type `delete` and press **Delete instance**. This cannot be undone.

## If a step fails

The tile of the failed part says "Error". Start the installer again and pick the same
project: it reuses what it already created. Send `deployment.log` to Leorna when you ask
for help.
````

Where each fact on the page comes from (so a reviewer can check it without guessing):

| Statement | Source on `b348ebc` |
| --- | --- |
| File name, `.sha256` beside it | `scripts/dist.sh:21`; the v0.2.0 and v0.2.1-rc.1 release asset lists on GitHub (read 2026-12-14) |
| Unsigned, "Unknown publisher" | `README.md:233-234` |
| Google Chrome only | `internal/launcher/chrome.go:23-49` |
| Page headings, buttons, tiles | `internal/launcher/ui_installer.go:123-130, 214-239, 350-373, 485-539, 703-740` |
| Paris only | `internal/launcher/server.go:17-19`, `ui_installer.go:373` |
| The window opens the new server's setup page | `internal/launcher/installer_flow.go:108-111` |
| "Setup complete" with no clicks | `README.md` "Setup wizard" section, `internal/web/handler.go:885` |
| Demo install and its notice | `internal/launcher/installer_secrets.go:45`, `internal/installer/orchestrator/steps.go:160-165`, `internal/web/handler.go:881` |
| 5 to 10 minutes; 7 minutes measured | `~/.hermes/plans/leorna/live/sprint12-install.md` line 9 (21:27:35Z → 21:34:47Z); hunt `install/record.md` row 7 (databases 16:49:15 → 16:53:21Z) |
| Names and sizes | `internal/installer/scaleway/provisioners.go:119-198`, `database.go:57`, `container.go:65-67`, `registry.go:30-55`, `tags.go:6` |
| MongoDB = AI context, ClickHouse = session history | `internal/installer/README.md:17-18` |
| Four IAM applications and what each may do | `internal/launcher/reusekey.go:26-31,62-68`, `internal/launcher/deploy.go:13-19` |
| Registry holds no image | hunt `install/record.md` ("holding nothing: the image is pulled from ghcr") |
| `deployment.log` in the start folder | `cmd/launcher/main.go:306-317` |
| A later run shows "Leorna is installed" | `cmd/launcher/main.go:466-473`, `internal/launcher/server.go:317-322` |
| What Delete removes | `internal/launcher/ui_installer.go:736-740`, `internal/installer/README.md:63-73` |
| A rerun reuses what exists | `Reused` fields in `provisioners.go:29,56,86`; hunt `install/record.md` run 3 |

## Tasks, in order (builder: test first; each task one commit, `feat(1k5ntztyumc): …`)

Branch `feat/1k5ntztyumc-readme-install-one-step` from `b348ebc9f23672e9ba7307bb4e5ddc181878d453`, worktree `~/Leorna/1k5ntztyumc-readme-install-one-step`. Scratch `~/.cache/b4mc-b/` (short, for Chrome's socket paths). Go: `export PATH=~/.local/leorna-toolchain/go1.27.5/bin:~/.local/leorna-toolchain/bin:$PATH GOCACHE=~/.cache/b4mc-b/gocache GOTOOLCHAIN=local GOFLAGS=` (a `-mod=mod` in `GOFLAGS` breaks the workspace). Check `sha256sum -c ~/.hermes/plans/leorna/evidence/1k5ntztyumc/planner/SHA256SUMS` before using the patches. Builder's evidence: `~/.hermes/plans/leorna/evidence/1k5ntztyumc/builder/`.

1. **Tests, red.** `git apply ~/.hermes/plans/leorna/evidence/1k5ntztyumc/planner/prototype/01-tests.patch` (adds the two test files, nothing else). Run each of the six tests by its exact anchored name, for example `go test -count=1 -v -run '^TestAC1_ReadmeFirstScreenLinksInstallPage$' ./internal/launcher/` (anchor the names: the package already has other tests starting `TestAC1_` and `TestAC2_`), and `-run '^TestInstallPageNamesTheDefaultsItProvisions$' ./internal/installer/scaleway/`. Expected: six `--- FAIL` lines, each on a docs assertion, none a build error, as in `planner/red-base-b348ebc.log`. Save as `builder/red-<sha7>.log`. Commit the tests.
2. **Docs, green.** `git apply …/prototype/02-docs.patch` (the five doc files). Same six commands: six `--- PASS`. Then the touched packages: `go test -count=1 ./internal/launcher/ ./internal/installer/scaleway/ ./cmd/launcher/` (no database needed; `cmd/launcher` builds the installer, allow a minute). Save as `builder/green-<sha7>.log`. Commit the docs. If Justin's answers differ from the ⭐ ones, change the page text and the matching assertion together here: question 1 → the path constant `installDocsPagePath` and the link targets; question 2 → the "bills" sentence and its word in the test; question 3 → the three "5 to 10 minutes" places (README, page intro, "How long it takes"); question 4 → drop the demo paragraph (no test pins it).
3. **The one outside test that reads the launcher README.** Run `TestConnectPageNamesOnlyStepsThatExist` in `./internal/web/` with the builder's own Postgres test container (recipe: memory note `leorna-control-plane-workflow.md`, "Postgres test container"; own database name `leorna_1k5ntztyumc_test`). Expected: pass, as on base.
4. **Deliberate breaks.** `python3 ~/.hermes/plans/leorna/evidence/1k5ntztyumc/planner/mutants.py <worktree> <scratch copy> builder/mutants.log` (make the scratch copy with `git archive HEAD | tar -x -C ~/.cache/b4mc-b/mut`), under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`. It applies 30 breaks one at a time (to the docs, and to the installer's code: a renamed heading, tile, button, key prefix, default size) and expects the named test to fail each time. Expected last line: `TOTAL 30 breaks, 30 killed, 0 survived`. The script never writes in the worktree (it works on the copy).
5. **Lint and format.** `gofmt -l internal/launcher internal/installer/scaleway` prints nothing; `go vet` on both packages; `golangci-lint run ./...` prints `0 issues.` (the batch method asks for the whole-repo lint on the builder's head; under the same memory cap).
6. **Pictures and the local page walk** (see the next section). Save under `builder/`.
7. **Stop at `ready-for-review`.** `git diff --stat b348ebc...HEAD` must list exactly the seven files of "The change"; `git diff --name-only b348ebc...HEAD -- .github` prints nothing. No push, no `delivery/stories.json` edit (the batch finisher adds every card's entry), no ClickUp write.
8. **Docs & records (last).** The story's docs are its change, so nothing further in the repo. The builder reports, for the main session to record in `leorna-workflow.md`: branch, head, the six test names, and the "combine notes" of the Overlap section. The finisher later adds the `1k5ntztyumc` entry to `delivery/stories.json` and writes the closing comment draft (below).

The planner proved these patches: applied in this order to a clean export of `b348ebc` they give exactly the prototype tree; the six tests fail after the first patch and pass after the second; the three touched packages pass; lint prints `0 issues.`; 30 of 30 breaks are caught (`planner/red-base-b348ebc.log`, `green-prototype.log`, `lint-prototype.log`, `mutants.log`).

## Checks beyond tests, and the pictures

Nothing in this story needs Justin's installer window, a real install, a server or a cloud call, and no agent makes one. The check beyond the unit tests is a **local page walk**:

- A throwaway harness, never committed, built with `go build -overlay` (source: `planner/tools/docpages-main.go`; overlay file shaped like `planner/tools/overlay-example.json`, mapping `<worktree>/cmd/docpages/main.go` to the scratch copy; `go build -overlay <overlay.json> -o ~/.cache/b4mc-b/docpages ./cmd/docpages`). It serves, on loopback only: the installer's real pages from the branch for a PC with no install, the same for a project that holds an install (address `leorna.example`, one project named "Example project"), and the three docs rendered as HTML. Nothing behind it can reach Scaleway: the install and delete functions are empty.
- `node planner/tools/shoot.mjs <addresses file> builder/shots <playwright-core node_modules> ~/.cache/b4mc-b/t` opens each of the five installer pages and the three docs in headless Chromium (the desktop's `~/.cache/ms-playwright/chromium-1254`, with `LD_LIBRARY_PATH=~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`), prints each page's heading and writes the pictures and `pages.json`. `playwright-core`: `npm i playwright-core` in `~/.cache/b4mc-b/driver`.
- The builder reads the five printed headings against step list 1-4 of the page and the README section, and looks at every picture. Stop the harness by its process id when done.
- The planner's own run of this walk on the prototype is in `planner/shots/` (8 pictures, `pages.json`).

One picture per criterion, no banner, label, test name or SHA on the image, and nothing private in it (the harness shows only `leorna.example` and "Example project"; no address bar is pictured):

| Picture (`builder/`) | Shows | For |
| --- | --- | --- |
| `ac1-readme-first-screen.png` | the rendered README, 1280 × 800, not scrolled: the "Install Leorna" link in the second paragraph | criterion 1 |
| `ac2-install-page.png` | the rendered install page, whole | criterion 2 |
| `ac3-launcher-readme-pages.png` | the rendered launcher README from its title through "The installer's pages" | criterion 3 |
| `ac4-links.png` | a terminal picture of `TestAC4_InstallDocsLinksResolve` passing (drawn from the run's own log with the earlier stories' `render-log.mjs`, `~/.hermes/plans/leorna/evidence/1k5ntztyunh/builder/tools/`, copied into `builder/tools/`) | criterion 4 |
| `ac5-come-back-delete.png` | the rendered page clipped from "Come back to it later" to the end of "Delete it" | criterion 5 |
| `installer-1-welcome.png` … `installer-5-installed.png` | the five installer pages the docs describe (support for criteria 2, 3 and 5) | support |

**Live checks owed to Justin: none.** Optional and not blocking: during the batch's one live installer run, Justin can keep the install page open beside the installer window and say if any step reads differently from what he sees.

## Pipeline and timing

- Builder (Opus 5.5 xhigh): builds test-first as above and stops at `ready-for-review`. Estimate 45 to 75 minutes (the patches are proved; most of the time is the lint, the breaks and the pictures).
- **No review, verifier or auditor runs until the batch-3 PR has merged and the seven batch-4 stories are combined** (Justin's rule; `feature-dispatch/references/batch-combine.md` steps 0 and 5). Until then nothing is tested beyond the builder's own checks above.
- After the combine: this story's own round-1 reviewer (Fable 5.2 high), fix loop, verifier (Opus 5.5 high) and blind auditor (Opus 5.5 xhigh) on the combined head, each writing to `~/.hermes/plans/leorna/evidence/1k5ntztyumc/`; then `ac-check.sh`. The verifier and auditor run each AC test on the combined head and on the base (`git archive` of the base plus only `internal/launcher/install_docs_test.go` and `internal/installer/scaleway/install_docs_test.go`).
- Finisher: one PR for the batch, never pushed or posted unasked.

## The card's "done" bar

- **CI:** the six tests run in CI's `make test` (plain Go tests, no database, no network). No workflow file changes.
- **Delivery gate:** the batch finisher appends `"1k5ntztyumc": {"name": "New admins can find how to install Leorna from the README in one step", "prs": {"LeornaAI/leorna-control-plane": [<batch PR number>]}}` at the end of `delivery/stories.json` (as text, never re-dumped), then `python3 scripts/check-story-shippable.py 1k5ntztyumc` after the merge and main's CI.
- **Closing comment draft** (per `clickup-evidence.md`; posted only after the merge and Justin's "post"):

  ```
  ✅ Merged and done — New admins can find how to install Leorna from the README in one step (1k5ntztyumc)

  WHAT WAS DONE
  - leorna-control-plane PR #<n> (merged <date>, merge <sha7>): a new "Install Leorna" page (docs/install.md), linked from the README's first screen, the launcher README, the packaging page and the developer guide. The launcher README now lists the installer's five pages and asks for Google Chrome only.

  WHAT WAS VERIFIED
  | Acceptance criterion | Test / evidence | Result |
  | The README links an "Install Leorna" page in its first screen | TestAC1_ReadmeFirstScreenLinksInstallPage + ac1-readme-first-screen.png | ✅ |
  | The page names the installer download, the steps, the time it takes and what it creates | TestAC2_InstallPageNamesDownloadStepsTimeAndWhatItCreates + ac2-install-page.png | ✅ |
  | cmd/launcher/README.md matches the installer's pages | TestAC3_LauncherReadmeMatchesInstallerPages + ac3-launcher-readme-pages.png | ✅ |
  | Every link works; four pages link to the install page | TestAC4_InstallDocsLinksResolve + ac4-links.png | ✅ |
  | The page says how to come back to an install and how to delete it | TestAC5_InstallPageNamesComingBackAndDelete + ac5-come-back-delete.png | ✅ |
  - The docs are tied to the installer: the tests read the page names, buttons, tiles, key names and sizes from the installer itself, so a later rename fails CI until the docs follow (30 of 30 deliberate breaks caught).
  - Gates on <sha7>: make check ✅ (gates-<sha7>.png) · CI on merge: <run>

  NOT VERIFIED
  - No real install was run for this story: it changes documents only. The times on the page come from two earlier measured installs (2026-12-07, 2026-12-09).
  ```

## Overlap with the six sibling stories and with `b348ebc`

**Files this story touches:** `README.md` (lines 3-5 new, 19-21 reworded), `docs/install.md` (new), `cmd/launcher/README.md` (lines 9-33 new, and the two "Requirements" bullets, old lines 29-31), `docs/deploy/packaging.md` (line 3), `docs/getting-started.md` (line 3), and two new test files. It touches **no** shared handler, template, CSS, `launch.bat`, `internal/installer/README.md` or `delivery/stories.json`.

**With `b348ebc` (batch 3):** batch 3 changed `README.md` only from line 97 down (Go version, Workspace, Role table, Change history, Setup wizard) and `docs/deploy/release-pipeline.md`; this story's README lines are 1-21. No overlap. The sibling plans were not yet saved when this plan was written (checked 19:43Z), so the notes below are from their titles.

**Text conflicts (possible only if a sibling's docs task edits the same lines):** `cmd/launcher/README.md` old lines 7-9 and 29-31 and the top 21 lines of `README.md`. Suggested rule for the siblings: put installer notes in `internal/installer/README.md` or below "## Custom domains" in the launcher README, and leave the list "The installer's pages" to this story.

**No text conflict, but the tests will speak up (this is intended):** this story's tests read the installer's own words, so a sibling that renames one makes them fail on the combined head until the docs follow. The words read are the list `installDocsWordList` in `internal/launcher/install_docs_test.go` plus every progress tile title (`<p class="ttl">`):

| Sibling | Its page | Words of that page the docs name |
| --- | --- | --- |
| `1k5ntztyumu` "Coming soon" labels overlap | provider page (`installerProvidersTemplate`) | "Choose your cloud platform", "Scaleway", "Coming soon" |
| `1k5ntztyumy` pick the right Scaleway project | picker (`installerSelectTemplate`) | "Where should Leorna live?", "Project", "Region", "Install Leorna"; the page's sentence "Pick the **Project**" |
| `1k5ntztyumg` progress page: stopped and retry | progress page (`installerProgressTemplate`) | "Installing Leorna", "Done ✓", the eight tile titles; the page's section "If a step fails" (it says to start the installer again: a Retry button would change that sentence) |
| `1k5ntztyumn` installed page: phase words, typed domain | installed page (`installerDashboardTemplate`) | "Leorna is installed", "Company domain for leorna-client", "Open setup wizard", "Open admin", "Delete this Leorna instance", "Delete instance", "Type delete to confirm" |
| `1k5ntztyumj` rerun after an interrupted install | the rerun path in `cmd/launcher/main.go` | the page's sentences "pick the same project. The installer finds the install and shows **Leorna is installed**" and "it reuses what it already created" |
| `1k5ntztyunx` second installer window | install start | none named; the page says "Keep both open", nothing about a second window |

**Suggested merge order for the combine:** the six siblings in the order their planners agree, **this story last**. Then the combine agent runs this story's six tests. Combine notes:
- If a test says "the installer's … page no longer says …" or "does not say …", a sibling renamed a word: change `docs/install.md`, the launcher README's list and `installDocsWordList` together in one commit, in the sibling's new words, and rerun the six tests.
- Read these three passages of `docs/install.md` against the combined behaviour and reword them if a sibling changed it: step 4 ("marks it Done ✓"), "Come back to it later", and "If a step fails". The tests cannot judge these sentences.
- `planner/mutants.py` pins exact old text; after any such rewording, the break that names a changed line reports "old text found 0 times" and stops. Update that entry's old text, don't skip the break.

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the docs tests are guards against drift; the breaks script is its proof), `git-commit-rules`. Reviewers: `requesting-code-review`, `code-review-practice`. Wording of the page: `ux-frontend-workbench` is optional reading for the reviewer (plain words, one action per step). Not needed: `security-best-practices`, `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` (no code path, API, tenant data or migration changes). None of the named skills ends with a "Mandatory Validation and Agent Defect Loop" that applies to a docs change. Builder, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.

## Choices, assumptions and risks

- **Choices:** the page is `docs/install.md`; the README's developer line is reworded, not removed; the launcher README gains a pages list and its two wrong requirement lines are corrected (both are "does not match the installer"); the packaging page and the developer guide get one pointer line each, because those are the two pages the hunt's reader landed on.
- **The tests tie the docs to the installer on purpose.** A later story that renames an installer page must also edit the docs and one list. The failure message says exactly that. Cost: one more file to touch per rename; benefit: the page cannot quietly go stale again, which is what this card found.
- **Assumption:** readers of the page can open the repository's Releases (the repository is private; whoever reads `docs/install.md` there already has access).
- **Assumption:** "first screen" means the first 10 lines of `README.md` and the first link in the file.
- **Risk:** the time is from two runs on one account. The page says "about" and names the measured run.
- **Risk:** the Scaleway sizes are defaults in code; `TestInstallPageNamesTheDefaultsItProvisions` fails if one changes, so the page follows.
- **Risk:** the PostgreSQL "10 GB" is a literal in `database.go:57` that the test cannot read; it is pinned in the test's expected string only.
- **Not in scope:** changing any installer page, the release pipeline, `launch.bat`, or signing; a costs table; a macOS or Linux install path (the release ships a Windows file only).

## Other things found (not folded in)

- `cmd/launcher/README.md:29` says Edge works; the code refuses it. Folded in, because it is this card's own third criterion. Listed so it is not a surprise in review.
- `launch.bat:3-7`: the usage comment lists `help|verify|genkey|up|launcher|audit` and leaves out `install`, `resume`, `live` and `deploykey`, which the file handles (`:16-25`). Low. Evidence: the file itself.
- The "Leorna is installed" page shows four tiles (control plane, PostgreSQL, registry, key) and none for MongoDB or ClickHouse, which the install also made (`internal/launcher/ui_installer.go:729-732`; hunt `install/record.md` row 8; planner picture `shots/installer-5-installed.png`). Low to medium: an admin cannot see from that page that two more billed databases exist. Possibly already a hunt item; not checked against the board.
- The installed page's delete text says "removes the control plane, registry, database" (one database) while Delete removes three (`ui_installer.go:737`, `internal/installer/README.md:65-67`). Low, wording.
- `internal/launcher/server.go:125`: the older `--out` picker still offers `nl-ams` and `pl-waw` while the installer allows only `fr-par`. Low; by design for the database-key mode, noted only because the launcher README's `--out` text says "project + region".
- Follow-up already logged elsewhere, still open and on this file: `evidence/86bccndx6/follow-ups.md` R7-2 (a sentence in the launcher README's "Custom domains" text contradicts its next clause). Not this card's gap.

## Planner's receipts

- Forecast 60 to 90 minutes; took about 100 (the Chrome-only fact and the helper renames each cost one more round of proofs).
- Read: the card (no comments, one attachment), hunt `findings/F-012.json`, `walks/happy/steps.jsonl` step 69, `install/record.md`, the shared notes, the repo's `AGENTS.md`, the docs and installer code on `b348ebc`. GitHub main read through `gh`: `4bf878b` (unchanged). No server and no cloud contacted.
- Proofs in `~/.hermes/plans/leorna/evidence/1k5ntztyumc/planner/`: `red-base-b348ebc.log` (6 of 6 fail on base), `green-prototype.log` (6 of 6 pass, three packages pass), `mutants.log` (30 of 30 caught), `lint-prototype.log` (0 issues), `shots/` (8 pictures), `prototype/` (two patches and the page), `tools/`, `SHA256SUMS`.

## Skill lessons

None that the skills do not already say.
