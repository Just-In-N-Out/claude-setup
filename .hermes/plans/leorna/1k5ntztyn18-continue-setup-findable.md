# Admins can clearly find Continue setup when setup is incomplete

Card: [Admins can clearly find Continue setup when setup is incomplete](https://app.clickup.com/t/1k5ntztyn18) (user story by Yan, Improvement Ideas; seen again in the Sprint 11 hunt as F-004; page `/admin`).
Repo: `leorna-control-plane` only. Planned 2026-12-13 on **`819993edb0fd99a955eea3676a1d5216d145d0ce`** (the batch-2 branch `feat/1k5ntztyuna-sprint12-batch2-admin-polish` = old main `e47f61c` + the five batch-2 stories). **That branch's PR #190 merged while this plan was being written:** GitHub `main` is now `ce71984` = `819993e` + one commit that only adds five entries to `delivery/stories.json` + the merge commit (`git diff --name-only 819993e ce71984` lists only `delivery/stories.json`). So the base is in main, and none of this story's files differ between the two. The builder still branches from `819993e`, the base the six stories share.
One of six admin-console stories planned at the same time, built on six branches, then combined into one branch and one PR.
Plan only: no branch, no worktree, no commit, no ClickUp write, no server contacted. The planner did try the change in a scratch copy of `819993e` (see "What the planner proved").

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. How does an unfinished setup show on the admin home?** Today it is one sentence with a text link. The card leaves the look to product review.
- A ⭐ Its own box: heading, next step, Continue setup button
- B A, plus all three steps listed with done / next marks
- C Only make the link a button (no heading, no step)

**Q2. Where does that box sit?**
- A ⭐ First box, above "Connect Leorna clients"
- B Where the line is today, under "Connect Leorna clients"

**Q3. Where does Continue setup take the admin?**
- A ⭐ To the next step on the setup page (jumps to it)
- B To the top of the setup page, as today
- C A, plus a "Next step" tag on that step (a sibling's page)

**Q4. Justin's Sprint 12 server has setup finished, so the new box cannot show there.** Making it unfinished would mean deleting its data.
- A ⭐ Show the box on a local server built from the same code
- B Fresh second install to see it live (new cloud resources)

With A the live server still gets a check: its finished home must be unchanged.

## Playback

Yan, walking through a fresh local server, nearly missed the one thing a new admin has to do first. The admin home said "Setup: 1 of 3 done. Continue setup": a sentence with a small text link, in a plain box, third on the page, under the big "Connect Leorna clients" box. The hunt saw the same on Justin's own fresh install.

After this story, while setup is unfinished:
- The setup box is the first box on the admin home (after the demo-install note). It has a heading, "Finish setting up your workspace".
- It says how far setup is ("Setup: 1 of 3 done.") and names the next step with the setup page's own number and title, plus one sentence on what to do there.
- "Continue setup" is the box's one link, drawn like the page's main button (same size and colours as "Sign out securely"), and it opens the setup page at that step.
- Everything else on the home stays exactly as it is: nothing is hidden, covered or moved, apart from the setup box moving up.

Once setup is finished nothing changes: the same line "Setup complete. Review setup · Start the quick start" in the same place.

What the box says, by state (number and title are the setup page's own headings):

| Setup state | Progress line | Next-step line |
|---|---|---|
| Scaleway not connected, no database | Setup: 1 of 3 done. | **Next: 2. Database.** Connect Scaleway to create a new database, or connect an existing database. |
| Scaleway connected, no database | Setup: 1 of 3 done. | **Next: 2. Database.** Create a new database, or connect an existing database. |
| Database being created | Setup: 1 of 3 done. | **In progress: 2. Database.** Your new database is being created. This can take a few minutes. |
| Last database attempt failed | Setup: 1 of 3 done. | **Next: 2. Database.** The last attempt to create a database failed. Check the settings and try again. |
| Database ready, base pack not loaded | Setup: 2 of 3 done. | **Next: 3. Base pack.** Load the Leorna base pack into your catalog. |
| Base pack loaded, no database (rare) | Setup: 2 of 3 done. | **Next: 2. Database.** Connect Scaleway to create a new database, or connect an existing database. |

Planner's pictures of the prototype (test data, not a server): `~/.hermes/plans/leorna/evidence/1k5ntztyn18/planner/head-unfinished-1-1280.png` (after), `base-unfinished-1-1280.png` (before), `head-unfinished-1-390.png` (phone width).

## Acceptance criteria

The card has two rough criteria; they are kept word for word and marked **card**. The third is written by the planner and marked **proposed**. No AC is `(live)`: an agent can run every check (the box itself on a local server, see Q4).

- AC1 (card): An admin with incomplete setup can identify the next setup action from the home page. — test `TestAdminHomeNamesNextSetupStep`
  Verify: unit test, no database, never skips: for each of the six unfinished states in the table above, the home's setup box says exactly that state's next-step line, and names one step only; that step is the setup page's first step not marked done, under the heading the setup page gives it ("2. Database", "3. Base pack"); when the sentence offers an existing database, the setup page offers one in that state. A finished home has no next-step line. Local server (step U1 of the check script): a server built from the head with setup not started shows "Next: 2. Database." and its sentence; screenshot `ac1-home-next-step.png` (the box).
- AC2 (card): The current progress and next step remain clear without obscuring the rest of the admin workspace. — test `TestAdminHomeSetupBoxLeavesRestOfHomeInPlace`
  Verify: unit test, no database, never skips: in each unfinished state the one setup box holds the heading "Finish setting up your workspace", the count "Setup: N of 3 done." (N equals the steps the setup page shows done), the next-step line and Continue setup, in that order; the box comes after the greeting and the demo-install note and before "Connect Leorna clients", the update box and "Your account"; it is an ordinary box (no script, no dialog, no inline style, and no fixed, sticky or layered positioning in its styles); and with the setup box taken out, the unfinished home is the same page as the finished home. Local server (step U2): at 1280 and 390 px wide no box overlaps another, the setup box fits its width, and every link and button outside it can still be clicked; screenshot `ac2-home-whole-unfinished.png` (whole home).
- AC3 (proposed): On an unfinished home, Continue setup is the setup box's only link, is drawn as the page's main button (at least 44 px tall, in the colours of "Sign out securely", with a visible focus ring) and opens the setup page at the step named as next; a finished home has no Continue setup. — test `TestAdminHomeContinueSetupIsTheMainButton`
  Verify: unit test, no database, never skips: in each unfinished state the box's only link is Continue setup, pointing at `/admin/setup#step-database` or `/admin/setup#step-pack` to match the named step; the setup page has exactly one element with that id; the link's height floor, background, text colour, weight and corners are the page's `button` rule's, its height floor is 44px, and it has a focus outline. Local server (step U3): the button measures at least 44 px tall at 1280 and 390 px wide, has the same colours as "Sign out securely", is reached with the Tab key and shows its focus ring, and Enter opens the setup page with "2. Database" in view; screenshots `ac3-continue-setup-button.png` (the box at phone width, button focused) and `ac3-lands-on-step.png` (the setup page as it opens).

All three fail on `819993e` today with real per-test FAIL lines (the test file compiles on the base) and pass with the change: `evidence/1k5ntztyn18/planner/red-base-819993e.log`, `green-prototype.log`.

Supporting tests (not ACs): `TestProgressNext` (which step is next, from setup facts) and `TestAdminHomeSetupBoxOnTheRealPageWithPostgres` (the box on the page a signed-in admin gets, through a real setup, with another workspace keeping its own box).

## Current behaviour (file:line on `819993e`; the gap is still there)

The batch-2 work changed the home's header, greeting and "Your account" box but left the setup line as Yan saw it:
- `internal/web/handler.go:881-883`: the setup box. Unfinished, it renders `<p>Setup: {{.Setup.Done}} of 3 done. <a href="/admin/setup">Continue setup</a></p>`: a sentence and a plain link, no heading, no step named.
- `internal/web/handler.go:880`: the "Connect Leorna clients" box comes before it, so the setup line is the third box (after the demo-install note at `:879`).
- The page has no style for links; its one button look is the `button` rule at `handler.go:868` (44 px tall, teal).
- The home already knows each step's state: `adminPageData.Setup` is an `*onboarding.Progress` (`handler.go:624`, filled at `:652-657` from `setupState`, `internal/web/setup.go:111`), with `Database` and `Pack` statuses (`internal/onboarding/state.go:42-50`). It only prints `Done`.
- The setup page has the steps as `id="step-database"` under `<h2>2. Database</h2>` (`internal/web/setup.go:492-493`) and `id="step-pack"` under `<h2>3. Base pack</h2>` (`setup.go:517-518`), so a link can open a step today.

One existing test pins the old link and changes with it: `internal/web/setup_test.go:257` requires `href="/admin/setup"` in the unfinished box. The other pins keep passing unchanged (checked on the prototype with a database): the box's opening tag `<section class="card" id="setup-banner">` (`setup_test.go:179`, used by `setup_auto_test.go:157` and `quick_start_test.go:124`), "1 of 3" (`setup_test.go:257`), "Setup: 2 of 3 done." (`setup_auto_test.go:324`), "Setup complete" (`setup_test.go:279`, `setup_auto_test.go:170`) and the quick-start link (`quick_start_test.go:92`).

When does a real server show an unfinished setup? A server not made by the installer (no auto-setup) until its admin finishes the wizard: Yan's case, "1 of 3". An installer-made server only when the base pack load at sign-in failed: "2 of 3". Justin's Sprint 12 server shows "Setup complete" (Q4).

Not a schema, API or security-rule change: no migration, no `contracts/` edit, no new route, no script, no new database read, the Content-Security-Policy unchanged.

## The change

1. **Which step is next** (`internal/onboarding/state.go`): a small `NextStep{Number, Key, Status}` and `Progress.Next()`: the database step until a database is ready, then the base pack step, and nothing once setup is finished.
2. **The box** (new file `internal/web/admin_home_setup.go`): two constants, the box's style and its HTML, like `clientURLCSS` and `clientURLCardHTML` in `admin_ui.go`. All its text is fixed; nothing a person typed is shown.
3. **The home** (`internal/web/handler.go`, three small edits in `adminTemplate`): include the style after the `.card` rule; include the box before the "Connect Leorna clients" box; the old box at `:881-883` now renders only for a finished setup. `adminPageData`, `admin()` and every other line stay as they are.
4. **Tests**: one new file with the three AC tests, one with the Postgres walk, one with `TestProgressNext`; one existing assertion updated.

The setup page (`internal/web/setup.go`) is not edited.

## Tasks (in order; test first; each RED seen failing for the right reason)

Builder reads first: `leorna/references/repeat-mistakes.md`, `feature-dispatch/references/repeat-mistakes.md`, `leorna-control-plane-workflow.md` (Postgres test container) and `leorna/references/gates.md`. Go is `~/.local/leorna-toolchain/go1.27.5/bin`. Every `go test` run is capped: `systemd-run --user --scope -q -p MemoryMax=4G -p MemorySwapMax=0 …`. The planner's files are in `~/.hermes/plans/leorna/evidence/1k5ntztyn18/planner/` (called `planner/` below); builder receipts go to `…/1k5ntztyn18/builder/`.

**Task 0. Worktree.** `git -C ~/Leorna/leorna-control-plane worktree add ~/Leorna/1k5ntztyn18-continue-setup-findable -b feat/1k5ntztyn18-continue-setup-findable 819993edb0fd99a955eea3676a1d5216d145d0ce`. Do not branch from `main` and do not fetch or fast-forward anything: the base is that commit on purpose. Check `git log -1 --format=%H` is `819993e…` and `git config user.email` is the Leorna identity. Start your own Postgres test container (your own name, e.g. `b3-n18-b-pg`; image and settings as `~/Leorna/1k5ntztwv8w-hunt/driver/local/up.sh` uses; database `leorna_test`) and export `LEORNA_TEST_DATABASE_URL`.

**Task 1. The AC tests, RED.** Copy `planner/admin_home_setup_next_test.go` to `internal/web/admin_home_setup_next_test.go` byte for byte (its sha256 is in `planner/SHA256SUMS`). It holds the six unfinished states, helpers named `homeSetup…`, `homeWithSetup`, `setupPageFor`, `unfinishedSetup(s)`, `finishedSetupFacts`, `assertFinishedHomeUnchanged`, and the three AC tests. It calls nothing the change adds, so it compiles on the base. Run:
`go test ./internal/web -run 'TestAdminHomeNamesNextSetupStep|TestAdminHomeSetupBoxLeavesRestOfHomeInPlace|TestAdminHomeContinueSetupIsTheMainButton' -count=1 -v`
Expected: three `--- FAIL` lines (not a build failure), for the reasons in `planner/red-base-819993e.log`. Save the run as `builder/red-819993e.log` with an `EXIT=` line.

**Task 2. Which step is next.** Copy `planner/state_next_test.go` to `internal/onboarding/state_next_test.go` (RED here is a build failure, `undefined: NextStep`: it tests a function that does not exist yet; say so in the log). Then in `internal/onboarding/state.go`, just above `func databaseStatus`, add:
```go
// NextStep is the setup step an administrator does next.
type NextStep struct {
	// Number is the step's number on the setup page: 2 or 3, and 0 when setup is finished.
	Number int
	// Key is "database" or "pack"; the setup page's step has the id "step-" + Key.
	Key string
	// Status is that step's state.
	Status Status
}

// Next is the first step that is not done. Sign-in is always done, so it is the database
// step until a database is ready and the base pack step after that. A finished setup has no
// next step: the zero NextStep.
func (progress Progress) Next() NextStep {
	switch {
	case progress.Database != Done:
		return NextStep{Number: 2, Key: "database", Status: progress.Database}
	case progress.Pack != Done:
		return NextStep{Number: 3, Key: "pack", Status: progress.Pack}
	default:
		return NextStep{}
	}
}
```
`go test ./internal/onboarding -count=1 -v`: `TestProgressNext` and `TestEvaluate` PASS.

**Task 3. The box on the home.**
- Copy `planner/admin_home_setup.go` to `internal/web/admin_home_setup.go` (constants `homeSetupNextCSS` and `homeSetupNextHTML`).
- `internal/web/handler.go`, in `adminTemplate`:
  - after the `.card { … }` rule (`:865`) add the line ``    ` + homeSetupNextCSS + ` ``;
  - between the demo-install note (`:879`) and ``    ` + clientURLCardHTML + ` `` (`:880`) add the line ``    ` + homeSetupNextHTML + ` ``;
  - replace `:881-883` (the old box) with the finished-only box:
    ```
        {{if .Setup}}{{if .Setup.Ready}}<section class="card" id="setup-banner">
          <p>Setup complete. <a href="/admin/setup">Review setup</a>{{if .QuickStart}}{{if ne .QuickStart.Status "done"}} · <a id="quick-start-banner" href="/admin/quick-start">{{if eq .QuickStart.Status "skipped"}}Resume quick start{{else}}Start the quick start{{end}}</a>{{end}}{{end}}</p>
        </section>{{end}}{{end}}
    ```
    The "Setup complete…" sentence, its links and the tag `<section class="card" id="setup-banner">` stay byte for byte; only the unfinished branch leaves this block.
- `internal/web/setup_test.go:257`: `href="/admin/setup"` becomes `href="/admin/setup#step-database"`.
The exact result of Tasks 2 and 3 is `planner/prototype-fix.patch` (applies to `819993e` with `patch -p1`); type the edits, then compare with it. Run the Task 1 command: three PASS (`builder/green-<sha7>.log`).

**Task 4. The real page.** Copy `planner/admin_home_setup_next_postgres_test.go` to `internal/web/`. With the database URL set, `go test ./internal/web -run 'TestAdminHomeSetupBoxOnTheRealPageWithPostgres|TestSetupWizardWithPostgres|TestAutoSetup|TestOpeningSetupPageChangesNothing|TestQuickStart' -count=1 -v`: all PASS, none SKIP. Then `go test ./internal/web ./internal/onboarding -count=1 -timeout 3600s` with and without the database URL (the long timeout is `gates.md`'s: on a loaded desktop the package passes go's 10-minute default), `go vet ./...`, `gofmt -l .` empty, `go build ./...`.

One commit for Tasks 1-4: `feat(1k5ntztyn18): the admin home names the next setup step and shows Continue setup as its main button`.

**Task 5. Prove the tests can fail.** Run `python3 planner/mutants.py <worktree>` (it applies 21 deliberate breaks one at a time, restores each, and prints who caught it; it starts `go test` under the memory cap itself). Expected: 21 `KILLED by …` lines and `files restored: True`, as in `planner/mutants-prototype.log`; `git status --porcelain` empty afterwards. Save as `builder/mutants.log`.

**Task 6. Local servers, the check script, pictures.**
- Build `./cmd/control-plane` from the head and start the hunt's two local instances with a copy of `~/Leorna/1k5ntztwv8w-hunt/driver/local/up.sh` in your scratch (the hunt repo is read only): instance **m** (dev mode, no auto-setup: setup unfinished, "1 of 3") and instance **i** (dev mode + auto-setup: setup finished). Build the same two from a clean export of `819993e` for the "old code" runs.
- Write `~/.hermes/plans/leorna/evidence/1k5ntztyn18/live/check-setup-box.mjs`, modelled on `~/.hermes/plans/leorna/evidence/1k5ntztyuna/live/check-plain-words.mjs` (same arguments `--address-file <file> --out <folder> [--only <step>]`, same demo sign-in and sign-out, same masking, same refusal to save an image while an address, email, id, handle or token is readable; it never prints the address). It writes nothing on the server: it only signs in, reads pages, follows one link and signs out. Steps, one `<step> PASS` or `<step> FAIL` line each, plus `<out>/results.json`:
  - **U1** (unfinished server): the setup box's text is the heading, "Setup: 1 of 3 done.", "Next: 2. Database. Connect Scaleway to create a new database, or connect an existing database." and "Continue setup"; on the setup page the first step not done is "2. Database". Picture `u1-next-step.png`.
  - **U2** (unfinished server), at 1280×800 and 390×844: the setup box's top is above the "Connect Leorna clients" box's top; no two boxes in `main` overlap; the setup box is not wider than the window; the box and everything in it has computed `position: static`; every link and button outside the box, scrolled into view, is the element at its own centre (nothing covers it). Picture `u2-home-whole.png` (whole page, 1280).
  - **U3** (unfinished server), at both sizes: `#continue-setup` is at least 44 px tall; its computed background and text colours equal the "Sign out securely" button's; pressing Tab from the top of the page reaches it and its outline is then 3 px; Enter opens an address ending `/admin/setup#step-database` and the "2. Database" heading is inside the window. Pictures `u3-button.png` (390 wide, focused) and `u3-lands-on-step.png`.
  - **F1** (finished server): the home has exactly one setup box, its text starts "Setup complete. Review setup", there is no Continue setup and no "Finish setting up your workspace", and the box is below "Connect Leorna clients" as before. **F0**, in the same step's results: the home's style holds `a.setup-continue` (true on this story's code, false on older code: it proves which build answered). Picture `f1-finished-home.png`.
  - **F2** (finished server): the setup page says "3 of 3 steps done" and still has one `#step-database` and one `#step-pack`.
- Prove the script locally: head, instance m: U1-U3 PASS; head, instance i: F1 (F0 true) and F2 PASS; `819993e`, instance m: U1-U3 FAIL; `819993e`, instance i: F1 passes with F0 false (the finished home is unchanged by design). Keep the four `results.json` in `builder/local/`.
- Pictures into `builder/`, from the head's local servers: `ac1-home-next-step.png` (= U1's), `ac2-home-whole-unfinished.png` (= U2's), `ac3-continue-setup-button.png` and `ac3-lands-on-step.png` (= U3's). For the states a local server cannot be put in (database being created, failed, base pack next), a scratch-only test file (never committed; delete it and check `git status --porcelain` is empty) writes `homeWithSetup(t, state.facts)` to a file per state; open them in Chrome and save `extra-state-<name>.png`, cropped to the box.
- Look at every picture before keeping it: the email and the "Connect Leorna clients" address masked, no address bar, no id, no token; no banner, caption or note added to any image.

**Task 7. Checks, then stop.** By the batch rule, the builder runs its own checks only: the three AC tests and the two supporting tests by name with `-v -count=1` on the head (`builder/ac-<sha7>.log` with `EXIT=`), the two touched packages with the database (Postgres tests read as PASS, not SKIP, from `-v` or `-json`), `go vet ./...`, `gofmt -l .`, `go build ./...`. `git diff --name-only 819993e...HEAD` lists no `.github/` path, no migration and no `contracts/` file. A terminal picture `gates-<sha7>.png` of that run. No full `make check` (the combine agent runs it once), no live check, no `delivery/stories.json` edit, no push.

**Task 8. Docs & records (last).** Commit `docs(1k5ntztyn18): the admin home's unfinished-setup box`.
- `internal/web/README.md`, "## Setup wizard", the bullet at `:235-237` ("`/admin` shows a banner, …"): rewrite to say that an unfinished setup is the first box on `/admin`, headed "Finish setting up your workspace", with "Setup: N of 3 done.", the next step by the setup page's number and title (`onboarding.Progress.Next`), one sentence on what to do, and "Continue setup" as a button that opens `/admin/setup#step-<database|pack>`; a finished setup keeps the "Setup complete" line under "Connect Leorna clients"; the box only appears when setup is wired, and the home still renders without it when setup state can't be read. Name the tests. At `:243` ("the banner says "Setup: 2 of 3 done" …") add that it names the base pack as the next step.
- `README.md:400` ("or follow the "Continue setup" banner on `/admin`") and `:413` ("Setup: 2 of 3 done") both stay true: leave `README.md` unedited (the database-paths sibling edits `:401-402`, so an edit at `:400` would be a certain conflict for no gain); re-read both lines on the head and say so.
- `internal/onboarding/README.md`: after the list that ends "Setup is ready when the database and the pack are both done." add one line: `Progress.Next()` names the step to do next (the database step until a database is ready, then the base pack step; none once setup is ready), which the admin home's setup box shows; and add `TestProgressNext` to the "Verification:" sentence.
- After the docs commit, rerun Task 7's commands on the new head (the commit changes no Go file) and save them under the new sha7. **Then stop at `ready-for-review`.**
- `delivery/stories.json`: the entry `"1k5ntztyn18": {"name": "Admins can clearly find Continue setup when setup is incomplete", "prs": {"LeornaAI/leorna-control-plane": [<PR number>]}}` is appended as text at the end by the finisher of the combined branch, once the PR exists (not by this builder).
- Hand-over drafts by the finisher (never pushed or posted unasked): this story's part of the combined PR text, and the closing comment below.
- Shared notes (`leorna-workflow.md`): the story's state, by the main session.

## Touched files

Source: `internal/onboarding/state.go` (new `NextStep`, `Progress.Next`), `internal/web/admin_home_setup.go` (new), `internal/web/handler.go` (`adminTemplate` only: one line after `:865`, one line after `:879`, and `:881-883`).
Tests: `internal/web/admin_home_setup_next_test.go` (new), `internal/web/admin_home_setup_next_postgres_test.go` (new), `internal/onboarding/state_next_test.go` (new), `internal/web/setup_test.go` (one assertion, `:257`).
Docs and records: `internal/web/README.md`, `internal/onboarding/README.md`; `delivery/stories.json` (finisher, combined branch).
Not touched: `README.md`, `internal/web/setup.go`, `internal/web/admin_ui.go`, `internal/web/quick_start.go`, `adminPageData`, `admin()`, migrations, `contracts/`, `.github/`, the client repo, `deploy/local/`.

## Pipeline and timing (Justin's rule)

Full pipeline. The builder builds test-first now (tests are part of the build) and stops at `ready-for-review`. **No review, verifier, auditor or live check runs for this story until the previous batch's PR (#190) has merged and the six stories are combined into one branch.** #190 merged on 2026-12-13 (main `ce71984`), so what is left to wait for is the six builds and the combine. Then, on the combined branch (made from the then-current main): the full gates once (combine agent), review → fix until `MOVE ON`, one redeploy to the Sprint 12 server, verifier, blind auditor, `ac-check.sh`, live click-through, one PR.

Forecast for the builder: 50-80 minutes (edits and tests about 15, the two packages with a database about 10, the mutants about 10, local servers, the script and pictures about 35).

## Checks on servers (run by agents; the planner contacted no server)

**When:** after the six are combined, the combined head is reviewed clean, and it is redeployed with route (a) of `~/.hermes/plans/leorna/live/sprint12-redeploy-recipe.md` (one round of Justin's installer clicks). First the verifier (`--out <evidence>/verifier/…`), then, separately, the blind auditor (`--out <evidence>/auditor/…`).

**The box itself, on a local server (Q4 A).** Justin's server has setup finished and keeps its data through a redeploy, so it cannot show an unfinished setup. Each of the two agents builds `./cmd/control-plane` from the combined head, starts instance m (setup unfinished) with its own Postgres container and its own scratch, and runs `check-setup-box.mjs` steps U1-U3 there (`--out …/local/`); then the same on a clean export of the base for the "old code" result (U1-U3 FAIL). This is the real server binary and a real database, only not Justin's cloud server. The verifier also runs every AC test on the base.

**Justin's Sprint 12 server (read only).** Each agent reads the address from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` (mode 600) and never prints it, and first proves the deployed commit contains this story's head (`git merge-base --is-ancestor <story head> <deployed commit>`, from the deploy record in `sprint12-deploys.md`).

**Deployer's before/after probe for this story:** signed in, does `/admin` hold `a.setup-continue` in its style? Before (current image): no. After (combined candidate): yes.

| # | Proves | Steps (`check-setup-box.mjs`, `--out …/live/`) | Expected | Picture |
|---|---|---|---|---|
| L1 | a finished home is unchanged, on the new build | F1: sign in with the demo sign-in; open the admin home | One setup box, "Setup complete. Review setup" (plus the quick-start link when it is not done), no Continue setup, below "Connect Leorna clients"; F0 true | `live/f1-finished-home.png` |
| L2 | the link targets exist on the deployed setup page | F2: open the setup page | "3 of 3 steps done"; one `#step-database`, one `#step-pack` | `live/f2-setup-page.png` |

**What is written and undone:** nothing. The script signs in, reads two pages and signs out; no form is sent. Run it when no sibling's live check is mid-run on the same pages (the shared live lock).

**Privacy:** the home shows the admin's email and, in "Connect Leorna clients", the server's address. The script masks them before every picture and refuses to save one where an address, email, id, handle or token is still readable. Never the shared DEV server, Christian's or Yan's.

**Justin's part:** only the installer clicks of the one redeploy round. Nothing is tagged `(live)`.

## Overlap and merge order (for the combine step)

With `819993e` itself (already in this story's base, so no conflict; these must stay as they are): the batch-2 home (`Admin console`, `id="home-lead"`, "Your account") and the setup page's "3. Base pack" heading. This story's tests read `id="home-lead"`, `id="demo-install-notice"`, `id="client-url-title"`, `id="update-banner"`, `id="session-title"` and the setup page's `<h2>2. Database</h2>` and `<h2>3. Base pack</h2>`.

With the five siblings (the first two rows were checked against those planners' saved plans, `1k5ntztyunh-admin-home-grouped.md` and `1k5ntztyn19-database-paths-compare.md`, as they stood at 22:16 on 2026-12-13; both name this story's block the same way):

| Sibling | Its page | Shared with this story | What to expect |
|---|---|---|---|
| `1k5ntztyunh` admin home pages grouped | `/admin` | `internal/web/handler.go`, `adminTemplate`. Its plan adds one line ``    ` + adminPagesHTML + ` `` after the update box (`:886`) and deletes the links row (`:890`), with its markup and style in a new file `admin_home_pages.go`. This story adds one line after `:865` (in the `<head>` style), one line after `:879`, and rewrites `:881-883`. Three unchanged lines (`:884-886`) lie between the two stories' edits. Its plan gives this story "the setup box (L881-883) and anything it adds to the `<head>` style"; the one line after `:879` (the unfinished box moves above "Connect Leorna clients", Q2 A) is the only edit outside that, and it is seven lines away from the sibling's. | No text conflict expected. **Boundary:** the setup box (`<section class="card" id="setup-banner">`, both the unfinished and the finished one) is this story's; the links, the "Pages" box and "Your account" are the sibling's. While setup is unfinished the setup box **is** the home's first step, so the sibling should not add a second "start here" for that state. The sibling's order test (`TestAdminHomePutsPagesAfterTheNextStep`: setup box before "Pages") holds in both of this story's places for the box. To run after the merge: this story's second AC test compares the home outside the setup box between unfinished and finished, so a sibling box that differs between those two states turns it red, which is the point. The sibling's link reader already drops the `#…` part of an address, so `/admin/setup#step-database` reads as the Setup page. |
| `1k5ntztyn19` compare the two database paths | `/admin/setup`, step 2 | No file in common: this story does not edit `internal/web/setup.go`. It relies on that page keeping `<section class="step step-…" id="step-database">` with `<h2>2. Database</h2>`, `id="step-pack"` with `<h2>3. Base pack</h2>`, and the words "existing database" in step 2 while no database is ready. The sibling's prototype keeps all of these ("Create a new database", "Connect an existing database"), and this story's sentences use the same words. | Clean merge expected. If the sibling renames a step heading or its id, `TestAdminHomeNamesNextSetupStep` and `TestAdminHomeContinueSetupIsTheMainButton` fail on the combined head: then the home's title or link follows the setup page (one word in `admin_home_setup.go` and the test table). Both stories edit `internal/web/setup_test.go` in different places (this one: `:257` only). `README.md`: the sibling edits `:401-402`; this story leaves the file alone, so the adjacent-line conflict its plan expects at `:400` does not happen. `internal/web/README.md`: this story `:235-237` and `:243`, the sibling `:207`, `:215-216`, `:302` and a new paragraph before `:300`: no shared line. |
| `1k5ntztyun5` approve the client version | `/admin/client-versions` | Nothing. | Clean merge expected. |
| `1k5ntztyukt` Updates release feed | `/admin/updates` | The home's update box (`handler.go:884-886`) sits right under this story's edit and is not edited here; this story's tests render the home with `updateBanner{Available: "9.9.9"}`. | Clean merge expected. If it changes the `updateBanner` type's fields, `homeWithSetup` in this story's test follows (one line). |
| `1k5ntztyn1a` change history filters | `/admin/audit` | Nothing. | Clean merge expected. |
| All six | | `internal/web/README.md` (this story rewrites one bullet in "Setup wizard", `:235-237`, and adds a clause at `:243`); `delivery/stories.json` (one append of six entries on the combined branch); new test files in package `web`. | READMEs: keep every story's text. Two stories' test helpers with the same name merge clean but don't compile: run `go vet ./internal/web` on the trial merge. This story's names in package `web`: constants `homeSetupNextCSS`, `homeSetupNextHTML`, `homeSetupConnectFirst`, `homeSetupHeading`; type `unfinishedSetup`; variables `unfinishedSetups`, `finishedSetupFacts`, `homeSetupProvisioning`, `homeSetupFailed`, `homeSetupReady`, `homeSetupBox`, `homeSetupTag`, `homeSetupLink`, `homeSetupStyle`, `homeSetupCSSRule`, `homeSetupStepBlock`, `homeSetupStepTitle`; functions `homeWithSetup`, `setupPageFor`, `homeSetupBoxOf`, `homeSetupText`, `homeSetupSteps`, `assertFinishedHomeUnchanged`. In package `onboarding`: `NextStep`, `Progress.Next`. It reuses `newTeamsTestHandler`, `newFakeOrgRepo`, `teamsTestCSRF`, `newSetupFixture`, `assertStep`, `databaseForm`. |

After the combine, rerun this story's three AC tests and two supporting tests by name, plus `TestSetupWizardWithPostgres`.

**Suggested merge order:** this story first and `1k5ntztyunh` right after it (the two that touch the home, back to back, as that plan also suggests), then `1k5ntztyn19`, then `1k5ntztyukt`, `1k5ntztyun5`, `1k5ntztyn1a` in any order. Merges, never rebases. Any order works for this story's text.

With other answers: Q2 B drops the one inserted line before the "Connect Leorna clients" box (the box stays at `:881`); Q3 C would also edit `internal/web/setup.go` (the step sections), a likely conflict with `1k5ntztyn19`: merge that story first.

## Choices and assumptions

- The count keeps its words, "Setup: N of 3 done.", so nothing that reads it today changes.
- The step titles are the setup page's own ("2. Database", "3. Base pack"); a test ties the two pages together.
- The button keeps the words "Continue setup" in every unfinished state, also while a database is being created (the setup page has the "Check again" link there).
- The box has no left bar, icon or colour of its own: the heading and the page's main button colour carry it. No new colour enters the page.
- The link is a link, not a form button: it only opens a page.
- The heading is an `h2`, like "Connect Leorna clients" and "Your account".
- The quick start page's own "Continue setup" link (`quick_start.go:319`) and the setup page are left as they are.
- One feature commit and one docs commit on `feat/1k5ntztyn18-continue-setup-findable`; the combine step merges the branch.

## Risks

- **The box can't be seen on Justin's server** (Q4). Its proof is a local server from the same code plus the tests; the live check covers only the finished home.
- **Combine with the admin-home sibling.** Both edit `adminTemplate`; see Overlap for the boundary and the two tests to rerun.
- **Wording pinned by tests on purpose.** The six sentences and the heading are in the test table; a later wording change edits `admin_home_setup_next_test.go` and the Postgres walk.
- **A database stuck "being created"** (a known limit, `internal/web/README.md:230-234`) now shows as "In progress: 2. Database." at the top of the home for as long as it is stuck. It was "Setup: 1 of 3 done." before; no worse, but more visible.
- **Evidence leaks.** The home shows an email and the server's address; every picture is masked and looked at before use.
- **Tests that silently skip.** The three AC tests need no database; the Postgres walk does: read PASS, not SKIP.
- **A loaded machine.** `./internal/web` with a database took 5 minutes once and ran past go's 10-minute default once while six planners ran; use `-timeout 3600s` (`gates.md`).

## What the planner proved (scratch copy of `819993e`, nothing in the repo touched)

Files in `~/.hermes/plans/leorna/evidence/1k5ntztyn18/planner/`:
- `admin_home_setup_next_test.go`, `admin_home_setup_next_postgres_test.go`, `state_next_test.go`, `admin_home_setup.go`: the files for Tasks 1-4; `SHA256SUMS` lists them.
- `prototype-fix.patch`: every source and test edit of Tasks 1-4 against `819993e`.
- `red-base-819993e.log`: the AC test file alone on a clean export of `819993e`: the three AC tests each FAIL (`EXIT=1`), no build failure.
- `green-prototype.log`: with the patch and a database: the three AC tests, `TestProgressNext`, `TestEvaluate`, the Postgres walk, `TestSetupWizardWithPostgres` and the auto-setup, quick-start and admin-home tests PASS (`EXIT=0`).
- `mutants.py` and `mutants-prototype.log`: 21 deliberate breaks, 21 caught, files restored.
- `web-db-prototype-summary.txt`: the whole `./internal/web` and `./internal/onboarding` packages with the planner's own throwaway Postgres (removed afterwards): 447 tests passed, 0 failed, 17 skipped by their own guards (Chrome, another service or a live server), `EXIT=0`; the web package took 627 s on the loaded desktop. An earlier run, before the old link's pin was updated, had exactly one failure: `TestSetupWizardWithPostgres` at `setup_test.go:257`, the pin named above. So no other database-backed test pins the old box.
- `go vet`, `gofmt -l` and `go build ./...` clean.
- Pictures of the home rendered from the tests' own data, before and after: `base-*.png`, `head-*.png`. The finished home's picture is byte for byte the same before and after (`base-finished-1280.png`, `head-finished-1280.png`).

Not run by the planner: `make check` (lint, audit, the other packages), a server, the check script, any live check.

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `ux-frontend-workbench` (wording, the box's states, keyboard and size checks), `mutation-testing-discipline` (Task 5; memory cap), `playwright` (the check script and pictures).
Reviewers: `requesting-code-review`, `code-review-practice`, plus `security-best-practices` for the template (the box prints only fixed text and two fixed step keys; no value from a person or the database).
Finisher: `receiving-code-review`, `git-commit-rules`, `github`.
None of these ends with a "Mandatory Validation and Agent Defect Loop". Not needed: `frontend-accessibility-audit` (**has that loop**; the facts that matter here, target size, focus ring, keyboard reach and the page's existing button colours, are measured by step U3), `multi-tenant-auth-management` (no new read: the box uses the setup state the home already reads for the signed-in workspace, and the Postgres walk checks another workspace keeps its own box), `backend-data-migrations` and `api-contract-drift-guard` (no migration, contract untouched; both have that loop and are not loaded).

## Done bar

Every AC accepted on one reviewed head of the combined branch, each with its test and picture; the combine agent's `make check` green; the combined PR's CI green; `delivery/stories.json` holds the `1k5ntztyn18` entry with the PR number; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyn18` passes (`delivery/README.md`); the local-server steps U1-U3 and the live steps L1-L2 run by the verifier and, separately, the auditor; the closing comment drafted. The builder never pushes; nothing is posted until Justin says so, and the comment is posted only after the merge.

**Closing comment draft** (format of `clickup-evidence.md`; the finisher fills the brackets):

> ✅ Merged and done ([merge date], PR #[n], merge `[sha]`, CI "Go quality gates" [result], run [link]).
>
> WHAT WAS DONE
> While setup is unfinished, the admin home now opens with a box headed "Finish setting up your workspace". It says how far setup is, names the next step with the setup page's own number and title, says in one sentence what to do there, and has "Continue setup" as the page's main button, which opens the setup page at that step. The rest of the home is unchanged. A finished setup looks as before.
>
> WHAT WAS VERIFIED
> | Criterion | Test | Result | Picture |
> |---|---|---|---|
> | First criterion (next action from the home) | `TestAdminHomeNamesNextSetupStep` | [pass] | `ac1-home-next-step.png` |
> | Second criterion (progress and next step clear, rest not obscured) | `TestAdminHomeSetupBoxLeavesRestOfHomeInPlace` | [pass] | `ac2-home-whole-unfinished.png` |
> | Third criterion (Continue setup is the main button and opens the step) | `TestAdminHomeContinueSetupIsTheMainButton` | [pass] | `ac3-continue-setup-button.png`, `ac3-lands-on-step.png` |
>
> Also: `TestProgressNext`, `TestAdminHomeSetupBoxOnTheRealPageWithPostgres` (a real setup from start to finish, and another workspace's own box); 21 deliberate breaks, all caught; gates [make check result] (`gates-[sha7].png`).
> Run on a real server: a local server built from the merged code with setup not started showed the box, measured the button (at least 44 px tall at desktop and phone width, reachable by keyboard) and followed it to step 2 (verifier and a second, independent agent). Justin's Sprint 12 server, redeployed with this code: its finished home is unchanged and the setup page has both step targets (`f1-finished-home.png`, `f2-setup-page.png`).
>
> NOT VERIFIED
> The box on Justin's cloud server: its setup is finished and stays finished through a redeploy, so the unfinished box was shown on a local server from the same code instead.

Files to attach: the four `ac*.png`, `f1-finished-home.png`, `f2-setup-page.png`, `gates-[sha7].png` (images only).

## Other things found (not folded in)

1. **A timing test fails under load**: `TestQuickStartPickIsBoundedAndReleasesTheLockWithPostgres` (`internal/web/quick_start_test.go:1063`) wants a stalled pick stopped at its 1 s bound; with the machine at load 22 it took 4.5 s and failed once, then passed twice alone (1.04 s, 1.11 s) and in both whole-package runs. Not this story's code. Test flake, low; it can turn a gate red on a busy desktop. Logs: `planner/green-prototype-with-flake.log`, `planner/quickstart-bound-rerun.log`.
2. **Two overlapping first sign-ins leave "2 of 3" until a reload** (already logged: `evidence/1k5ntztyukj/follow-ups.md`, R1-1, `internal/web/setup.go:356`). With this story that stale home says "Next: 3. Base pack." with a button, although the pack is loading or loaded; pressing it shows the finished setup page. Low.
3. **"Connect Leorna clients" says "Not ready yet — finish setup (sign in as admin once)…"** (`internal/web/admin_ui.go:89`). That "setup" is not the three-step setup, and right under the new box it reads as if it were. Wording, low; the text is shared with the setup page.
4. **The quick start page's "Continue setup" link opens the top of the setup page** (`internal/web/quick_start.go:319`), not the open step. Idea, low.
5. **The setup page does not mark which step is next** (Q3 C). Idea, low; it is the database-paths sibling's page in this batch.
6. **Uneven gaps between boxes on the home**: "Connect Leorna clients" has a 1.5rem margin (`admin_ui.go:82`), the other boxes 2.5rem (`handler.go:865`). Cosmetic, low.
7. **PR #190 merged during planning** (main `ce71984`, about 22:20 on 2026-12-13): main is the brief's base `819993e` plus a `delivery/stories.json` record. No effect on this story; the local main checkout already points at `ce71984`.

## Skill lessons

- `feature-dispatch` (`references/batch-combine.md`, step 2): planners of one batch run at the same time, and each one's Overlap section is a guess until the siblings' plans exist. Before handing off, a batch planner reads the saved plans of the siblings that share its page (`~/.hermes/plans/<project>/<id>-*.md`) and fits its own Overlap, wording and merge order to them. Evidence: this plan first suggested the opposite merge order to `1k5ntztyunh`'s and planned an edit to `README.md:400` that `1k5ntztyn19`'s plan (lines 220-223) expected to conflict with its `:401-402`; after reading both, the order matches and that edit is dropped. Enforce: none.
