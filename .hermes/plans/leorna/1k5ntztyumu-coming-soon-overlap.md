# Bug: "Coming soon" labels overlap the AWS, Google Cloud and Azure names on the installer's provider page (ClickUp 1k5ntztyumu)

Plan by the planner, 2026-12-14. Repo: `~/Leorna/leorna-control-plane`. Base: `b348ebc9f23672e9ba7307bb4e5ddc181878d453` (batch 3's head; GitHub main is `4bf878b`, an ancestor of it, read 2026-12-14). Pipeline: Full, as one of the seven batch-4 stories. Nothing is built yet.

## Questions for Justin

The plan is written as if the starred answers were chosen, so "go" needs no re-plan.

**Q1. Where does the label go?** Pictures of all three, drawn in Windows Chrome: `~/.hermes/plans/leorna/evidence/1k5ntztyumu/planner/pictures/option-a-under-windows-1280.png`, `option-b-own-row-windows-1280.png`, `option-c-one-column-windows-1280.png`.
- **A ⭐ Under the name and description, in each tile**
- B In its own row above the name, at the right
- C One tile per row, label beside the name

Why A: it is the smallest change that can never overlap again, the card grows by only 42 px (417 → 459), and the name is read before the label. C looks clean too but makes the card 609 px tall. B or C needs a new plan round (the two AC tests pin "under the name").

**Q2. Windows narrower than about 700 px** (found while measuring, not on the card: the right-hand tiles are cut off there today, with or without this fix):
- **A ⭐ Leave it; list it as its own card**
- B Fix it in this story too

## Playback

On the installer's second page ("Choose your cloud platform"), the grey "COMING SOON" labels sit on top of the names "Amazon Web Services", "Google Cloud" and "Microsoft Azure", so the names can't be read whole. You want the names readable, with the label beside or under them. The card has no acceptance criteria, so the two below are proposed.

## Acceptance criteria (proposed)

- AC1 (proposed): Given the installer's "Choose your cloud platform" page in a 1280 × 860 window (the size of the card's picture), when it shows, then on the Amazon Web Services, Google Cloud and Microsoft Azure tiles the whole name is readable with nothing on top of it, and each "Coming soon" label sits under its tile's name and description, in line with the name's left edge, inside its tile, touching neither the name, the description nor the icon. Test: `TestAC1ComingSoonLabelsSitUnderTheProviderNames`
  Verify: an integration test in `internal/launcher` (no database, no cloud, no installer process). It serves the installer's real page handler on a local address, opens `/providers` in headless Chrome at 1280 × 860 and, for the three "Coming soon" tiles, asks the browser which element is on top at five points along each line of the name (it must be the name), compares the boxes of label, name, description and icon (no two may touch), and checks the label starts under the description, within 1 px of the name's left edge, inside the tile, the tile inside the card, the name not cut off, the label shown and not positioned. Expected on the new code: `--- PASS`. Expected on the old code: `--- FAIL` with lines like `Amazon Web Services: the name is covered at (848,368) by "pill soon"` (recorded: `evidence/1k5ntztyumu/planner/logs/red-base-b348ebc.log`). Picture: `ac1-providers-1280x860.png`, the page itself as that test saves it.
- AC2 (proposed): Given the same page in a small window (720 × 600) and in larger ones (1024 × 640, 1280 × 860, 1920 × 1080), when it shows, then all four tiles, Scaleway's "Available" included, place their label the same way as in the first criterion, the four tiles are one size and stay inside the card, the whole card is in view, and clicking Scaleway's "Available" label still starts the Scaleway sign-in exactly once. Test: `TestAC2AllFourProviderLabelsFitInSmallAndLargeWindows`
  Verify: the same kind of test, same file. It repeats every check of the first test on all four tiles at the four window sizes, then requires the four tiles to be the same width and height (within 0.5 px), the card to lie wholly inside the window, the Scaleway tile to still be the button the page script listens on, and one click on the "Available" label to send exactly one `POST /install/start` to the local handler and show the "Opening Scaleway sign-in…" line with no error. The handler's install step is the test's own empty function: nothing is started and nothing leaves the machine. Expected on the new code: `--- PASS`. Expected on the old code: `--- FAIL` (the three names covered at every size; "Available" not under its name). Picture: `ac2-providers-720x600.png` (the smallest window), plus the other three sizes beside it.

