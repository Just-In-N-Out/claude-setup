# Admin home: pages in groups, the next step first

Card: [Admins see the admin home's pages grouped with a first step, not as one line of 19 links](https://app.clickup.com/t/1k5ntztyunh) (user story, Improvement Ideas; hunt finding F-022; page `/admin`).
Repo: `leorna-control-plane` only. Planned 2026-12-14 on **`819993edb0fd99a955eea3676a1d5216d145d0ce`** (batch 2's combined head = main `e47f61c` + the five batch-2 stories). **While this plan was being written, PR #190 merged:** GitHub `main` is now `ce71984` (read through `gh api` and fetched into `origin/main` on 2026-12-14) = `819993e` + one commit that records PR #190 in `delivery/stories.json` + the merge commit. `git diff --stat 819993e ce71984` lists `delivery/stories.json` only, so every line number, proof and task below holds on main as well. The builder's base stays `819993e`, as briefed; branching from `ce71984` would change nothing in this plan.
One of six admin-console stories planned at the same time, built on six branches, then combined into one branch and one PR.
Plan only: no branch, no worktree, no commit, no ClickUp write, no server contacted. The planner did try the change in scratch copies of `819993e` (see "What the planner proved").

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. What is the "first step"?** The home already has one: the setup box ("Setup: 2 of 3 done. Continue setup", then "Start the quick start"). The sibling story `1k5ntztyn18` makes that box easier to see. A second "start here" line in this story's box would say the same thing twice while setup is unfinished.
- A ⭐ Setup box stays the next step; pages right under it, Teams first
- B A, plus a "Start here" line that names one page
- C A, plus the numbers 1, 2, 3 on the first three groups

**Q2. Where do the groups sit?** Today the links are the last line of "Your account", under the email.
- A ⭐ Their own "Pages" box, above "Your account"
- B Stay inside "Your account", only grouped

A changes four older test lines that looked for a link inside "Your account" (listed in Task 2).

**Q3. Which groups?** The card names four: people, content, sign-in and security, server. The nine usage and cost pages fit none of them, so the plan adds one.
- A ⭐ Five groups (the table under "The change")
- B Four: the usage pages go under "What engineers receive"
- C Four: "Sign-in and security" joins "Server and updates"

## Playback

The admin home lists 20 pages (21 where company sign-in is offered) as one sentence of links separated by dots, at the bottom of the "Your account" box. An admin has to read the whole sentence to find a page, and the hunt's tasks T2 and T4 each went back through it twice.

After this story the home has a "Pages" box right under the setup box. It holds five short lists with a heading each, in the order of the sentence under the greeting ("Add your teams, choose what your engineers receive, and see how Leorna is used"), then sign-in and the server. Every console page that has an address of its own is in one of the lists, including Company sign-in (where the server offers it) and "Team budgets and alerts", which the home never linked. "Your account" keeps the email, the workspace name and "Sign out securely", and nothing else.

Not in this story: the setup box itself (story `1k5ntztyn18`), links from one page to another (Teams to Projects), any page other than the home, new wording for existing link names.

## Acceptance criteria

The card has two rough criteria; they are kept word for word and marked **card**. The third is written by the planner and marked **proposed**. No criterion is tagged live: an agent can run every check.

- AC1 (card): Links grouped under a few headings — test `TestAdminHomeGroupsPagesUnderHeadings`
  Verify: unit test, no database. It reads the home in 13 forms (signed in through the real sign-in route, and rendered with every optional box in each of its states) and requires one "Pages" box whose headings and links are exactly the five groups of the table under "The change", in that order, each link a list item under a heading, no link in the box outside a group, no dotted line of links, and the box's layout carrying the page's nonce. Browser screenshot of the box on a local copy, `ac1-pages-groups.png`, plus `ac1-pages-phone.png` at 390 px wide (one column, nothing cut off). **Live server (L1):** sign in, open the admin home, read the box: the same five groups; one column on a phone-wide window.
- AC2 (card): Every console page reachable from the admin home, company sign-in included — test `TestEveryConsolePageIsReachableFromAdminHome`
  Verify: unit test, no database. It lists every console page from the routes the server registers (every `GET /admin/…` address with no `{parameter}`, downloads left out: 30 today, 22 with a link in the box and 8 steps) and requires each one to have a link on the home, or to be one of eight named steps inside another page (the pack pages from Packs, the quick start from Setup, "Test company sign-in" from Company sign-in, the custom integration form from Integrations), whose own page must be on the home and must hold the link. Company sign-in is in the box by name where the server offers it and nowhere on the home where it does not; no link in the box leads to an address with no page. A page added later with no link fails this test. Terminal capture of the run plus the local script's "opened" lines, `ac2-every-page.png`. **Live server (L2):** click every link of the box, one after another: each opens its own page (HTTP 200, an HTML page, not the home), Company sign-in among them.
- AC3 (proposed): On the admin home the setup box (the next step) comes first, the "Pages" box right after it and the update box, and "Your account" comes last with no page links left in it; the first group is "Teams and projects" and its first link is Teams — test `TestAdminHomePutsPagesAfterTheNextStep`
  Verify: unit test, no database, on the same 13 forms: the greeting sentence, the setup box and the update box (when shown) come before the "Pages" box, the box comes before "Your account", "Your account" holds no link and still has its heading, the email and the sign-out button, and the first group and first link are as written. Browser screenshot of the whole home on a local copy, `ac3-home-order.png`. **Live server (L3):** the same order on the live home.

All three fail on `819993e` today with real per-test FAIL lines (the test file compiles on the base) and pass with the change: `evidence/1k5ntztyunh/planner/red-base-819993e.log`, `green-prototype.log`. The second criterion fails on the base for its own reason: "console page /admin/cost-alerts has no link on the admin home".

## Current behaviour (file:line on `819993e`; the gap is still there)

- `internal/web/handler.go:890`: one `<p>` holds every page link, joined by " · ": Workspace, Company sign-in (inside `{{if .SSO}}`), Teams, Projects, Packs, Library, Integrations, Setup, Cloud providers, Change history, Updates, Managed file status, Client versions, Visibility overview, Usage, Usage patterns, Costs, Adoption, Content usage, Monthly report, Third-party content. 21 anchors on that one line. It sits inside the "Your account" section (`handler.go:887-895`), under the email and workspace rows.
- The card counted 19 on `cde98ce` (`handler.go:842` there). Since then "Visibility overview" was added (`8326e07`) and, by the small-admin-fixes story, Company sign-in where it is available (`77d61bd`). So "company sign-in included" is already true on the base when the server offers it; the grouping is not.
- `handler.go:272` registers `GET /admin/cost-alerts` ("Team budgets and cost alerts"). The home has no link to it; it is reached only from the Visibility menu (`internal/web/visibility_nav.go:39`) and the Visibility overview (`visibility_overview.go:340`).
- The setup box is above the links already (`handler.go:881-883`), then the update box (`handler.go:884-886`), then "Your account". The links are the last thing before the sign-out button.
- Company sign-in exists only where `cmd/control-plane/main.go:264-273` could build it (an HTTPS public address); elsewhere `/admin/sso` answers 404 (`internal/web/sso.go:45`), which is why the link is conditional. This stays.
- Every console page with a fixed address, from `Routes()` (`handler.go:265-385`) and `registerSSORoutes` (`sso.go:55-62`): the 21 above, `/admin/cost-alerts`, and eight that are steps inside another page: `/admin/packs/overview`, `/admin/packs/assignments` (linked from Packs, `packs.go:179`), `/admin/packs/versions` (`pack_overview.go:117`), `/admin/packs/versions/new`, `/admin/packs/versions/edit` (`pack_versions.go:377`, `:415`), `/admin/integrations/custom/new` (`integrations.go:276`), `/admin/quick-start` (`setup.go:476-479`, and the home's setup box until the quick start is done), `/admin/sso/test` (`sso.go:506`).
- Four older tests look for a link inside "Your account": `admin_plain_words_test.go:360`, `company_signin_link_test.go:60-65` and `:109`, `third_party_content_test.go:252-254`. A scratch run with the planner's own database found exactly these four and no other.

## The change

1. **A new file** `internal/web/admin_home_pages.go` with one constant, `adminPagesHTML`: the "Pages" box. It is a `<nav class="card" id="admin-pages" aria-labelledby="pages-title">` with `<h2 id="pages-title">Pages</h2>` and five `<div class="page-group">`, each an `<h3>` and a `<ul>` of links. Its few layout rules sit in a `<style nonce="{{.Nonce}}">` inside the box (three columns on a wide window, one on a phone), the way the Visibility menu carries its own (`visibility_nav.go:171`); this keeps the page's `<head>` untouched for the sibling story. It needs only `.Nonce` and `.SSO`, which the page already has: no new data, no new read.
2. **`internal/web/handler.go`, `adminTemplate` only:** one line inserted between the update box and "Your account" (`` ` + adminPagesHTML + ` ``), and the link row (L890) deleted. Nothing else in that file changes.
3. **Tests:** one new file with the three AC tests; four older assertions look in the "Pages" box.

| # | Heading | Links, in order |
|---|---|---|
| 1 | Teams and projects | Teams, Projects, Workspace |
| 2 | What engineers receive | Packs, Library, Integrations, Third-party content |
| 3 | Usage and costs | Visibility overview, Usage, Usage patterns, Costs, Team budgets and alerts (new on the home), Adoption, Content usage, Managed file status, Monthly report |
| 4 | Sign-in and security | Company sign-in (only where the server offers it), Change history |
| 5 | Server and updates | Setup, Cloud providers, Updates, Client versions |

Every existing link keeps its name and address. "Team budgets and alerts" is the name the Visibility menu already uses for that page. Group 3 holds the same pages as the Visibility menu.

## Tasks (in order; test first; each RED seen failing for the right reason)

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna-control-plane-workflow.md` (Postgres test container) and `leorna/references/gates.md`. Go is `~/.local/leorna-toolchain/go1.27.5/bin`. Every `go test` run is capped: `systemd-run --user --scope -q -p MemoryMax=4G -p MemorySwapMax=0 …`. With several agents working, the whole `./internal/web` package with a database can pass Go's 10-minute limit: add `-timeout 45m` to whole-package runs.

**Task 0. Worktree.** `git -C ~/Leorna/leorna-control-plane worktree add ~/Leorna/1k5ntztyunh-admin-home-grouped -b feat/1k5ntztyunh-admin-home-grouped 819993edb0fd99a955eea3676a1d5216d145d0ce`. Do not fetch or fast-forward anything: the base is that commit on purpose, the same as the five siblings' (main `ce71984` is that commit plus a `delivery/stories.json` record; if the main session's brief names `ce71984` as the base, use it: nothing else in this plan changes). Check `git log -1 --format=%H` is `819993e…` and `git config user.email` is the Leorna identity. Never write in `~/Leorna/sprint12-batch2`. Start your own Postgres test container (your own name, e.g. `b3-unh-b-pg`; image and settings as `~/Leorna/1k5ntztwv8w-hunt/driver/local/up.sh` uses; database `leorna_test`) and export `LEORNA_TEST_DATABASE_URL`.

**Task 1. The tests, RED.** Copy `~/.hermes/plans/leorna/evidence/1k5ntztyunh/planner/admin_home_pages_test.go` to `internal/web/admin_home_pages_test.go` byte for byte (sha256 starts `c7063b5ec4e27376`). It holds the three AC tests and their helpers, and uses only what the base already has (`adminHomeStates`, `adminHomeAs`, `acmeWorkspace`, `homeAccount` from `admin_plain_words_test.go`; `ssoAdminPath` and its neighbours from `sso.go`). Run:
`go test ./internal/web -run '^(TestAdminHomeGroupsPagesUnderHeadings|TestEveryConsolePageIsReachableFromAdminHome|TestAdminHomePutsPagesAfterTheNextStep)$' -count=1 -v`
Expected: three `--- FAIL` (not a build failure), for the reasons in `planner/red-base-819993e.log`: "the admin home has 0 Pages boxes, want 1" for the first and third, "console page /admin/cost-alerts has no link on the admin home" for the second. Save the run as `builder/red-819993e.log` with an `EXIT=` line.

**Task 2. The Pages box.**
- New file `internal/web/admin_home_pages.go`: copy `planner/admin_home_pages.go` byte for byte (sha256 starts `659aaf7098dfc64d`; `package web`, a comment, and the constant `adminPagesHTML` with the five groups of the table above).
- `internal/web/handler.go`, in `adminTemplate`: after L886 (the `    </section>{{end}}` that closes the update box) insert the line
  ``    ` + adminPagesHTML + ` ``
  and delete L890 whole (the `<p>` that starts `<a href="/admin/workspace">Workspace</a>{{if .SSO}}`). Leave L874-886 (header, greeting, demo note, "Connect Leorna clients", setup box, update box), the `<style>` block in the `<head>`, `adminPageData` and `admin()` exactly as they are.
- `internal/web/admin_plain_words_test.go:353-362` (`TestAdminHomeShowsWorkspaceByName/named`): keep the page in a variable (`page := adminHomeAs(…)`, `account := homeAccount.FindString(page)`), and replace the "account box no longer links to Workspace" check with: `homePagesBox.FindString(page)` contains `<a href="/admin/workspace">Workspace</a>`.
- `internal/web/company_signin_link_test.go`: delete the variable `adminSessionCard` (L39); at L60 and L109 use `homePagesBox.FindString(…)` in its place; the messages say "Pages box", not "link row" or "session card".
- `internal/web/third_party_content_test.go:252`: `card := homePagesBox.FindString(body)`; the message says "Pages box".

The exact result of this task is `planner/prototype-fix.patch` (five files; applies to `819993e` with `patch -p1`); type the edits, then compare with it. Run the Task 1 command plus `TestAdminHomeShowsWorkspaceByName|TestAdminHomeLinksToCompanySignIn|TestCompanySignInLinkHiddenWhenUnavailable|TestAdminHomeLinksThirdPartyContent|TestAdminHomeHasNoTenantWording|TestAdminHomeAndTeamsShowNoRawIDs|TestAdminHomeGreetingInPlainWords` with the database URL set: all PASS, none SKIP (`builder/green-<sha7>.log`). Then `gofmt -l internal/web/` (empty), `go vet ./internal/web`, and `go test ./internal/web -count=1 -timeout 45m` with and without the database URL.

One commit for Tasks 1-2: `feat(1k5ntztyunh): admin home lists its pages in groups`. (Moving the links turns the four older tests red, so tests and change go in together.)

**Task 3. Prove the tests can fail.** Run `python3 ~/.hermes/plans/leorna/evidence/1k5ntztyunh/planner/mutants.py --src <worktree>`. It applies 17 deliberate breaks one at a time and restores each: a page loses its link, a group under the wrong heading, Workspace before Teams, Company sign-in always or never listed, the box after "Your account" or before the setup box, a link back inside "Your account", a link outside every group, a link to no page, the heading or a label reworded, the style without its nonce, a new page route with no link, Setup no longer linking the quick start, the dotted line back. Expected: 17 `KILLED by …` lines and "RESULT: every break caught", as in `planner/mutants-prototype.log`; `git status --porcelain` empty afterwards. Save as `builder/mutants.log`.

**Task 4. Local copy, pictures, live-check script.**
- Build `./cmd/control-plane` from the head and run it with the hunt's recipe (`~/Leorna/1k5ntztwv8w-hunt/driver/local/up.sh`, copied to scratch; the hunt repo is read only), instance "i" (dev mode + auto setup) and instance "m" (setup by hand, so the setup box says "Continue setup").
- Write `~/.hermes/plans/leorna/evidence/1k5ntztyunh/live/check-home-pages.mjs`, modelled on `~/.hermes/plans/leorna/evidence/1k5ntztyuna/live/check-plain-words.mjs` (same arguments `--address-file <file> --out <folder> [--only L<n>]`, same sign-in, same masking, same refusal to save an image while an address, email, id, handle or token is readable; it never prints the address; its own Chrome profile in a short scratch path). It runs steps L1-L3 of "Live checks", prints one `L<n> PASS` or `L<n> FAIL` line each and, for L2, one `opened <link name>` line per link (names and `/admin/…` paths only, never the host), writes `<out>/l<n>-….png` and `results.json`. It only opens pages: no form is sent, nothing is created. The expected groups are the table above; whether Company sign-in is expected is read from the server (does `/admin/sso` answer 200 or 404 when signed in).
- Prove the script on the local copy (address file = a scratch file with the local origin): three PASS lines on the head; on a local copy of `819993e` all three FAIL.
- Pictures into `~/.hermes/plans/leorna/evidence/1k5ntztyunh/builder/`, from the local copy: `ac1-pages-groups.png` (the "Pages" box, 1280 px wide), `ac1-pages-phone.png` (the box at 390 px wide), `ac2-every-page.png` (terminal: the second AC test's `-v` run and the script's L2 lines), `ac3-home-order.png` (the whole home of instance "m": setup box, "Pages", "Your account").
- Look at every picture before keeping it: email and the "Connect Leorna clients" domain masked, no address bar, no id, no token; no banner, caption or note added to any image.

**Task 5. Checks, then stop.** Batch rule ("tests now, gates later"): the three AC tests by name with `-v -count=1`; the whole `./internal/web` package with the database (read PASS, not SKIP, for the three database-backed older tests); `go vet ./internal/web`; `gofmt -l`. `git diff --name-only 819993e...HEAD` lists no `.github/` path, no migration, no `contracts/` file and no `delivery/` file. Save `builder/checks-<sha7>.txt` with `EXIT=` lines and a terminal picture `checks-<sha7>.png`. The full `make check` runs once, on the combined head, by the combine agent. **Stop at `ready-for-review`.** Never push.

**Task 6. Docs & records (last).** Commit `docs(1k5ntztyunh): admin home pages in groups`.
- `internal/web/README.md`: a new section right after "## Admin home and Teams in plain words (1k5ntztyuna)":
  "## Admin home pages in groups (1k5ntztyunh)" — the home's "Pages" box (`adminPagesHTML`, `admin_home_pages.go`) lists every console page with an address of its own in five headed groups, right under the setup and update boxes; "Your account" holds no page links; Company sign-in is listed only where the server offers it; a page that is a step inside another page is not listed; a new console page needs a link in the box, or a line in `reachedThrough` naming the page that links to it (`TestEveryConsolePageIsReachableFromAdminHome` fails until then); the box's style element must keep the page's nonce.
- `internal/web/README.md:556`: "and links Updates from its link row" → "and links Updates from its Pages box".
- `README.md`: no change needed (it does not describe the home's links); re-read and say so.
- `delivery/stories.json`: the entry `"1k5ntztyunh": {"name": "Admins see the admin home's pages grouped with a first step, not as one line of 19 links", "prs": {"LeornaAI/leorna-control-plane": [<PR number>]}}` is appended as text at the end by the finisher of the combined branch, once the PR exists (not by this builder).
- Hand-over drafts by the finisher (never pushed or posted unasked): this story's part of the combined PR text, and the closing comment below, posted only on "post" after the merge.
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/web/admin_home_pages.go` (new), `internal/web/handler.go` (`adminTemplate`: one line in, one line out).
Tests: `internal/web/admin_home_pages_test.go` (new), `internal/web/admin_plain_words_test.go`, `internal/web/company_signin_link_test.go`, `internal/web/third_party_content_test.go` (one assertion each; the second file two).
Docs and records: `internal/web/README.md`; `delivery/stories.json` (finisher, combined branch).
Not touched: `adminPageData`, `admin()`, the setup and update boxes, `internal/web/admin_ui.go`, `setup.go`, every other page, migrations, `contracts/`, `.github/`, the client repo, `deploy/local/`.

## Pipeline and timing (Justin's rule)

Full pipeline, batch method (`feature-dispatch/references/batch-combine.md`). The builder builds test-first now (tests are part of the build) and stops at `ready-for-review`. **No review, verifier, auditor or live check runs for this story until the batch-2 PR has merged and the six stories are combined into one branch.** PR #190 merged on 2026-12-14 (main `ce71984`), so what is left to wait for is the combine. Then, on the combined branch: the full gates once, review → fix until `MOVE ON`, one redeploy to the Sprint 12 server, verifier, blind auditor, `ac-check.sh`, the live click-through, one PR.

Forecast for the builder: 40-70 minutes (edits and tests about 15, the 17 breaks about 10, the whole package with a database 5-15 depending on load, local copy, pictures and the live script about 25).

## Live checks on Justin's Sprint 12 server (run by agents; the planner contacted no server)

**When:** after the six are combined, the combined head is reviewed clean, and it is redeployed with route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` (one round of Justin's installer clicks). First the verifier (`--out <evidence>/verifier/live/`), then, separately, the blind auditor (`--out <evidence>/auditor/live/`). Each reads the address from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) and never prints it, and first proves the deployed commit contains this story's head (`git merge-base --is-ancestor <story head> <deployed commit>`, from the deploy record in `sprint12-deploys.md`).

**Deployer's before/after probe for this story:** signed in, does `/admin` contain `id="admin-pages"`? Before (current image): no. After (combined candidate): yes.

| # | Proves | Steps (`check-home-pages.mjs`) | Expected | Picture |
|---|---|---|---|---|
| L1 | the first criterion | Sign in with the demo sign-in; open the admin home; read the "Pages" box at 1280 px, then at 390 px | The five headings and their links exactly as the table under "The change" (Company sign-in listed: the live server has an HTTPS address); at 390 px one column, no link cut off, the box adds no sideways scroll | `live/l1-pages.png`, `live/l1-pages-phone.png` |
| L2 | the second criterion | From the home, click each link of the box in turn and come back | Each click lands on that link's own address, answered 200 with an HTML page that is not the home; 22 links opened, Company sign-in and Team budgets and alerts among them | `live/l2-links.png` (terminal: one "opened" line per link) |
| L3 | the third criterion | Admin home | Setup box, then the update box if shown, then "Pages", then "Your account"; "Your account" has no link; the first group is "Teams and projects" and its first link Teams | `live/l3-home.png` (whole home) |

"Old code" record for the live pages: the hunt's picture of a main install, `~/Leorna/1k5ntztwv8w-hunt/walks/happy/shots/015-admin-home.png`, and the deployer's "before" probe; the verifier also runs every AC test on `819993e`.

**What is written and undone:** nothing. The script only opens pages; it sends no form, creates and deletes nothing, and leaves no Change history row beyond its own sign-in. Nothing in the cloud is touched. It can run while a sibling's check runs.

**Privacy:** the home shows the admin's email and, in "Connect Leorna clients", the server's address; several pages the script opens show emails or ids. Only the home is pictured; the script masks the email and the address before every picture and refuses to save one where an address, email, id, handle or token is still readable. L2's evidence is text (link names and `/admin/…` paths). Never the shared DEV server, Christian's or Yan's.

**Justin's part:** only the installer clicks of the one redeploy round.

## Overlap and merge order (for the combine step)

With `819993e` itself (already in this story's base, so no conflict):
- Batch 2 gave the home its header, the sentence under the greeting (`id="home-lead"`) and the "Your account" heading with the Workspace row. None of those lines is edited here. Its test helpers `adminHomeStates`, `adminHomeAs`, `acmeWorkspace` and `homeAccount` are used by this story's tests, and one assertion in its test file moves from "Your account" to the "Pages" box.
- The small-admin-fixes work (on main) put `{{if .SSO}} · Company sign-in{{end}}` into the link row; the condition moves with the link into group 4. Its two tests are edited to look in the "Pages" box.

With the five siblings:

| Sibling | Its page | Shared with this story | What to expect |
|---|---|---|---|
| `1k5ntztyn18` Continue setup | `/admin`, `/admin/setup` | `adminTemplate` in `internal/web/handler.go`. **Its block: the setup box**, both forms of it. By its plan it adds one line to the `<head>` style (after `:865`), one line before "Connect Leorna clients" (after `:879`: a new box for unfinished setup, also `id="setup-banner"`), and rewrites `:881-883` so the old box shows only when setup is finished. **This story's block: the links, the "Pages" box and "Your account"**: one inserted line after `:886` and the deleted `:890`. Lines `:884-886` are edited by neither. This story reads, and never edits, `id="setup-banner"` and `id="update-banner"`. | No text conflict. Tried by the planner: both planners' patches applied to one clean copy of `819993e` (this story's `handler.go` hunk lands 2 lines lower, no reject), `go vet` clean, and both stories' home tests pass together (`planner/trial-with-1k5ntztyn18.log`; a prediction, not a gate). The two plans agree on the boundary and on the first step (Q1 A here: no second "start here"). Its Continue setup link is `/admin/setup#step-…`; this story's tests ignore the `#…` part of an address. After the combine: its box must keep `id="setup-banner"` and stay above the "Pages" box (third AC test); a page link added inside "Your account" fails that test on purpose. Its second AC test compares the rest of the home between unfinished and finished setup: the "Pages" box is the same in both, so it stays green. If the `href="/admin/quick-start"` links leave `setup.go`, this story's second AC test says so (one line in `reachedThrough`). |
| `1k5ntztyn19` database paths | setup database step | Nothing edited in common. The second AC test reads `setup.go` only to find the quick-start link. | Clean merge expected. |
| `1k5ntztyn1a` Change history filters | `/admin/audit` | `handler.go` only if it adds a route. | Clean merge expected. If it adds a new fixed `GET /admin/…` page, the second AC test fails until the page has a link in the box or a line in `reachedThrough`: that is the test doing its job, and the fix is one line. Filters on `/admin/audit?…` need nothing. |
| `1k5ntztyun5` client versions | `/admin/client-versions` | Same as above (a route, if any). | Same rule for a new fixed GET page; a new POST needs nothing. |
| `1k5ntztyukt` Updates feed | `/admin/updates` | If it rewords the home's update box (`handler.go:884-886`), that is two lines above this story's insertion, with L886 unchanged between them. | Clean merge expected; the third AC test only needs `id="update-banner"` to stay. |
| All six | | `internal/web/README.md` (each adds a section; this one goes right after "Admin home and Teams in plain words"); `delivery/stories.json` (one append of six entries on the combined branch); new test files in package `web`. | README: keep every section. Two stories' test helpers with the same name merge clean but don't compile: run `go vet ./internal/web` on the trial merge. This story's names: `homePagesBox`, `homePagesGroup`, `homePagesItem`, `homeAnyLink`, `homeHeadStyle`, `consoleRoute`, `consoleRouteConst`, `homePagesLink`, `homePagesGroupOf`, `homePagesGroups`, `wantHomePages`, `sameHomePages`, `consolePages`, `reachedThrough`. It also **removes** the test variable `adminSessionCard` (`company_signin_link_test.go:39`): a sibling test that uses it should use `homeAccount` (the same pattern). |

After the combine, rerun this story's three AC tests by name and `TestAdminHomeShowsWorkspaceByName`, `TestAdminHomeLinksToCompanySignIn`, `TestCompanySignInLinkHiddenWhenUnavailable`, `TestAdminHomeLinksThirdPartyContent`.

**Suggested merge order:** this story first, then `1k5ntztyn18` (the two that touch the home, back to back; the same order its plan suggests), then `1k5ntztyn19`, then `1k5ntztyun5` and `1k5ntztyukt` back to back, then `1k5ntztyn1a`. That order also meets what the other four plans ask for. Any order works for this story; merges, never rebases.

With Q2 B instead: no older test changes, and the groups replace L890 in place (same conflict surface). With Q1 B: a state-aware line in this story's box that reads `.Setup` and `.QuickStart`, which overlaps `1k5ntztyn18` in meaning; merge that story first and word the line after it.

## Choices and assumptions

- "Console page" means an address a person can open by itself: a `GET /admin/…` route with no `{parameter}`, not a download (`.csv`, `.pdf`). A page with a parameter (one library item, one cloud connection) is reached from its list.
- A step inside another page (pack overview, versions and assignments, new and edit item, new custom integration, quick start, the company sign-in test) is reached through its page and gets no link on the home; the test names each and checks its page links to it.
- Company sign-in stays conditional (`.SSO`): where the server cannot offer it, `/admin/sso` answers 404, and the home does not link to a missing page.
- Existing link names stay ("Usage", "Visibility overview", "Managed file status"); the one new link uses the Visibility menu's name.
- The box is headed "Pages". The group headings are the planner's wording; the first three follow the sentence under the greeting.
- Managed file status sits with the usage pages, where the Visibility menu has it; Client versions sits beside Updates, because the hunt's task T4 does one after the other.
- No "start here" line (Q1 A), so no new data on the home and nothing that competes with the setup box.
- The layout rules live in a nonce'd `<style>` inside the box (repo precedent: the Visibility menu), so the page's `<head>` is left to the sibling story.
- The links keep the browser's own link colours, as every link on the home has today.
- One feature commit and one docs commit on `feat/1k5ntztyunh-admin-home-grouped`; the combine step merges the branch.

## Risks

- **Evidence leaks.** The home shows an email and the server's address; a picture needs both masked. Every picture is looked at before use.
- **The route list is read from source.** `TestEveryConsolePageIsReachableFromAdminHome` finds pages by reading the package's `"GET /admin/…"` route lines. A route registered some new way (from a constant it does not know) stops the test with a message naming the constant; a page registered outside `internal/web` would be missed. Today every admin route is in that package.
- **Tests that silently skip.** The three AC tests need no database; three of the four edited older tests do. Read PASS, not SKIP.
- **Combine.** Same-named test helpers, a sibling using `adminSessionCard`, or a new page route break the build or the second AC test with no text conflict (see Overlap).
- **Uneven columns.** On a wide window the usage group is nine links tall beside groups of three and four, which leaves empty space under the short ones. Cosmetic; see `planner/prototype-wide.png`.
- **Pinned by tests on purpose.** The headings, names and order are in a test; a later wording change edits `wantHomePages`.
- **Older tests of merged stories are edited** (four assertions): they pinned where the links sat, which is what this story changes.

## What the planner proved (scratch copies of `819993e`, nothing in the repo touched)

Files in `~/.hermes/plans/leorna/evidence/1k5ntztyunh/planner/`:
- `admin_home_pages_test.go` and `admin_home_pages.go`: the files for Tasks 1 and 2.
- `prototype-fix.patch`: every source and older-test edit of Task 2.
- `red-base-819993e.log`: the test file alone on a clean export of `819993e`: the three AC tests each FAIL (`EXIT=1`).
- `green-prototype.log`: with the patch, `gofmt` and `go vet` clean, and the three AC tests, the four edited tests and batch 2's three home tests PASS with a database (`EXIT=0`).
- `mutants.py` and `mutants-prototype.log`: 17 deliberate breaks, 17 caught. (The first run caught 16: a check that a page links to its step matched on the start of the address only. The test was tightened and the run repeated.)
- `web-db-prototype-summary.txt`: the whole `./internal/web` package on the patched tree with the planner's own throwaway Postgres (removed afterwards): 434 tests passed, 0 failed, 17 skipped by their own guards (Chrome, another service or a live server), `EXIT=0`. It took 655 s under load, which is why whole-package runs carry `-timeout 45m`.
- `prototype-wide.png`, `prototype-phone.png`, `prototype-setup-unfinished.png`: the prototype's home opened as a local file in headless Chrome (test data only: "Admin A", an example.com email).
- Before the patch existed, the same whole-package run on the first prototype failed in exactly four older tests, the four Task 2 edits; nothing else pins the link row.
- `trial-with-1k5ntztyn18.log`: this story's patch and the Continue setup planner's patch on one clean copy of `819993e`: both apply, `go vet` clean, both stories' home tests and batch 2's pass together. A prediction for the combine, not a gate.
- All five sibling plans were read after they were saved: none adds a console page with a fixed address, and none uses `adminSessionCard`.

Not run by the planner: `make check` (lint, audit, the other packages), a running server, the live script.

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `ux-frontend-workbench` (grouping, wording, phone width), `mutation-testing-discipline` (Task 3; memory cap), `playwright` (pictures and the live script).
Reviewers: `requesting-code-review`, `code-review-practice`, `ux-frontend-workbench`, plus `security-best-practices` for the one security-relevant line (the nonce on the box's style under the page's content security policy).
Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
None of these ends with a "Mandatory Validation and Agent Defect Loop". Not needed: `multi-tenant-auth-management` (no new read, no new route), `backend-data-migrations` and `api-contract-drift-guard` (no migration, contract untouched; both have that loop and are not loaded), `frontend-accessibility-audit` (has that loop; the box is a labelled `nav` with headings and lists, checked by the first AC test and the phone-width picture).

## Done bar

Every AC accepted on one reviewed head of the combined branch, each with its test and picture; `make check` green on the combined head; the combined PR's CI green; `delivery/stories.json` holds the `1k5ntztyunh` entry with the PR number; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyunh` passes (`delivery/README.md`); the live table run on the redeployed server by the verifier and the auditor; the closing comment drafted. The builder never pushes; nothing is posted until Justin says so.

Closing comment draft (`clickup-evidence.md` format; the finisher fills the `<…>` parts; posted only on "post", after the merge):

```
✅ Merged and done — Admins see the admin home's pages grouped with a first step, not as one line of 19 links (1k5ntztyunh)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): the admin home lists every console page in a "Pages" box of five headed groups, right under the setup box, instead of one line of links inside "Your account". "Team budgets and alerts" is now linked from the home.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| Links grouped under a few headings | TestAdminHomeGroupsPagesUnderHeadings + ac1-pages-groups.png, ac1-pages-phone.png | ✅ |
| Every console page reachable from the admin home, company sign-in included | TestEveryConsolePageIsReachableFromAdminHome + ac2-every-page.png | ✅ |
| The setup box comes first, then the pages, then "Your account"; Teams is the first link | TestAdminHomePutsPagesAfterTheNextStep + ac3-home-order.png | ✅ |
- Gates on <sha7>: make check ✅ (gates-<sha7>.png)
- CI on merge: <checks> — <Actions run URL>
- Live run (<date>, Justin's Sprint 12 server, redeployed from the combined branch): the five groups read on the home, all 22 links opened one by one, the order of the boxes checked — l1-pages.png, l1-pages-phone.png, l2-links.png, l3-home.png.

NOT VERIFIED
- <honest list, or "nothing left">
```

## Other things found (not folded in)

1. **No page links to its neighbour.** Teams has no link to Projects, Updates none to Client versions; every page only links back to the home ("Admin workspace"). The hunt's task T2 goes home between Teams and Projects (`~/Leorna/1k5ntztwv8w-hunt/clicks/T2.jsonl`). The card names this trip; this story fixes the home only. A menu on every page, like the Visibility menu, would remove the trips. Idea, medium.
2. **One page, two names.** The home says "Usage" and "Visibility overview"; the Visibility menu says "Usage detail" and "Overview" (`internal/web/visibility_nav.go:33-34`). Naming, low.
3. **A mistyped admin address lands on the home without a word.** Any unknown address is answered by the catch-all `GET /` with a redirect to `/admin` (`internal/web/handler.go:387-389`), so `/admin/team` looks like the home loading, not "page not found". Idea, low.
4. **Where company sign-in is not offered, nothing says why.** On a server without an HTTPS address the link is simply absent and `/admin/sso` is a bare 404. Idea, low (real installs have HTTPS).
5. Already logged, not repeated: "Tenant spike defaults" on Team budgets (batch-2 follow-ups), the "ADMIN WORKSPACE" eyebrow beside a page called "Workspace" (`evidence/1k5ntztyuna/follow-ups.md`).

## Skill lessons

1. `leorna` (`references/gates.md`, the line on go test's 10-minute limit, which today names only the client's `./application` at load over 100): the control plane's `go test ./internal/web -count=1` with a database also passes that limit, at a load of only 13-18 (six planners working). One run stopped with "panic: test timed out after 10m0s", `EXIT=1` and no `--- FAIL` line (269 passed, 0 failed); the same package then passed in 655 s with `-timeout 45m` (434 passed, 0 failed, 17 skipped), and had taken about 4.5 minutes before the load rose. Whole-package runs in a batch need `-timeout 45m`; a run with exit 1 and no FAIL line is read from its last lines before it is called a failure. Evidence: `planner/web-db-prototype-summary.txt` and the planner's scratch file `~/.cache/b3-unh-p/proto-web-db-2.json`. Enforce: none.
2. `implementation-planning`: when a planner hands over a test file, running its own deliberate breaks on that file finds weak checks before the builder inherits them. Here 1 of 17 survived (a "this page links to that one" check that matched only the start of the address), and the test was fixed in the plan. Evidence: `planner/mutants-prototype.log` and the note under "What the planner proved". Enforce: none.
