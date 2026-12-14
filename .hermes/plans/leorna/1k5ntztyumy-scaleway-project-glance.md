# Installer: pick the right Scaleway project at a glance

Card: [Admins can pick the right Scaleway project in the installer at a glance](https://app.clickup.com/t/1k5ntztyumy) (user story, Improvement Ideas; hunt finding F-017; page: the installer's "Where should Leorna live?" page, `/install/select`).
Repo: `leorna-control-plane` only (`internal/launcher`, `internal/installer/scaleway`, one line in `cmd/launcher/main.go`). No API, no database, no migration, no README change.
Planned 2026-12-14 on **`b348ebc9f23672e9ba7307bb4e5ddc181878d453`** (batch 3's head = GitHub `main` `4bf878b` + the six batch-3 stories; GitHub `main` read through `gh api` on 2026-12-14: still `4bf878b`). Batch 3 changed nothing under `cmd/launcher`, `internal/launcher`, `internal/installer` or `internal/cloud` (`git diff --stat 4bf878b b348ebc -- <those paths>` is empty), so every line number and proof below also holds on `main`. **The gap is still there on `b348ebc`.**
One of the seven installer stories of batch 4: planned at the same time, built on seven branches, combined into one branch and one PR.
Plan only: no branch, no worktree, no commit, no ClickUp write, no server or cloud contacted. The planner did build and run the whole change in scratch copies of `b348ebc` (see "What the planner proved").

## Questions for Justin (the plan is written as if every ⭐ were chosen; "go" approves them)

**Q1. How are the projects shown?** Today it is a dropdown. A dropdown cannot show small text or a badge inside its entries, so with A the mark is part of the entry's words and the id sits in small text under the box.
- A ⭐ Keep the dropdown: names, mark in the entry, id below
- B A list of rows, all visible: name, small id, mark

B saves one click and shows every mark without opening anything, but it redraws the page's main control and breaks the sibling stories' scripts that use the dropdown. The pictures of A are in `evidence/1k5ntztyumy/planner/shots/`.

**Q2. An organization with one project only: preselect it?** The card allows "nothing preselected" or "the preselection is explained".
- A ⭐ No: nothing is ever preselected (one rule)
- B Yes, with a line saying it is the only project

**Q3. What counts as "already holds Leorna"?** After Install the installer treats a project as installed when it finds a Leorna control-plane container there. The mark can use the same rule before Install.
- A ⭐ A Leorna control plane in the project (installer's rule)
- B Also mark unfinished installs (databases, no server)
- C Only what this PC installed (no look at Scaleway)

B means three more listings and a second kind of mark; unfinished installs are the sibling bug `1k5ntztyumj`'s subject. C would miss a server installed from another PC and keep marking one that was deleted in the console.

## Playback

On the installer's "Where should Leorna live?" page the Project box lists every Scaleway project as "Name (long id)". The first one ("Default") is already selected, so pressing Install Leorna straight away installs into Default. Nothing shows which project already has Leorna: the installer only finds out after Install, once it has made a key for that project. A wrong project costs money every day until someone deletes it.

After this story:
- Each entry is the project's name alone. The id is the entry's hover text and, for the chosen project, one line of small text under the box ("Project ID: …").
- The box opens on "Choose a project…". Nothing is preselected, Install Leorna is off, and a line says "Choose a project to continue." Choosing a project switches Install on.
- A project that already holds Leorna reads "Name · Leorna installed", and choosing it shows "Leorna is already installed in this project. The installer will not install a second copy." The installer learns this from one read-only look at Scaleway with the admin's own sign-in, right after the project list loads. No key is made for it and nothing is changed.
- If that look fails or takes longer than 15 seconds, the page still opens, marks nothing and says "Could not check which projects already have Leorna. The installer checks the project you pick when you press Install."
- A pick with no project, or with a project the page did not offer, is refused by the installer itself and the install run keeps waiting for a real pick.

Not in this story: what happens after Install (the progress page, the "Leorna is installed" page, a rerun after an interrupted install, a second window: sibling stories), the provider page, the Region box, the old `--out` mode's own picker (`internal/launcher/ui.go`), the README.

## Acceptance criteria

The card has three rough criteria. They are kept word for word and marked **card**. The other four are written by the planner and marked **proposed**. AC7 is the only one an agent cannot run: it needs Justin's Scaleway sign-in in the real installer window.

- AC1 (card): Entries show the project name; the id only on hover or in small text. — test `TestProjectPickerAC1EntriesShowTheNameAndKeepTheIDSmall`
  Verify: unit test, no database, no browser. It reads `/install/select` from the real installer server with three offered projects (one named `R&D <sandbox>`) and requires: each entry's text is the name alone, each entry's hover text (`title`) is its id, no id appears anywhere in the page's visible text, and the page has the small hidden line `p#project-id.pid`. Old code: fails ("reads "Default (1111…)", want the name alone"). The line filling in on choice is driven in Chrome by the supporting test (see "Checks beyond tests"). Picture: `ac1-name-and-small-id.png` (a project chosen: its name in the box, "Project ID: …" in small text under it).
- AC2 (card): No project is preselected, or the preselection is explained. — test `TestProjectPickerAC2NoProjectIsPreselected`
  Verify: unit test, no database, no browser, run for three projects and for one project. It requires: the box's first entry is "Choose a project…" with no value, selected and disabled; no project entry is selected; the Install button carries `disabled`; the page says "Choose a project to continue." Old code: fails ("the Project box has 3 entries, want 3 projects and one "Choose a project…" line"). Chrome (supporting test): as the page opens nothing is chosen and Install is off, pressing it sends nothing, choosing a project switches it on. Picture: `ac2-nothing-preselected.png`.
- AC3 (card): A project that already holds a Leorna install is marked before Install. — test `TestProjectPickerAC3MarksProjectsThatAlreadyHoldLeorna`
  Verify: unit test, no database, no browser. Three offered projects, the selector told that the second one (and one project that is not offered) holds Leorna. It requires: the second entry reads "Leorna Prod · Leorna installed" and carries `data-installed`, the other two carry neither, the page holds the hidden line "Leorna is already installed in this project. The installer will not install a second copy.", and no "Could not check" text. Old code: fails ("the picker cannot be told which projects already hold Leorna"). Chrome (supporting test): the mark comes from a fake Scaleway through the installer's own check, and the line shows only while the marked project is chosen. Picture: `ac3-marked-project-chosen.png`.
- AC4 (proposed): Install with no project chosen, or with a project the page did not offer, starts nothing: the installer answers 422, the install run keeps waiting, and the right pick afterwards still goes through. — test `TestProjectPickerAC4RefusesAMissingOrUnofferedProject`
  Verify: unit test, no database. It posts to `/install/select` with the right CSRF token and (a) an empty project, (b) no project field, (c) an id that was not offered: each must answer 422 and nothing may reach `Selector.Await`; then an offered project must answer 204 and arrive with its region. Old code: fails ("with no project = 204, want 422" and "a refused pick reached the install flow"). Picture: `ac4-refused-pick.png`, a terminal capture of this test's run (nothing to see on a page).
- AC5 (proposed): The look at Scaleway that finds the marks only reads: with the admin's sign-in and no API key it lists the organization's container namespaces and containers in the install region, and reports exactly the projects that have a Leorna-tagged control-plane container in a Leorna-tagged container namespace. — test `TestInstalledProjectsAC5FindsLeornaContainersReadOnly`
  Verify: unit test in `internal/installer/scaleway` against a fake Scaleway API (`httptest`, `scw.WithAPIURL`). Five projects: tagged namespace + tagged container (reported); two tagged containers (reported once); tagged namespace + someone else's container (not); tagged container in an untagged namespace (not); tagged namespace with no container (not). It also requires every request to be a GET that names the organization, carries the sign-in in `X-Session-Token` and no `X-Auth-Token`, and that the two listings are the only requests. Old code: does not build (`undefined: InstalledProjects`). Picture: `ac5-read-only-look.png`, a terminal capture of this test's run.
- AC6 (proposed): When the look at Scaleway fails or gets no answer within 15 seconds, the picker still opens with every project, marks none and says "Could not check which projects already have Leorna. The installer checks the project you pick when you press Install."; the reason goes to the deployment log only, and a pick still works. — test `TestProjectPickerAC6SaysWhenTheInstallCheckFailed`
  Verify: unit test in `internal/launcher`, no database, three cases against a fake Scaleway: it answers 403, it answers 500, it never answers (the 15 s limit is checked, then shortened to 150 ms for the run). Each case requires: the installer's check returns within 5 s, the page shows that sentence, every project and the "Choose a project…" line are listed, no entry is marked, exactly one error is handed to the log under the step "projects", and a pick of an offered project still answers 204. Old code: does not build (`undefined: MarkInstalledProjects`). Picture: `ac6-could-not-check.png` (from the supporting Chrome test).
- AC7 (proposed) (live): On Justin's Windows desktop, the installer built from the combined batch-4 branch, after his real Scaleway sign-in, lists his projects by name with nothing preselected and Install off, shows no "Could not check…" line, and marks "Leorna installed" on every project that holds a Leorna server at that moment (the Sprint 12 server's project, while it exists) and on no other project. — check `ac7-live-picker-look`
  Verify: by Justin's eyes, on the real installer, steps under "The live check". It is the one proof that Scaleway answers the look with a real sign-in and that the installer runs it before the page opens. He presses nothing after choosing a project and closes the window, so nothing is created, changed or deleted. Not run by any agent.

## Current behaviour (file:line on `b348ebc`)

- `internal/launcher/ui_installer.go:357-359`: the Project box. Line 358 renders each entry as `{{.Name}} ({{.ID}})`. There is no "choose" line, so the browser selects the first entry (in the hunt's picture, "Default").
- `internal/launcher/ui_installer.go:381-397`: the page's script posts whatever the box holds (`proj.value`) when Install is pressed; nothing checks that a choice was made.
- `internal/launcher/server.go:389-411` (`handleInstallSelectSubmit`): checks the CSRF token and the region, then hands the posted `project_id` to the selector as it is (lines 407-410). An empty or unknown id is accepted.
- `internal/launcher/selector.go:47-52`: `Submit` holds one selection. Whatever arrives first is what the install run uses, and the run takes one selection only (`cmd/launcher/main.go:353` runs it once, `:398` awaits once).
- `cmd/launcher/main.go:382-389`: the project list is fetched with the sign-in and offered to the picker. Nothing else is known about the projects at that point.
- `cmd/launcher/main.go:434` then `:464-474`: only after Install does the run make a deploy key for the picked project, build clients with it (`internal/installer/scaleway/clients.go:45`) and ask the detector (`internal/installer/scaleway/detect.go:47-80`) whether Leorna is there; if so it shows `/installed`. So today the answer needs a key per project and comes after the choice.
- A way to ask before Install already exists in the code: `launch.bat audit` builds a client from the sign-in alone (`cmd/launcher/audit.go:68`, `scw.WithJWT`) and lists the whole organization's container namespaces and containers without any key (`internal/installer/scaleway/audit.go:172` and `:182`). The mark reuses exactly these two listings.
- `internal/launcher/server.go:19`: the installer offers one region, `fr-par`, so the look reads one region.

## The change

1. **Entries** (`installerSelectTemplate`, the Project field only): a first entry "Choose a project…" (no value, selected, disabled, hidden from the open list); each project entry shows its name, has its id as `title`, and, when marked, ends in " · Leorna installed" and carries `data-installed`.
2. **Lines under the box:** "Choose a project to continue." (or, with no project at all, "This Scaleway sign-in has no projects. Create one in the Scaleway console, then start the installer again."); the small line "Project ID: …" for the chosen project; "Leorna is already installed in this project. The installer will not install a second copy." while a marked project is chosen; the "Could not check…" sentence after a failed look.
3. **Install starts off** (`disabled` on the button, dimmer than the "loading" look) and a small script of its own, placed above the page's existing script, switches it on when a project is chosen and keeps the three lines right. The page's existing click handler is not edited.
4. **A short window can scroll:** the new lines make the card up to about 80 px taller, and the page has `overflow:hidden`; one media rule lets it scroll when the window is under 640 px high, so Install is never cut off.
5. **The guard** (`handleInstallSelectSubmit`): a pick whose project is empty or not among the offered ones is answered 422 before it reaches the selector.
6. **The look** (`internal/installer/scaleway/installed_projects.go`, new): `InstalledProjects` lists the organization's container namespaces and containers in the given regions and returns the projects with a Leorna-tagged container in a Leorna-tagged namespace. Any failed listing is an error, never half an answer.
7. **The wiring** (`internal/launcher/installed_projects.go`, new; one line in `cmd/launcher/main.go` after `selector.Offer(projects)`): `MarkInstalledProjects` builds a client from the sign-in (`scw.WithJWT`), runs the look with a 15 s limit and records on the selector either the marks or "could not check"; the underlying error goes to the deployment log (`deployLog.Errorf`), never to the page.
8. **The selector** remembers the marks (two new fields; its new methods live in a new file, `selector_installed.go`).

The exact text of every change is saved and was run: `~/.hermes/plans/leorna/evidence/1k5ntztyumy/planner/existing-files.patch` (the five existing files, below in full) and `planner/new-files/` (the seven new files, ready to copy). `planner/apply.py <tree>` applies the same edits by exact anchor and stops when an anchor is missing.

**The five existing files, as one patch** (`git apply` or `patch -p1` in the worktree; the tasks say which hunks land when):

```diff
--- a/internal/launcher/selector.go
+++ b/internal/launcher/selector.go
@@ -20,6 +20,10 @@
 	mu       sync.Mutex
 	projects []scaleway.Project
 	ch       chan Selection
+	// What the launcher knows about the offered projects that already hold Leorna
+	// (selector_installed.go).
+	installed    map[string]bool
+	installCheck installCheck
 }
 
 // NewSelector returns an empty selector.
--- a/internal/launcher/ui_installer.go
+++ b/internal/launcher/ui_installer.go
@@ -27,6 +27,10 @@
 	CSRFToken string
 	Projects  []scaleway.Project
 	Regions   []string
+	// Installed holds the IDs of the offered projects that already hold a Leorna install.
+	Installed map[string]bool
+	// InstallCheckFailed is true when the launcher could not find that out.
+	InstallCheckFailed bool
 }
 
 // InstallerProgressData is the model for the progress page.
@@ -319,6 +323,10 @@
     transition:border-color .2s ease,box-shadow .2s ease}
   select:hover{border-color:rgba(34,211,238,.4)}
   select:focus{outline:0;border-color:rgba(34,211,238,.6);box-shadow:0 0 0 3px rgba(34,211,238,.15)}
+  .pnote{margin:.55rem 0 0;color:var(--dim);font-size:12.5px;line-height:1.45}
+  .pid{margin:.45rem 0 0;color:var(--dim2);font-size:11.5px;line-height:1.4;word-break:break-all}
+  .btn[disabled]:not(.loading){opacity:.45;box-shadow:none}
+  @media (max-height:640px){html,body{overflow-y:auto}}
   .btn{margin-top:1.6rem;position:relative;display:flex;align-items:center;justify-content:center;gap:.6rem;width:100%;
     padding:1.05rem 1.25rem;border:0;border-radius:14px;cursor:pointer;
     background:linear-gradient(135deg,var(--accentA),var(--accentB));
@@ -355,9 +363,14 @@
       <label for="project">Project</label>
       <div class="selwrap">
         <select id="project" name="project_id">
-        {{range .Projects}}<option value="{{.ID}}">{{.Name}} ({{.ID}})</option>{{end}}
+        <option value="" selected disabled hidden>Choose a project…</option>
+        {{range .Projects}}<option value="{{.ID}}" title="{{.ID}}"{{if index $.Installed .ID}} data-installed{{end}}>{{.Name}}{{if index $.Installed .ID}} · Leorna installed{{end}}</option>{{end}}
         </select>
       </div>
+      {{if .Projects}}<p id="project-choose" class="pnote">Choose a project to continue.</p>{{else}}<p id="project-none" class="pnote">This Scaleway sign-in has no projects. Create one in the Scaleway console, then start the installer again.</p>{{end}}
+      <p id="project-id" class="pid" hidden>Project ID: <span id="project-id-value"></span></p>
+      <p id="project-installed" class="pnote" hidden>Leorna is already installed in this project. The installer will not install a second copy.</p>
+      {{if .InstallCheckFailed}}<p id="project-check-failed" class="pnote">Could not check which projects already have Leorna. The installer checks the project you pick when you press Install.</p>{{end}}
 
       <label for="region">Region</label>
       <div class="selwrap">
@@ -366,7 +379,7 @@
         </select>
       </div>
 
-      <button id="install-btn" class="btn" type="button">
+      <button id="install-btn" class="btn" type="button" disabled>
         <span class="spin"></span><span id="install-label">Install Leorna</span>
       </button>
       <div id="install-err" class="err"></div>
@@ -375,6 +388,29 @@
   </div>
 <script nonce="{{.Nonce}}">
 (function(){
+  // The project choice: Install stays off until a project is chosen; the chosen project's id
+  // shows in small text, and a project that already holds Leorna gets a line saying so.
+  var proj = document.getElementById("project");
+  var btn = document.getElementById("install-btn");
+  var choose = document.getElementById("project-choose");
+  var idLine = document.getElementById("project-id");
+  var idValue = document.getElementById("project-id-value");
+  var installed = document.getElementById("project-installed");
+  function show(){
+    var opt = proj.options[proj.selectedIndex];
+    var chosen = !!(opt && opt.value);
+    if (choose) { choose.hidden = chosen; }
+    idLine.hidden = !chosen;
+    idValue.textContent = chosen ? opt.value : "";
+    installed.hidden = !(chosen && opt.hasAttribute("data-installed"));
+    if (chosen && !btn.classList.contains("loading")) { btn.removeAttribute("disabled"); }
+  }
+  proj.addEventListener("change", show);
+  show();
+})();
+</script>
+<script nonce="{{.Nonce}}">
+(function(){
   var btn = document.getElementById("install-btn");
   var label = document.getElementById("install-label");
   var errBox = document.getElementById("install-err");
--- a/internal/launcher/server.go
+++ b/internal/launcher/server.go
@@ -367,11 +367,13 @@
 		http.Error(w, "internal error", http.StatusInternalServerError)
 		return
 	}
+	installed, checkFailed := s.selector.installedMarks()
 	html, err := renderInstallerSelect(InstallerSelectData{
 		Nonce:     nonce,
 		CSRFToken: s.csrfToken,
 		Projects:  s.selector.Projects(),
 		Regions:   s.regions,
+		Installed: installed, InstallCheckFailed: checkFailed,
 	})
 	if err != nil {
 		http.Error(w, "internal error", http.StatusInternalServerError)
@@ -399,6 +401,12 @@
 		http.Error(w, "forbidden", http.StatusForbidden)
 		return
 	}
+	// Nothing is preselected on the picker, so a pick can arrive empty; an empty or unoffered
+	// project must not reach the flow, which takes one selection only.
+	if !s.selector.Offers(r.PostForm.Get("project_id")) {
+		http.Error(w, "choose one of the offered projects", http.StatusUnprocessableEntity)
+		return
+	}
 	region := r.PostForm.Get("region")
 	if !containsString(s.regions, region) {
 		http.Error(w, "unsupported install region", http.StatusUnprocessableEntity)
--- a/cmd/launcher/main.go
+++ b/cmd/launcher/main.go
@@ -387,6 +387,7 @@
 				}
 				broker.Publish(launcher.Event{Step: "projects", Status: launcher.StatusDone, Message: "Projects loaded"})
 				selector.Offer(projects)
+				launcher.MarkInstalledProjects(ctx, selector, extracted.SessionToken, extracted.OrganizationID, deployLog.Errorf)
 
 				// --- Project/region picker (installer's own pretty, fetch-based page) ---
 				broker.Publish(launcher.Event{Step: "select", Status: launcher.StatusActive, Message: "Choose a project and region in the launcher window"})
--- a/internal/launcher/ui_installer_test.go
+++ b/internal/launcher/ui_installer_test.go
@@ -246,6 +246,7 @@
 func TestInstallerServerPostInstallSelectSubmits204(t *testing.T) {
 	broker := NewBroker()
 	selector := NewSelector()
+	selector.Offer([]scaleway.Project{{ID: "proj-1", Name: "Acme"}})
 	srv, err := NewInstallerServer(InstallerServerConfig{
 		Broker:       broker,
 		InstallFn:    func() {},
@@ -277,6 +278,7 @@
 
 func TestInstallerServerPostInstallSelectRejectsUnofferedRegion(t *testing.T) {
 	selector := NewSelector()
+	selector.Offer([]scaleway.Project{{ID: "proj-1", Name: "Acme"}})
 	srv, err := NewInstallerServer(InstallerServerConfig{
 		Broker:       NewBroker(),
 		InstallFn:    func() {},
```

## Tasks (in order; test first; one commit a task, each commit green)

Setup for every command: `export PATH=~/.local/leorna-toolchain/go1.27.5/bin:~/.local/leorna-toolchain/bin:$PATH GOTOOLCHAIN=local` (Go 1.27.5 as `go.mod` asks, golangci-lint 2.14.0). `P=~/.hermes/plans/leorna/evidence/1k5ntztyumy/planner`. Commit messages `feat(1k5ntztyumy): …`, plain `git commit -m`, identity from the repo's config (`Justin Issa <justin@leorna.com>`), no attribution lines.

**Task 0. Worktree and baseline.**
`git -C ~/Leorna/leorna-control-plane worktree add -b feat/1k5ntztyumy-scaleway-project-glance ~/Leorna/1k5ntztyumy-scaleway-project-glance b348ebc9f23672e9ba7307bb4e5ddc181878d453` (never the main checkout, never `~/Leorna/sprint12-batch3`). Baseline in the new worktree: `go test -count=1 ./internal/launcher/ ./internal/installer/scaleway/ ./cmd/launcher/ ./internal/cloud/scaleway/` → all `ok`; per test the planner counted 222 passed, 1 skipped (`TestGoldenHCLPassesTofuValidate`, no `tofu` on PATH). Stop and report if it differs.

**Task 1. The guard (the test for AC4).** Files: `internal/launcher/project_picker_ac_test.go` (new: everything from `$P/new-files/internal/launcher/project_picker_ac_test.go` except the three test functions for AC1, AC2 and AC3, which come in Task 2), `internal/launcher/selector_installed.go` (new: the `Offers` method only), `internal/launcher/server.go` (the second hunk of the patch: the `Offers` check between the CSRF check and `region :=`), `internal/launcher/ui_installer_test.go` (both hunks: the two older tests offer `proj-1` before posting it).
- RED first (test file only): `go test -count=1 -run '^TestProjectPickerAC4RefusesAMissingOrUnofferedProject$' ./internal/launcher/` → `--- FAIL` with "POST /install/select with no project = 204, want 422".
- GREEN: the same command passes; `go test -count=1 ./internal/launcher/` is `ok`. Without the two `ui_installer_test.go` lines `TestInstallerServerPostInstallSelectSubmits204` fails with 422 (the planner saw it), and `TestInstallerServerPostInstallSelectRejectsUnofferedRegion` would pass for the wrong reason (the project, not the region).
- Commit: `feat(1k5ntztyumy): the installer refuses a pick without an offered project`.

**Task 2. The page (the tests for AC1, AC2 and AC3).** Files: `project_picker_ac_test.go` (add the three tests: the file now equals the planner's), `selector.go` (the two fields), `selector_installed.go` (now the whole file from `$P/new-files/`), `ui_installer.go` (all its hunks: two data fields, four CSS lines after `select:focus`, the Project field, `disabled` on the button, the new script above the existing one), `server.go` (the first hunk: the form's data).
- RED first (the three tests added, nothing else): `go test -count=1 -run '^TestProjectPickerAC[123]' ./internal/launcher/` → three `--- FAIL`, with the messages quoted under each AC's Verify line.
- GREEN: `go test -count=1 -run '^TestProjectPickerAC' ./internal/launcher/` passes all four; `go test -count=1 ./internal/launcher/` is `ok`.
- Commit: `feat(1k5ntztyumy): the project picker shows names, preselects nothing and marks installed projects`.

**Task 3. The look at Scaleway (the test for AC5).** Files: `internal/installer/scaleway/installed_projects_test.go` and `installed_projects.go` (both new, from `$P/new-files/`).
- RED first (test file only): `go test -count=1 -run '^TestInstalledProjects' ./internal/installer/scaleway/` → build failure `undefined: InstalledProjects` (a new function: there is no older behaviour to fail).
- GREEN: the same command passes 3 tests; `go test -count=1 ./internal/installer/scaleway/` is `ok`.
- Commit: `feat(1k5ntztyumy): find the projects that already hold Leorna with the sign-in, read-only`.

**Task 4. The wiring and the failed look (the test for AC6).** Files: `internal/launcher/installed_projects_test.go` and `installed_projects.go` (new, from `$P/new-files/`), `cmd/launcher/main.go` (the one added line after `selector.Offer(projects)`).
- RED first (test file only): `go test -count=1 -run '^TestProjectPickerAC6SaysWhenTheInstallCheckFailed$' ./internal/launcher/` → build failure `undefined: MarkInstalledProjects`.
- GREEN: `go test -count=1 ./internal/launcher/ ./cmd/launcher/` is `ok` (the file adds 5 tests: the AC6 one, `TestMarkInstalledProjectsMarksThePickerFromScaleway`, `TestPickerWithoutACheckSaysNothingAboutIt`, `TestPickerWithNoProjectsSaysSo`, `TestSelectorOffersOnlyOfferedProjects`); `go build ./cmd/launcher/`.
- Commit: `feat(1k5ntztyumy): mark installed projects before the picker opens, and say so when the look fails`.

**Task 5. The page in a real browser, and Windows.** File: `internal/launcher/project_picker_chrome_test.go` (new, from `$P/new-files/`). It skips without `LEORNA_TEST_CHROME_BIN`, as the repo's other Chrome tests do (CI does not set it).
- Run it with a Chrome wrapper (copy `$P/chrome.sh` into the builder's own scratch; it sets `LD_LIBRARY_PATH` and starts `~/.cache/chrome-for-testing/chrome-linux64/chrome`): `LEORNA_TEST_CHROME_BIN=<wrapper> LEORNA_PICKER_EVIDENCE_DIR=<evidence>/builder go test -count=1 -v -run '^TestProjectPickerChoosingAProjectInChrome$' ./internal/launcher/` → `--- PASS`, and four pictures: `ac1-name-and-small-id.png`, `ac2-nothing-preselected.png`, `ac3-marked-project-chosen.png`, `ac6-could-not-check.png`. Open each one and look at it.
- Windows: `GOOS=windows GOARCH=amd64 go build -o /dev/null ./cmd/launcher/` and `GOOS=windows GOARCH=amd64 go vet ./cmd/launcher/ ./internal/launcher/ ./internal/installer/scaleway/` exit 0 (both did on the prototype).
- Windows Chrome (a check, not a criterion; say "not run" with the reason if Windows Chrome is missing or the run is refused): `GOOS=windows GOARCH=amd64 go test -c -o <a Windows temp folder of the builder's own>\picker.test.exe ./internal/launcher/`, then run it through `powershell.exe` with `LEORNA_TEST_CHROME_BIN` set to the installed `chrome.exe` and `-test.run "^TestProjectPickerChoosingAProjectInChrome$" -test.v`. The test starts its own headless Chrome on a fresh temp profile. It never touches the installer's window, the `installer\chrome-profile` folder or any `.dpapi` file, and needs no running installer.
- Commit: `feat(1k5ntztyumy): drive the project picker in Chrome`.

**Task 6. Deliberate breaks** (`mutation-testing-discipline`; the guard and the look are what the story's safety rests on). In a `git archive HEAD` copy of the branch under the builder's scratch, never in the worktree: `python3 $P/mutants.py <copy> <evidence>/builder/mutants` → last line `killed 30, survived 0` (it runs every `go test` under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0` and counts a break as killed only when the named test prints its own `--- FAIL`). Add a break for anything the builder had to write differently from the prototype. No commit.

**Task 7. Checks before `ready-for-review`** (Justin's batch rule: tests now, gates later).
- `gofmt -l cmd internal` prints nothing; `go vet ./cmd/launcher/ ./internal/launcher/ ./internal/installer/scaleway/`; `golangci-lint run ./...` → `0 issues.` (the whole repo, no database needed: batch 3's combine went red on one story's lint finding).
- `go test -race -count=1 ./internal/launcher/ ./internal/installer/scaleway/ ./cmd/launcher/ ./internal/cloud/scaleway/` → all `ok`.
- One log per agent-run criterion on the last commit, each with a `HEAD=` first line and an `EXIT=` last line, the test run alone by its exact anchored name, e.g. `go test -count=1 -v -run '^TestProjectPickerAC1EntriesShowTheNameAndKeepTheIDSmall$' ./internal/launcher/`. The same six tests on a detached copy of `b348ebc` holding only that criterion's test files from the branch: `project_picker_ac_test.go` alone for the first four (each prints its own `--- FAIL`); `project_picker_ac_test.go` plus `installed_projects_test.go` for the sixth (`undefined: MarkInstalledProjects`); `internal/installer/scaleway/installed_projects_test.go` for the fifth (`undefined: InstalledProjects`).
- `ac4-refused-pick.png` and `ac5-read-only-look.png`: terminal captures of those two runs (command, output, `EXIT=`), no banner, no SHA on the picture.
- **Not now:** full `make check`, `scripts/test-module-add.sh`, `delivery/stories.json`, any push, any live step, any review. They belong to the combined branch.
- Stop at `ready-for-review` and report the branch, the last commit, the test tallies and the pictures.

**Task 8. Docs and records.** No README changes: `cmd/launcher/README.md:4` ("you sign in to Scaleway and pick a project") stays true, and its line 17 describes the other mode's picker. The code comments on the new functions are the documentation. The builder edits no skill and no memory note: it reports. The finisher writes the story's status line in the shared notes at hand-over and, on "make a PR", the batch's `delivery/stories.json` entries.

## Touched files

New (7): `internal/installer/scaleway/installed_projects.go`, `internal/installer/scaleway/installed_projects_test.go`, `internal/launcher/installed_projects.go`, `internal/launcher/installed_projects_test.go`, `internal/launcher/selector_installed.go`, `internal/launcher/project_picker_ac_test.go`, `internal/launcher/project_picker_chrome_test.go`.
Changed (5): `internal/launcher/ui_installer.go` (+38 −2: `InstallerSelectData`, `installerSelectTemplate`), `internal/launcher/server.go` (+8: `handleInstallSelectForm`, `handleInstallSelectSubmit`), `internal/launcher/selector.go` (+4: the `Selector` struct), `cmd/launcher/main.go` (+1), `internal/launcher/ui_installer_test.go` (+2).
Not touched: `.github/`, OpenAPI, migrations, `go.mod`, `README.md`, `cmd/launcher/README.md`, `delivery/stories.json` (the finisher's), every other installer page.

## Pipeline and timing (Justin's rule)

Full pipeline, batch method (`feature-dispatch/references/batch-combine.md`). The builder builds test-first on `feat/1k5ntztyumy-scaleway-project-glance` from `b348ebc` and stops at `ready-for-review` after Task 7. **No reviewer, verifier or auditor runs, and no full gate, until the batch-3 PR has merged and the seven batch-4 branches are combined into one branch.** Then, on the combined head: one combine agent runs the full gates once and this story's seven tests by exact name; this story gets its own round-1 reviewer, fix loop, verifier and blind auditor; `ac-check.sh` with base = the new `main`; one live sitting for the batch (AC7 here); one PR for the seven.

## Checks beyond tests

Agents never click in Justin's installer window, never start a real install or delete, and never call a real cloud API. No agent step of this story needs a server: the Sprint 12 address file is not read by any role.

**The local chain (agents, WSL):** `TestProjectPickerChoosingAProjectInChrome` is the installer's own picker run end to end short of the real cloud, inside `go test`: a fake Scaleway API (`httptest`) → the installer's own look (`MarkInstalledProjects`, pointed at the fake with `scw.WithAPIURL`) → the real selector → the real installer server → its real page in headless Chrome for Testing → real clicks. It checks, in order: as the page opens nothing is chosen, Install is off, the "choose" line shows, no id, no "already installed" line; pressing Install then sends no pick; choosing "Default" switches Install on and shows "Project ID: <its id>"; choosing the marked project shows its mark, its id and the "already installed" line; back on "Default" that line is gone; pressing Install posts the chosen project and region, the label turns to "Starting installation…", and changing the box then does not switch Install back on; in a 560 px high window the page can scroll; on a second server whose look failed, the "Could not check…" line shows, nothing is marked and Install still works. It takes the four pictures. The verifier and the blind auditor each run it themselves into their own folders.

**Windows (agents):** the installer builds and vets for Windows from the branch, and the same Chrome test runs natively against Windows Chrome (Task 5). This is the nearest an agent gets to the real window.

**The live check (AC7, Justin only).** When: after the seven are combined and the batch's installer is built from the combined head, in the batch's one live sitting, and **before** the sprint-end delete of the Sprint 12 server (`1k5ntztyx6q`'s last step), so that one project still holds Leorna.
1. The main session (or the batch's deployer agent) builds the installer from the combined head as on 2026-12-09 (`scripts/dist.sh`, its own version label), puts it in a new folder beside the others (`%LOCALAPPDATA%\Leorna-S12-20261209\bin-b4\leorna-installer.exe`), records its SHA-256, checks that no other installer is running, and starts it with the usual start script pointed at that file.
2. Justin clicks **Access Leorna**, then **Scaleway**, and signs in if asked. The window moves to "Where should Leorna live?".
3. He should see: the Project box reads "Choose a project…"; Install Leorna is dim; under the box "Choose a project to continue."; **no** line starting "Could not check".
4. He opens the box: every project by its name only; the project with the Sprint 12 server reads "<its name> · Leorna installed"; no other entry has the mark.
5. He chooses that project: "Project ID: …" in small text and "Leorna is already installed in this project. The installer will not install a second copy." appear, and Install lights up. He chooses another project: the "already installed" line goes away.
6. **He does not press Install.** He closes the window. Nothing was created, changed or deleted: the installer makes its first key only after Install (`cmd/launcher/main.go:434`).
7. He says what he saw; the main session writes it to `evidence/1k5ntztyumy/live/ac7.json` with the time and the installer's SHA-256. No picture is needed. If he wants one for ClickUp, it is of step 3 or 4 (names only), never of step 5: the "Project ID" line is his real project id.
If he sees "Could not check…": AC7 is not met. The reason is in the installer's `deployment.log` on the line `ERROR  projects`; an agent reads that one line (ids cut to 4 characters in anything it writes) and the story goes back to a fixer.

## Overlap and merge order (for the combine step)

Two sibling plans were saved when this one was finished (checked 2026-12-14 19:50 UTC): `1k5ntztyumu-coming-soon-overlap.md` and `1k5ntztyumc-readme-install-one-step.md`. Their rows below are fitted to them; the other four rows are written from the cards and hunt findings, and the combine agent rereads them against those plans. **With `b348ebc` (batch 3): nothing in common** (it changed `internal/web` only).

| Sibling | Where it meets this story | What to do |
| --- | --- | --- |
| `1k5ntztyunx` second window (hunt root cause: `selector.go:47`, `Selector.Submit`) | `internal/launcher/selector.go`; `server.go` `handleInstallSelectSubmit`; the click handler in `installerSelectTemplate`'s script (`ui_installer.go:386-407`) | This story stays out of its blocks: it does not edit `Submit`, `Await`, the `s.selector.Submit(…)` call, the 204 line or the click handler. Its pieces are: two fields at the end of the `Selector` struct; the `Offers` check placed **above** `region :=` (five lines above the `Submit` call); a script block of its own **above** the existing `<script>`; CSS right after `select:focus{…}`; the Project field and `disabled` on the button. On a text conflict keep both sides whole. |
| `1k5ntztyunx`, and any sibling whose tests or scripts go through the picker (`1k5ntztyumg`, `1k5ntztyumj`, `1k5ntztyumn` reach their pages by pressing Install) | Behaviour, no text conflict | (1) A Go test that posts to `/install/select` must `selector.Offer` the project it posts, or it now gets 422. (2) A browser script must choose a project before pressing Install (the button is off until then) and find entries by name alone, no " (id)". (3) If `1k5ntztyunx` answers a second pick with its own status, the order is: CSRF 403, then this story's 422 for a bad project, then the region's 422, then theirs. |
| `1k5ntztyumj` rerun after an interrupted install (`cmd/launcher/main.go:464`, `installer_flow.go`) | `cmd/launcher/main.go` | This story adds one line after `selector.Offer(projects)` (line 389), 75 lines above theirs. Meaning: a half-done install (databases, no control plane) is **not** marked by this story (Q3); a project where the installer finds two Leorna containers is marked like any other. |
| `1k5ntztyumg` progress page stop and retry | `ui_installer.go` (another template; `InstallerProgressData` sits 3 lines under `InstallerSelectData`), maybe `main.go`'s install closure | No shared block. If a sibling moves or wraps the install closure in `main.go` (a retry may), git cannot place this story's line: put `launcher.MarkInstalledProjects(ctx, selector, extracted.SessionToken, extracted.OrganizationID, deployLog.Errorf)` back right after `selector.Offer(projects)`. A retry that runs the flow again runs the look again, which is right: the marks are refreshed. |
| `1k5ntztyumu` "Coming soon" labels (plan read) | `ui_installer.go`, `installerProvidersTemplate` only | Another template, 40 lines above the picker's. Its plan asks this story not to touch that template: it does not. Its tests use the provider page and `POST /install/start`, never the picker. Nothing shared. |
| `1k5ntztyumn` "Leorna is installed" page | none | That page is where a marked project leads after Install. Nothing shared. |
| `1k5ntztyumc` README (plan read) | No file in common (this story edits no README and no doc). Its tests read the picker's words "Where should Leorna live?", "Project", "Region" and "Install Leorna" from the page. | This story keeps all four words as they are, so its tests stay green. Its `docs/install.md` step 3 says "Pick the **Project** … Press **Install Leorna**": still true. At the combine, add there what is new, in one sentence: nothing is preselected, and a project that already has Leorna is marked "Leorna installed". Its "Come back to it later" text ("pick the same project") stays true: that project now carries the mark. |
| all | `internal/launcher/ui_installer_test.go` | This story inserts one line in each of two older tests (lines 248 and 279). Siblings that add tests at the end of the file do not collide. `delivery/stories.json`: not touched by any builder. |

**Suggested order:** `1k5ntztyumu` and `1k5ntztyumn` (pages of their own; `1k5ntztyumu`'s plan says first or anywhere), then **this story**, then `1k5ntztyunx`, `1k5ntztyumj`, `1k5ntztyumg` (the three that work on the install run), and `1k5ntztyumc` last, as its plan asks (its tests read every page's final words). That way any conflict with this story shows up while merging one of the three install-run stories, with the simple rule above: keep their code, keep this story's named pieces. After the last merge the combine agent runs this story's seven tests by exact name, with `LEORNA_TEST_CHROME_BIN` set for the Chrome one.

## Choices and assumptions

- **The mark's rule is the installer's own:** a Leorna-tagged container in a Leorna-tagged container namespace, the things `detect.go` looks for after the pick. A container counts whether or not it has its public address yet, so a project whose control plane is still starting is marked too.
- **Where the look runs:** in the install run, right after the project list loads and before the window moves to the picker, at most 15 s. While it runs the window still shows the Scaleway console, as it does today while the list loads. No new progress step is published.
- **One region:** the look reads the regions the installer offers (`fullInstallRegions`, today `fr-par` only). If a second region is ever offered, a mark will mean "in one of the offered regions".
- **The words:** "Choose a project…", "Choose a project to continue.", "· Leorna installed", "Project ID: …", "Leorna is already installed in this project. The installer will not install a second copy.", "Could not check which projects already have Leorna. The installer checks the project you pick when you press Install." The "second copy" sentence is true in both modes: a normal run opens the "Leorna is installed" page, `launch.bat resume` redeploys the same control plane.
- **Install Leorna keeps its name** for a marked project. Changing it would mean editing the click handler that `1k5ntztyunx` works on.
- **Two projects with the same name** are told apart by the small id line once chosen and by the hover text. No id is added to the entries.
- **The picker of a run nobody checked** (tests, older callers) marks nothing and says nothing about it; only a failed look prints the "Could not check" line.
- **Resume mode** (`launch.bat resume`) gets the same page: nothing preselected. Preselecting the saved install's project with an explanation is listed under "Other things found".
- **The 422 for an unoffered project** is stricter than "not empty": the page can only post what it offered, so anything else is a stale or forged request.

## Risks

- **The look against the real Scaleway is not proven by any agent.** The same two listings with the same kind of client are what `launch.bat audit` runs (`audit.go:172`, `:182`), but no record of this session shows them answering a real sign-in. If Scaleway refuses them (for example a sign-in without the right to list containers), the admin sees the "Could not check…" line and installs as today (AC6). AC7 is the live proof.
- **`cmd/launcher/main.go`'s one line is not reached by any test** (that function needs Chrome and a real sign-in; none of it is tested today). A branch where the line is missing passes every agent check and fails AC7 at step 4. The reviewer should read that line.
- **An entry's hover text is up to the browser.** Chrome may not show a tooltip on a dropdown entry. The small "Project ID" line is the part that always shows; the hover text is the extra.
- **A headless screenshot cannot show the open dropdown** (it is a native popup), so the pictures show the box closed with the chosen entry. The open list is seen by Justin in AC7 and read entry by entry by the tests.
- **A slow Scaleway delays the picker by up to 15 s** once per run.
- **The marks are a snapshot** taken at sign-in. A server deleted or installed while the page is open is not reflected; the installer's own check after Install stays the authority.
- **Siblings' tests and scripts** that press Install without choosing, or post an unoffered project, break on the combined head until they follow the two rules in "Overlap".
- **Chrome tests on the loaded desktop** can fail only at `t.TempDir` cleanup ("directory not empty") after every assertion passed: a known teardown race; rerun and report both runs.

## What the planner proved (scratch copies of `b348ebc` under `~/.cache/b4-umy-p/`; nothing in any repo touched)

Everything is saved in `~/.hermes/plans/leorna/evidence/1k5ntztyumy/planner/`.
- **Red on the old code:** `logs/red-base-b348ebc.log`: the four page tests each print their own `--- FAIL` (the messages quoted under the criteria); `logs/red-base-ac5.log` and `logs/red-base-ac6.log`: `undefined: InstalledProjects`, `undefined: MarkInstalledProjects`.
- **Green on the prototype:** `logs/green-proto.log`: 6 `--- PASS`. `logs/proto-packages.log`: the four touched packages `ok`. Per test: 222 passed and 1 skipped on the base, 234 passed and 2 skipped on the prototype (the new skip is the Chrome test without its variable), 13 new tests, no older test changed its outcome once the two `ui_installer_test.go` lines were in.
- **What the change breaks in older tests:** exactly one, `TestInstallerServerPostInstallSelectSubmits204` (422, it posts a project nobody offered). Fixed by one line; one more line keeps the region test honest (Task 1).
- **The page in Chrome:** `logs/proto-chrome.log`: `TestProjectPickerChoosingAProjectInChrome` passes; `shots/`: its four pictures, looked at. Without the short-window rule the same test fails ("in a 560 px high window the 503 px card cannot be scrolled (overflow "hidden")").
- **Deliberate breaks:** `mutants.py`, `logs/mutants/`: 30 of 30 killed, each by the test named for it (ids back in the entries, no hover id, the "choose" line missing or pickable, a project preselected, Install on from the start, no mark, every project marked, the guard gone, empty-only, wrong status, namespace or container tag ignored, a namespace alone counting, not asked per organization, a failed look recorded as fine, no time limit, 150 s, nothing logged, the note never or always shown, …). Three first drafts were not real breaks (two did not compile, one had no test); they were rewritten and a test line was added.
- **Lint, race, Windows:** `logs/proto-lint-race.log`: `golangci-lint` 0 issues on the three packages, `go test -race` clean, `GOOS=windows` build and vet exit 0. The launcher's test binary also cross-compiles for Windows (20 MB).
- **The patch is the prototype:** `existing-files.patch` plus `new-files/` applied to a clean export of `b348ebc` give a tree equal to the tested prototype (`diff -r` clean).

## Skills

Builder: `leorna`, `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the guard of AC4 and the read-only look of AC5), `security-best-practices` (the new script carries the page's nonce; the sign-in token is used for reads only and never logged; the pick is validated on the server), `ux-frontend-workbench` (the wording and the look of the new lines), `frontend-testing-workflow` (the Chrome test). Reviewers: `requesting-code-review`, `code-review-practice`. Fixers: `receiving-code-review`. **None of these has a "Mandatory Validation and Agent Defect Loop" section.** Not needed: `multi-tenant-auth-management`, `api-contract-drift-guard`, `backend-data-migrations` (no tenant data, no API, no migration). Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.

## Done bar

- Every criterion accepted on the combined head by the verifier and the blind auditor (`ac-check.sh`: `READY FOR THE USER`, with AC7 owed to Justin until he has looked), a picture for each: `ac1-name-and-small-id.png`, `ac2-nothing-preselected.png`, `ac3-marked-project-chosen.png`, `ac4-refused-pick.png`, `ac5-read-only-look.png`, `ac6-could-not-check.png`; AC7 is Justin's word in `live/ac7.json`. No banner or label on a picture; no domain, address bar, tenant id, key, token or email (the test projects and ids are made up).
- Full gates once on the combined head (`make check`, `scripts/test-module-add.sh`, `python3 -m unittest scripts/test_release.py`), CI green on the batch's PR.
- Delivery gate (`delivery/README.md`): on "make a PR" the batch finisher appends, as text at the end of `delivery/stories.json`, `"1k5ntztyumy": {"name": "Admins can pick the right Scaleway project in the installer at a glance", "prs": {"LeornaAI/leorna-control-plane": [<PR number>]}}`; after the merge and main's CI, `python3 scripts/check-story-shippable.py 1k5ntztyumy` passes.
- The builder never pushes. Nothing is posted to ClickUp until Justin says "post" and the PR is merged.

**Closing comment, draft** (`clickup-evidence.md`; the finisher fills the brackets):

```
✅ Merged and done — Admins can pick the right Scaleway project in the installer at a glance (1k5ntztyumy)

WHAT WAS DONE
- leorna-control-plane PR #<n> (merged <date>, merge <sha7>, part of the batch-4 installer PR): the installer's project page lists projects by name, preselects nothing, and marks a project that already holds Leorna before Install.

WHAT WAS VERIFIED
| # | Acceptance criterion | Test / evidence | Result |
| --- | --- | --- | --- |
| 1 | Entries show the project name; the id only on hover or in small text | TestProjectPickerAC1EntriesShowTheNameAndKeepTheIDSmall + ac1-name-and-small-id.png | ✅ |
| 2 | No project is preselected, or the preselection is explained | TestProjectPickerAC2NoProjectIsPreselected + ac2-nothing-preselected.png | ✅ |
| 3 | A project that already holds a Leorna install is marked before Install | TestProjectPickerAC3MarksProjectsThatAlreadyHoldLeorna + ac3-marked-project-chosen.png | ✅ |
| 4 | A pick without an offered project starts nothing | TestProjectPickerAC4RefusesAMissingOrUnofferedProject + ac4-refused-pick.png | ✅ |
| 5 | The look at Scaleway only reads, with the admin's sign-in | TestInstalledProjectsAC5FindsLeornaContainersReadOnly + ac5-read-only-look.png | ✅ |
| 6 | A failed look is said on the page and stops nothing | TestProjectPickerAC6SaysWhenTheInstallCheckFailed + ac6-could-not-check.png | ✅ |
| 7 | The real installer, with a real sign-in | Justin looked on <date>: <what he saw> | <✅ / not done> |
- Also run: the picker end to end in Chrome against a fake Scaleway (TestProjectPickerChoosingAProjectInChrome), natively on Windows Chrome <yes/no>; 30 of 30 deliberate breaks caught.
- Gates on <sha7>: make check ✅ · lint 0 ✅ · audit ✅ (gates-<sha7>.png)
- CI on the PR: Go quality gates ✅ — <Actions run URL>

NOT VERIFIED
- <"nothing left", or: the look on the real installer (criterion 7), with the reason>
```

## Other things found (not folded in)

1. **The old `--out` mode's picker has the same two faults** (`internal/launcher/ui.go:126`: "Name (id)", first project preselected; `server.go:146` passes any posted project on). Low: that mode makes no install, only a credential file. Not this card's page.
2. **Resume could preselect the saved install's project** and say why. Today a wrong pick in `launch.bat resume` ends at "Saved install not usable…" after a key was already made (`cmd/launcher/main.go:434`, `:496-517`). Idea, low.
3. **The Region box is a dropdown with one entry** (`fr-par`, `server.go:19`), explained only in the small print at the bottom. Cosmetic, low.
4. **`InstalledProjects` and the audit's collector read the same two listings** (`audit.go:172-190`). They could share one helper later; not done here because the audit's code keeps every namespace's project and every tagged container, and this story must not change the audit. Refactor, low.
5. **The installer's pages cannot scroll** (`html,body{overflow:hidden}` in each template), so on a short window the bottom of a tall card is cut off. This story fixes it for the project page only; the progress and "Leorna is installed" pages are taller. `1k5ntztyumu`'s planner found the same on the provider page (under about 480 px high). Low to medium on small laptops; for `1k5ntztyumg` and `1k5ntztyumn` to know.
6. **The hunt's own driver** (`1k5ntztwv8w-hunt/driver/walks/fake.mjs`, `pick()`) finds entries by "name (" and relies on a preselected project. It is a frozen record; anyone rerunning it after this story must update it. Low.

## Skill lessons

One, for the shared notes (`memory`, `leorna-control-plane-workflow.md`): an installer page can be proven end to end without the cloud and without a throwaway harness, inside `go test`: a fake Scaleway with `httptest` and `scw.WithAPIURL`, the real `InstallerServer`, chromedp with `LEORNA_TEST_CHROME_BIN` (the hunt used a `-overlay` harness for this). Two limits: a headless screenshot never shows a native dropdown's open list, and the test binary cross-compiles for Windows (`GOOS=windows go test -c ./internal/launcher/`) for a native Chrome run. Evidence: `evidence/1k5ntztyumy/planner/logs/proto-chrome.log`, `shots/`. Enforce: none.