Both tests need a Chrome binary and skip without `LEORNA_TEST_CHROME_BIN`, like the repo's other browser tests, so CI does not run them. What CI runs is the supporting test `TestProviderLabelsStayInTheTextFlow` (same file, no browser): it fails if the label is ever positioned again or moved out of the text block. It is a guard, not a criterion.

No criterion is tagged live: an agent can see this page without the cloud and without your installer window.

## Root cause (proven on `b348ebc`)

File `internal/launcher/ui_installer.go`, the provider page template (`installerProvidersTemplate`, lines 137–278).

- Line 185: `.pill{position:absolute;top:12px;right:12px;…}`. The label is taken out of the layout and pinned to the tile's top-right corner (the tile is the anchor: line 174, `.tile{position:relative;…}`). Nothing reserves room for it.
- Lines 180–183: the icon is 44 px wide (`flex:0 0 auto`), the text block follows after a 14 px gap, and the name is a single line at this width (`.tile .name{font-size:15px;font-weight:650;margin:0}`).
- Lines 173 and 162: two columns inside a card at most 640 px wide, so each tile is 270 px wide at any window from about 704 px up.
- Measured in headless Chrome on the page `b348ebc` renders (1280 × 860): the name "Amazon Web Services" runs from x = 724.0 to 889.1 and from y = 358.8 to 377.8; its label's box runs from x = 802.9 to 904.4 and y = 348.8 to 369.8. They share 86 px across and 11 px down. Same for Google Cloud (name ends 538.4, label starts 518.5) and Microsoft Azure (name ends 841.6, label starts 802.9). "Scaleway" is short (ends 510.1, label starts 539.3), which is why only the three long names are hit.
- The label is drawn on top because positioned elements paint above normal text: `document.elementFromPoint` on the right half of each of the three names returns the label, not the name.
- It does not depend on the window size: every width from 560 to 1280 px shows the same overlap (`planner/logs/width-scan-base-then-option-a.txt`), and so does 1920 × 1080 (`planner/logs/red-base-b348ebc.log`), and it is the same in Windows Chrome with Windows fonts (`planner/pictures/base-windows-1280.png`, which matches the card's picture `walks/happy/shots/003-installer-start-providers.png` in the hunt repo).
- Still present on `b348ebc`: batch 3 changed nothing under `internal/launcher` or `cmd/launcher` (`git diff --stat 4bf878b b348ebc -- internal/launcher cmd/launcher` is empty). The hunt saw it on `cde98ce`; the provider page template is byte-for-byte the same there and on `b348ebc`.

Other ideas ruled out: a font or zoom problem (the overlap follows from the fixed corner position at any text size once a name is longer than about 80 px), a narrow-window problem (present at 1920 wide), a z-index mistake (there is none; the overlap is positional).

## The change

One file of product code, one template block, 7 lines added and 11 removed. The label becomes ordinary text flow at the end of each tile's text block, so no font, zoom or name length can put it over the name again.

Excerpt (the exact patch is the file named below):

```diff
--- a/internal/launcher/ui_installer.go
+++ b/internal/launcher/ui_installer.go
@@ -171,7 +171,7 @@
   .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:.4rem}
-  .tile{position:relative;display:flex;align-items:center;gap:14px;text-align:left;width:100%;
+  .tile{display:flex;align-items:center;gap:14px;text-align:left;width:100%;
     padding:18px 18px;border-radius:16px;border:1px solid rgba(255,255,255,.08);
@@ -182,8 +182,8 @@
   .tile .desc{font-size:12px;color:var(--dim2);margin:2px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
-  .pill{position:absolute;top:12px;right:12px;font-size:10.5px;font-weight:700;letter-spacing:.03em;
-    padding:3px 9px;border-radius:99px;text-transform:uppercase}
+  .pill{display:inline-block;margin-top:8px;font-size:10.5px;font-weight:700;letter-spacing:.03em;
+    padding:3px 9px;border-radius:99px;text-transform:uppercase;white-space:nowrap}
@@ -218,24 +218,20 @@
         <button id="tile-scaleway" class="tile active" type="button">
-          <span class="pill ok">Available</span>
           <span class="mark m-scw">scw</span>
-          <span class="body"><p class="name">Scaleway</p><p class="desc">Sign in and provision instantly</p></span>
+          <span class="body"><p class="name">Scaleway</p><p class="desc">Sign in and provision instantly</p><span class="pill ok">Available</span></span>
         </button>
```

The three "Coming soon" tiles (AWS, GCP, Azure) get the same two-line edit: the `<span class="pill soon">Coming soon</span>` line is removed from the top of the tile and the same span is put at the end of the tile's `<span class="body">`, after the description. The whole patch, exact: `~/.hermes/plans/leorna/evidence/1k5ntztyumu/planner/fix-prototype.patch` (sha256 `b9ac4861…b3939414`; `git apply --check` passes on `b348ebc`).

What stays the same: the words ("Available", "Coming soon"), the colours, the tile order, the Scaleway tile's id and click behaviour, every other installer page. The pages for progress and "Leorna is installed" have their own `.pill` rules in their own style blocks (lines 466 and 679); they are not touched.

Result, measured on the prototype: every label under its description, 8 px gap, left edge in line with the name; tiles 270 × 103 px (were 270 × 82); card 459 px tall (was 417), which fits a 720 × 600 window with room to spare. Screen readers now read "Scaleway, Sign in and provision instantly, Available" in that order (the label used to come first).

## Tasks, in order

The builder reads `~/.claude/skills/leorna/references/repeat-mistakes.md` and `~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md` first. Estimate: 30 to 45 minutes of work, the browser runs included.

**Task 1. Worktree.** `git -C ~/Leorna/leorna-control-plane worktree add -b feat/1k5ntztyumu-coming-soon-overlap ~/Leorna/1k5ntztyumu-coming-soon-overlap b348ebc9f23672e9ba7307bb4e5ddc181878d453`. Check `git -C ~/Leorna/1k5ntztyumu-coming-soon-overlap log -1 --format=%H` is that commit and `git config user.email` there is the Leorna address. Do not touch the main checkout or `~/Leorna/sprint12-batch3`. Own scratch: a short folder such as `~/.cache/umu-b/` (Chrome needs a short `TMPDIR`).

**Task 2. The failing tests first.** Copy `~/.hermes/plans/leorna/evidence/1k5ntztyumu/planner/ui_installer_providers_layout_test.go.txt` (sha256 `f9ec0fa6…097a9654`, 308 lines, gofmt-clean, `go vet` and golangci-lint clean on the prototype) to `internal/launcher/ui_installer_providers_layout_test.go`, unchanged. It uses only what the package already has (`newTestInstallerServer`, `renderInstallerProviders`, chromedp), so it builds on the base. Run it before the fix, with the runner `planner/run-ac.sh.txt` (set `S` to your scratch folder) or the same variables by hand:

```
env -u DISPLAY -u WAYLAND_DISPLAY TMPDIR=$S/t GOTOOLCHAIN=local \
  LD_LIBRARY_PATH=$HOME/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu \
  LEORNA_TEST_CHROME_BIN=$HOME/.cache/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell \
  systemd-run --user --scope -q -p MemoryMax=4G -p MemorySwapMax=0 \
  go test -v -count=1 -run '^(TestAC1ComingSoonLabelsSitUnderTheProviderNames|TestAC2AllFourProviderLabelsFitInSmallAndLargeWindows|TestProviderLabelsStayInTheTextFlow)$' ./internal/launcher/
```

(Go: `~/.local/leorna-toolchain/go1.27.5/bin` first on `PATH`.) Expected: three `--- FAIL` lines and `EXIT=1`, with "the name is covered at … by "pill soon"" for the three long names; no build error, no skip. Keep the log as `evidence/1k5ntztyumu/builder/red-<head7>.log`. If a test skips, the Chrome variable is not set: that is not a red run.

**Task 3. The fix.** `git apply ~/.hermes/plans/leorna/evidence/1k5ntztyumu/planner/fix-prototype.patch` (or make the same edit by hand). Run the command of Task 2 again. Expected: three `--- PASS` lines, `EXIT=0`. Keep it as `builder/green-<head7>.log`.

**Task 4. The rest of the launcher's tests and the local checks** ("tests now, gates later": no full `make check`, no `delivery/stories.json`, no push):
- `go test -race -count=1 ./internal/launcher/ ./cmd/launcher/` passes (on the prototype, without the race flag: 91 tests pass, 0 fail, the two browser tests skip when the Chrome variable is unset; the existing tests `TestRenderProvidersShowsScalewayActiveAndComingSoon` and `TestInstallerServerGetProvidersReturns200` stay green unchanged).
- `gofmt -l internal/launcher` prints nothing; `go vet ./internal/launcher/ ./cmd/launcher/` and `GOOS=windows go vet ./internal/launcher/ ./cmd/launcher/` exit 0 (the installer is a Windows program); `golangci-lint run ./...` reports 0 issues.
- Commit once, test and fix together, so no commit is red: `fix(1k5ntztyumu): put the provider labels under the names`. Check `git log -1 --format='%an'` and that no attribution line is in the message.

**Task 5. Deliberate breaks.** `python3 ~/.hermes/plans/leorna/evidence/1k5ntztyumu/planner/breaks/breaks.py --tree ~/Leorna/1k5ntztyumu-coming-soon-overlap --out ~/.hermes/plans/leorna/evidence/1k5ntztyumu/builder/breaks` with the variables of Task 2 exported. It never edits the worktree (it swaps the file in through `go test -overlay`), caps each run at 4 GB and takes about 6 minutes. Expected: 15 lines, each `KILLED-AS-EXPECTED`, then `DONE` (the planner's run: `planner/breaks/SUMMARY.txt`). The breaks: the label pinned to the corner again; the labels first in the markup; a label shifted up over the text; only Azure left unfixed; only Scaleway left unfixed; the label hidden; a name cut off; the Scaleway tile taller than the others; the Scaleway click doing nothing; the click starting sign-in twice; the card too tall for the small window; a label wider than its tile; a label right-aligned; a label beside the name. One break (a negative top margin that happens not to overlap) is caught by the no-browser guard only, as expected. If the script stops with an assertion, the fix's text differs from the plan's: say so in the hand-over instead of editing the script silently.

**Task 6. Pictures** (no banner, label or note on any image; the page shows no address, id, key or email):
- `LEORNA_EVIDENCE_DIR=<existing folder>` added to the Task 2 command makes the tests save the page at each size (`providers-1280x860.png`, `providers-720x600.png`, `providers-1024x640.png`, `providers-1920x1080.png`). Copy them to `evidence/1k5ntztyumu/builder/` as `ac1-providers-1280x860.png`, `ac2-providers-720x600.png`, `ac2-providers-1024x640.png`, `ac2-providers-1920x1080.png`, and open each one to look at it.
- Windows fonts (picture check W1 below): `builder/windows-fonts-1280x860.png` and `builder/windows-fonts-720x600.png`.

**Task 7. Docs and records (last).**
- No README change: `cmd/launcher/README.md` and `internal/web/README.md` do not describe where the tile labels sit (searched on `b348ebc` for the page title, the tile ids and "coming soon").
- Write `evidence/1k5ntztyumu/builder/HANDOFF.md`: head, the commit, the logs above, anything decided on the way (marked "builder's ruling"), and `ready-for-review`.
- Not the builder's: the `delivery/stories.json` entry, the PR text, the ClickUp comment (see "Done bar"). Shared notes are the main session's.

## Checks beyond the tests

Agents never click in your installer window, never start a real install or delete, and never call a cloud. This page needs neither: it is drawn before any sign-in.

- **W1, Windows fonts (builder rehearses, verifier repeats after the combine; picture check, read by eye).** The installer runs in Chrome on Windows, where the text is a different font than in the WSL test browser. Save the page the branch renders with the one-off probe `planner/zz_page_probe_test.go.txt`, added through an overlay so it never enters the repo: write `{"Replace": {"<worktree>/internal/launcher/zz_page_probe_test.go": "<path to that .txt>"}}` to `$S/probe.json`, then `UMU_PAGE_OUT=$S/providers.html go test -overlay $S/probe.json -count=1 -run '^TestZZWriteProvidersPage$' ./internal/launcher/`. Draw it in Windows Chrome, headless (no window opens), with its own empty profile inside your scratch folder, never your everyday profile: `"/mnt/c/Program Files (x86)/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --no-first-run --no-default-browser-check --user-data-dir='\\wsl.localhost\Ubuntu\home\justin\.cache\<scratch>\wu' --window-size=1280,860 --screenshot='\\wsl.localhost\Ubuntu\home\justin\.cache\<scratch>\windows-fonts-1280x860.png' 'file://wsl.localhost/Ubuntu/home/justin/.cache/<scratch>/providers.html'` (run from `/mnt/c`; repeat with `--window-size=720,600`). Expected: the four tiles as in `planner/pictures/option-a-under-windows-1280.png`: every name whole, every label under its description. The planner ran exactly this on the prototype and on the base (the base shows the bug).
- **W2, the real installer window (once for the batch, on the combined head, in the batch's check step; not this story's builder).** Whoever starts the combined installer on Windows for the batch (its own fresh folder, state file, Chrome profile and log, as the hunt did: `~/Leorna/1k5ntztwv8w-hunt/driver/win/start-installer.ps1` and `win-installer.mjs dry`) pictures page 2 for this story on the way: welcome, "Access Leorna", the provider page, and stops there for this story (the Scaleway tile is pressed only by a story that needs it). Expected: the same four tiles.
- **For Justin, not owed, not blocking:** the next time you run the installer for the batch, look at page 2 after "Access Leorna": the three grey "COMING SOON" labels sit under "EC2 · RDS · ECR", "Cloud Run · Cloud SQL" and "Container Apps · Postgres", and the green "AVAILABLE" under "Sign in and provision instantly".

## Pipeline and timing

- Builder: builds test-first as above and stops at `ready-for-review`. The tests are part of the build.
- **No review, verifier or auditor runs until the batch-3 PR has merged and the seven batch-4 stories are combined** (Justin's rule; `feature-dispatch/references/batch-combine.md`). Then, on the combined head: this story's own round-1 reviewer, the fix loop, verifier, blind auditor, `ac-check.sh`.
- For the verifier and the auditor: each test is run alone by its anchored name, with the Chrome variable set (a skip is not a pass), `LEORNA_EVIDENCE_DIR` pointing into their own folder for the picture, on the combined head and on the base with only `internal/launcher/ui_installer_providers_layout_test.go` copied in. The base at that time is the new main (batch 3 merged); the launcher files there equal `b348ebc`'s unless another PR changes them first.
- Reviewer after the combine: run both tests on the combined head and read their selectors against what siblings did to shared pieces: the helper `newTestInstallerServer`, the `POST /install/start` handler, the provider page's `#tile-scaleway` and `#status`.

## Touched files

- `internal/launcher/ui_installer.go`: only inside `installerProvidersTemplate`: the `.tile` rule (line 174), the `.pill` rule (lines 185–186), the four tiles' markup (lines 220–239).
- `internal/launcher/ui_installer_providers_layout_test.go`: new.

Nothing else: no handler, no script on the page, no other template, no migration, no API contract, no workflow file, no README.

## Overlap with the six sibling stories and with `b348ebc`

- `b348ebc` (batch 3): no overlap. It changed `internal/web` only.
- `1k5ntztyumy` (pick the Scaleway project at a glance; its plan is saved and was read): works on the project picker, `installerSelectTemplate` (from line 280), its handlers, `selector.go`, one line in `cmd/launcher/main.go` and one line in each of two older tests of `ui_installer_test.go` (not the helper `newTestInstallerServer`). Same file `ui_installer.go`, different template block, 40 lines apart, so git merges them without a conflict. Its plan says the same: "Another template … Nothing shared."
- `1k5ntztyunx`, `1k5ntztyumn`, `1k5ntztyumj`, `1k5ntztyumg` (the install run, its progress page and its "installed" page): they work in `installerSelectTemplate`'s script, `installerProgressTemplate` (line 415), `installerDashboardTemplate` (line 640), `server.go`, `cmd/launcher/main.go`. Same file `ui_installer.go` at most, never this block. Two things to know: (1) the class name `.pill` is also used on the progress and installed pages, each with its own rule in its own style block (lines 466–469 and 679): a sibling editing those does not affect this page and this story does not edit those; (2) this story's second test presses the Scaleway tile and counts one `POST /install/start` answered without an error, on a fresh test server. If `1k5ntztyunx` changes what a first start answers on a fresh server, or a sibling changes the helper `newTestInstallerServer` in `ui_installer_test.go` so a fresh server already has a run, that test goes red at the combine: the fix belongs in the test's setup, not in the page.
- `1k5ntztyumc` (README; its plan is saved and was read): no text overlap, this story changes no README. Its tests read three words of this page, "Choose your cloud platform", "Scaleway" and "Coming soon": all three stay exactly as they are.
- `internal/launcher/ui_installer_test.go`: not edited here (the new tests are in their own file), so siblings adding tests there cannot conflict with this story.
- `delivery/stories.json`: one entry per story, added by the batch finisher.
- The plans of `1k5ntztyunx`, `1k5ntztyumn`, `1k5ntztyumj` and `1k5ntztyumg` were not saved yet when this one was finished (checked 2026-12-14 19:50 UTC); the lines above about them come from their cards.
- **Suggested merge order:** this story first (it is the smallest, touches one block and depends on none of the others), which is also what `1k5ntztyumy`'s plan suggests; `1k5ntztyumc` last, as its own plan asks.

## Done bar

- CI on the batch PR: "Go quality gates" and the other required checks green. CI runs `TestProviderLabelsStayInTheTextFlow`; the two browser tests skip there by design (the Assumptions line of the PR says so).
- Delivery gate (`delivery/README.md`): the batch finisher appends, as the last entries of `delivery/stories.json`, `"1k5ntztyumu": {"name": "Bug: \"Coming soon\" labels overlap the AWS, Google Cloud and Azure names on the installer's provider page", "prs": {"LeornaAI/leorna-control-plane": [<batch PR number>]}}`; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyumu` passes.
- The builder never pushes. Nothing is posted to ClickUp until Justin says "post" and the PR is merged.

Closing comment, draft (the finisher fills the brackets; format of `clickup-evidence.md`):

```
✅ Merged and done — Bug: "Coming soon" labels overlap the AWS, Google Cloud and Azure names on the installer's provider page (1k5ntztyumu)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>): on the installer's "Choose your cloud platform" page each tile's label ("Coming soon", "Available") now sits under the provider's name and description, as part of the text, so it can no longer cover a name.

WHAT WAS VERIFIED
| Acceptance criterion | Test / evidence | Result |
| --- | --- | --- |
| Criterion 1: at 1280 × 860 the three names are whole and uncovered, each "Coming soon" label under its name and description | TestAC1ComingSoonLabelsSitUnderTheProviderNames + ac1-providers-1280x860.png | ✅ |
| Criterion 2: the same for all four tiles from 720 × 600 to 1920 × 1080, tiles one size, card in view, the Scaleway tile still starts sign-in once | TestAC2AllFourProviderLabelsFitInSmallAndLargeWindows + ac2-providers-720x600.png | ✅ |
- Both tests fail on the old code (the label is found on top of each of the three names) and pass on the new.
- Windows Chrome picture of the page with Windows fonts: windows-fonts-1280x860.png.
- Gates on <sha7> and CI on merge: <results, run link>.
- The real installer window, page 2, on the batch's combined build (<date>): <what was seen>.

NOT VERIFIED
- Windows narrower than about 700 px: the right-hand tiles are cut off there, as before this fix (listed as a follow-up).
```

## Choices made

- Label under the description, on all four tiles ("Available" too), so the tiles match (Q1, A).
- The two criteria tests are browser tests that skip without a Chrome binary, following the repo's existing browser tests (`LEORNA_TEST_CHROME_BIN`); a small no-browser test guards the same thing in CI. Making CI itself start Chrome would be a repo-wide change, not this story's.
- The label gets `white-space:nowrap`, so it stays one line.
- `position:relative` is removed from `.tile`: nothing is positioned against it any more.
- Nothing is done for windows under about 700 px (Q2, A).

## Risks

- A different font on someone's Windows (text 10 to 20 % wider): harmless by construction, because the label is in the text flow; a wider name wraps or widens the tile, it cannot be covered. W1 shows the real Windows font.
- The card is 42 px taller. It fits a 720 × 600 window (tested). In a window under about 525 px high the card's bottom would be cut off (the page does not scroll); today that happens under about 480 px.
- A sibling changing the first-start answer or the test helper can turn the second test red at the combine (see Overlap); it is a test-setup fix.
- The two criteria tests are only as available as a Chrome binary on the machine that runs them; the WSL desktop has one (the path in Task 2).

## Skills

- Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `frontend-ui-repair` (**has a "Mandatory Validation and Agent Defect Loop"**: its fixer, independent bug-finder and independent verifier are this pipeline's review → fix → verifier → auditor, which run after the combine, per the timing rule above), `ux-frontend-workbench` (layout and reading order), `mutation-testing-discipline` (only for the memory cap and receipts of Task 5; this is not a permission guard).
- Reviewer: `leorna`, `requesting-code-review`, `code-review-practice`. Fixer: `receiving-code-review`. Verifier and auditor: `leorna`, `engineering-best-practices`.

## Planner's receipts

All in `~/.hermes/plans/leorna/evidence/1k5ntztyumu/planner/`:
- `logs/red-base-b348ebc.log`: the three tests on an export of `b348ebc` with only the test file added: 3 fail, `EXIT=1`, 25 "is covered" lines.
- `logs/green-prototype.log`: the same on the export plus the patch: 3 pass, `EXIT=0`.
- `logs/pkg-base.log`, `logs/pkg-head.log`: the launcher packages' other tests, 91 pass and 0 fail on both.
- `logs/lint-prototype.log`: golangci-lint on the launcher package, 0 issues.
- `logs/width-scan-base-then-option-a.txt`: overlap and tile widths from 560 to 1280 px wide, old page then new.
- `breaks/SUMMARY.txt`, `breaks/breaks.py`: 15 deliberate breaks, all caught.
- `pictures/`: the old page (Linux and Windows Chrome), options A, B and C in Windows Chrome, the prototype at 1280 × 860 and 720 × 600, the narrow-window finding.
- `measure.cjs.txt`, `scan.cjs.txt`, `mkvariants.cjs.txt`: the measuring scripts used before the Go test existed.

## Other things found (not folded in)

- **Narrow windows cut the right-hand tiles off** (low; exists on `b348ebc`, with or without this fix). Under about 690 px wide the two columns stop shrinking (`grid-template-columns:1fr 1fr` cannot go below the unwrapped description's width), so the right tiles run past the card and the window; the page cannot scroll (`html,body{overflow:hidden}`). At 560 px wide the Amazon and Azure tiles end at x = 598. Evidence: `planner/pictures/found-else-base-560-wide.png`, `planner/logs/width-scan-base-then-option-a.txt`. Likely fix: `minmax(0,1fr)` columns or one column under a breakpoint.
- **A short window cuts the card's bottom off with no way to scroll** (low; exists today under about 480 px high, same cause: `overflow:hidden` on the page). Same on the other installer pages, which share the rule.
- **The description's "…" never shows** (cosmetic): `.tile .desc` is set to end in an ellipsis, but the column grows to the description's full width instead, so a longer description would widen the tile rather than be shortened.
- Already logged, same subject: `evidence/1k5ntztwv8w/follow-ups.md` R2-8 (the hunt's finding text named two tiles; all three overlap). The card's own text already names all three, so nothing to do.

## Skill lessons

- `memory` (`leorna-control-plane-workflow.md`): on the WSL desktop, Windows Chrome draws a page with Windows fonts without opening a window and without writing on the Windows drive: run `"/mnt/c/Program Files (x86)/Google/Chrome/Application/chrome.exe" --headless=new --user-data-dir='\\wsl.localhost\Ubuntu\home\justin\.cache\<own scratch>\wu' --window-size=W,H --screenshot='\\wsl.localhost\Ubuntu\…\out.png' 'file://wsl.localhost/Ubuntu/…/page.html'` from `/mnt/c`. It prints two crashpad "LockFileEx" lines and still writes the picture. Evidence: `planner/pictures/base-windows-1280.png` equals the card's own Windows picture. Enforce: none.
- `frontend-testing-workflow`: a layout test that only checks "the label is inside its tile" passes when the label is far too wide, because a grid column sized `1fr` grows with its content instead of letting it overflow; also check the tile is inside its card. And for "nothing covers the text", ask the browser what is on top (`document.elementFromPoint` at points along each line of the text) instead of comparing boxes alone. Evidence: `planner/breaks/first-run/SUMMARY.txt` (the wide-label break survived) against `planner/breaks/SUMMARY.txt` (caught after the tile-inside-card check was added). Enforce: none.
