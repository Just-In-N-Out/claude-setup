# Plan: wrong input on admin forms shows an inline error, never a raw JSON page (1k5ntztyukc + 1k5ntztyn15)

Planner: Fable 5.2 high, 2026-12-09. Repo: `leorna-control-plane` only. Plan only; nothing was built.
Cards: [Bug: wrong input on the workspace, team, project and Change history forms opens raw JSON error pages](https://app.clickup.com/t/1k5ntztyukc) (hunt F-002) and [Bug: duplicate team name opens raw JSON 409 instead of an inline error](https://app.clickup.com/t/1k5ntztyn15) (Yan Xu). Neither card has comments, acceptance criteria or Verify steps.

## Open questions (the plan is written as if every ⭐ answer was chosen; "go" approves them)

**Q1. Mini or Full pipeline?** The fix touches 5 source files in one package and has one design choice (below). That is over the Mini guide of about 3 files.
- A ⭐ Full: two whole-story reviews (typed text is shown back)
- B Stay Mini: one package, one pattern, no data or API change

**Q2. How does the reviewed code get onto your live server?** (Same question for all four Sprint 12 jobs; details in "Live checks".)
- A ⭐ One combined build of all reviewed stories, redeployed
- B Each story's branch alone, one after another
- C Live check on main, after each PR is merged

**Q3. Change history filtered by a name ("Dev Admin")?**
- A ⭐ Show "needs an ID" beside the field; name search stays Yan's card
- B Also make the filter accept names in this story

**Q4. Other raw JSON pages on these forms that are not wrong input** (sign-in expired → 403 `CSRF_REJECTED`, a member's 403, a server fault 500/503)?
- A ⭐ Leave as they are; listed as a follow-up
- B Include the expired sign-in case here

## Playback

When an admin types something wrong on Workspace, Teams, Projects or Change history (a name of only spaces, a duplicate team or project name, an expiry in the past, a name in the actor filter) or acts in a tab whose team or project was deleted in another tab, the browser shows a raw JSON error document with no way back, and what was typed is lost. Wanted: the same page again, with a sentence beside the field saying what to change, and the typed values still in the form. One shared way of doing this for the four pages, not four separate patches.

## Acceptance criteria

All written by the planner (the cards have none). AC2 keeps Yan's "What you expected" words and is marked card; the rest are **proposed**. None is `(live)`: an agent runs every live check.

- AC1 (proposed): Workspace: saving a name of only spaces shows the Workspace page again (HTTP 400, HTML, not `application/problem+json`) with "Enter a workspace name: 1 to 200 characters, not only spaces." beside the name field, the typed text still in the field and the stored name unchanged. Test: `TestAC1WorkspaceBlankNameShowsInlineError`
  Verify: unit test (`internal/web`, no database). Browser screenshot of the Rename workspace section with the sentence. **Live server:** open Workspace, replace the name with three spaces, Save name → same page, sentence beside the field, heading still shows the old name.
- AC2 (card 1k5ntztyn15): Teams, duplicate name: "Keep the admin on the Teams page. Show a clear duplicate-name error beside the creation form and preserve the entered name so it can be changed." Test: `TestAC2TeamDuplicateNameShowsInlineError`
  Verify: unit test: HTTP 409 HTML page, `A team named "Platform" already exists. Choose another name.` beside the Create a team form, `Platform` still in the Name field, still one team of that name. Browser screenshot. **Live server:** Teams → create team `s12-ukc-<time>` → submit Create team again with the same name → same page with the sentence and the name kept.
- AC3 (proposed): Teams, stale tab: adding a member to a team that was deleted in another tab shows the Teams page again (HTTP 404, HTML) with "That team was deleted meanwhile, so nobody was added." above the team list. Test: `TestAC3TeamDeletedMeanwhileShowsInlineError`
  Verify: unit test. Browser screenshot. **Live server:** two tabs on Teams; tab 2 deletes team `s12-ukc-<time>`; tab 1 picks a person on that team's row and presses Add member → Teams page with the sentence, the team no longer listed.
- AC4 (proposed): Projects, expiry in the past: creating a project with a past expiry shows the Projects page again (HTTP 400, HTML) with "The expiry must be in the future. All times are UTC." beside the Expiry field, and the typed name, chosen team and typed expiry still in the form; no project is created. Test: `TestAC4ProjectPastExpiryShowsInlineError`
  Verify: unit test. Browser screenshot. **Live server:** Projects → name `s12-ukc-p-<time>`, any team, expiry `2020-01-01 00:00` → Create project → same page, sentence beside Expiry, all three values kept.
- AC5 (proposed): Projects, duplicate name: creating a project whose name already exists in that team shows the Projects page again (HTTP 409, HTML) with `A project named "<name>" already exists in that team. Choose another name.` beside the Name field and the typed values kept; still one project of that name. Test: `TestAC5ProjectDuplicateNameShowsInlineError`
  Verify: unit test. Browser screenshot. **Live server:** create project `s12-ukc-p-<time>` with a future expiry, then create it again in the same team → same page with the sentence, values kept.
- AC6 (proposed): Projects, stale tab: renewing a project that was deleted in another tab shows the Projects page again (HTTP 404, HTML) with "That project was deleted meanwhile, so it was not renewed." above the project list. Test: `TestAC6ProjectDeletedMeanwhileShowsInlineError`
  Verify: unit test. Browser screenshot. **Live server:** two tabs on Projects; tab 2 deletes `s12-ukc-p-<time>`; tab 1 presses Renew on its row → Projects page with the sentence, the project no longer listed.
- AC7 (proposed): Change history: filtering by the actor's name "Dev Admin" shows the Change history page again (HTTP 400, HTML) with "Actor ID must be an ID, not a name. Copy one from the Actor column, or clear the filters." beside the Actor ID field, "Dev Admin" still in the field and the Clear filters link present. Test: `TestAC7AuditActorNameShowsInlineError`
  Verify: unit test (asserts the whole sentence: the field's label already says "Actor ID"). Browser screenshot. **Live server:** Change history → type `Dev Admin` in Actor ID → Filter → same page with the sentence and the typed name kept; Clear filters returns the full list.
- AC8 (proposed): Through the real routes and a real Postgres store, each wrong input in the "Form actions and sentences" table below (every form action of the four pages, each with every wrong-input answer the store can give it) returns an HTML page carrying that row's sentence, and none returns `application/problem+json`. Test: `TestAC8AdminFormWrongInputWithPostgres`
  Verify: integration test in `internal/web` against the Postgres test container (`LEORNA_TEST_DATABASE_URL`), signed in as an admin through the test's own session, one sub-test per table row. Terminal capture of the run with every sub-test's pass line. No live check (AC1–AC7 are its live rows).
- AC9 (proposed): Nothing else changes: the JSON API (`/v1/teams`, `/v1/projects`, `/v1/audit`) answers the same wrong inputs with the same problem documents as on the base (`INVALID_REQUEST`, `TEAM_CONFLICT`, `INVALID_PROJECT`, `PROJECT_CONFLICT`, `NOT_FOUND`), and each of the four pages' forms still answers a wrong CSRF token with 403 `CSRF_REJECTED` as a problem document and writes nothing. Test: `TestAC9ApiAndCsrfAnswersUnchanged`
  Verify: unit test, green on the base too (it pins behaviour that must not move). Terminal capture. No live check.

## Root cause (proven on today's `main`, 4a3a8fd)

The console's form handlers hand every store error to the JSON API's error writers. `writeProblem` (`internal/web/handler.go:706-744`) always answers `Content-Type: application/problem+json`. None of the four pages has a code path that renders the page with a message.

| Card's case | Where the store refuses | Where the console turns it into JSON |
| --- | --- | --- |
| Workspace name of only spaces → `INVALID_WORKSPACE` 400 | `internal/store/postgres/tenants.go:23-25` | `workspace_view.go:101-103` → `workspaceError` `:109-112` |
| Duplicate team → `TEAM_CONFLICT` 409 (Yan's card) | `UNIQUE (tenant_id, name)`, `migrations/000003_teams.up.sql:13`; `teams.go:263-264` | `teams_view.go:197-201` → `teamResult` `teams.go:66-80` |
| Member added to a deleted team → `NOT_FOUND` 404 | `withTeam`, `teams.go:26`/`:53` | `teams_view.go:195`, `:199-201` → `teamResult` |
| Project expiry in the past → `INVALID_PROJECT` 400 | `projects.go:17-19` | `projects_view.go:102`, `:107-109` → `projectResult` `projects.go:27-45` |
| Duplicate project → `PROJECT_CONFLICT` 409 | `UNIQUE(tenant_id,team_id,name)`, `migrations/000005_projects.up.sql:10` | same |
| Renewing a deleted project → `NOT_FOUND` 404 | `withProject`, `projects.go:42-48` | `projects_view.go:104`, `:107-109` |
| Change history, actor "Dev Admin" → `INVALID_REQUEST` 400 "The team request is invalid" | actor must be a UUID, `internal/store/postgres/audit.go:32-34` | `web/audit.go:30-33`: the page shares `auditRecords` with the JSON API and calls `teamResult` |

(All store paths are under `internal/store/postgres/`, all console paths under `internal/web/`.)

**Still reproduces on main.** The hunt saw it on `cde98ce`; main is now `4a3a8fd` and none of these files changed in a way that fixes it. Proof: a probe test with the seven cases, run on a clean export of `4a3a8fd`, fails all seven on the first assertion with the cards' exact symptom (`Content-Type = "application/problem+json"`, codes `INVALID_WORKSPACE`, `TEAM_CONFLICT`, `NOT_FOUND`, `INVALID_PROJECT`, `PROJECT_CONFLICT`, `NOT_FOUND`, `INVALID_REQUEST`).
- Probe: `~/.hermes/plans/leorna/evidence/1k5ntztyukc/planner/inline_errors_probe_test.go` (the builder may start from it)
- Log: `~/.hermes/plans/leorna/evidence/1k5ntztyukc/planner/probe-base-4a3a8fd.log`
- Rerun: copy the probe into `internal/web/` of a clean export, then `go test -count=1 -run 'TestAC[1-7]' ./internal/web/` (no database needed).

**Working pattern already in the repo** (what these four pages lack): other console pages have a render function that takes a status and a message and is called by both the GET and the failed POST, e.g. `renderCostAlerts(w, r, form, message, status)` (`cost_alerts.go:149`), `renderSSOAdmin(… message string, status int)` (`sso.go:304`), `renderClientVersions(… status int, message string, approveForm …)` (`client_versions.go:204`), `renderSetup` (`setup.go:129`). The fix brings the four pages in line with that pattern; it does not introduce a new repo-wide one.

## The fix

**One shared mechanism, used by the four pages only.** In `internal/web/admin_ui.go`:

```go
// formNotice is what a console page shows after a form was answered with wrong input: which
// form, the sentence to show beside it, and what the admin typed. The zero value shows nothing.
type formNotice struct {
	Form    string     // the page's name for the form: rename, create, member, remove, renew, delete, filter, page
	RowID   string     // the team or project the form belongs to; "" for a page-level form
	Field   string     // the input the sentence sits beside; "" for the whole form
	Message string
	Values  url.Values // what was typed; never the CSRF token
}

// On reports whether the notice belongs to this form (and row).
func (n formNotice) On(form, rowID string) bool {
	return n.Message != "" && n.Form == form && n.RowID == rowID
}

// Value is what the admin typed into the named input.
func (n formNotice) Value(name string) string { return n.Values.Get(name) }

// typedValues copies the posted fields a page may show again. The CSRF token never travels in a
// notice: each page prints its own from the cookie.
func typedValues(r *http.Request) url.Values {
	out := url.Values{}
	for key, values := range r.PostForm {
		if key != "csrfToken" {
			out[key] = append([]string(nil), values...)
		}
	}
	return out
}

// formInputStatus sorts a store error from a console form: wrong input or a stale tab (the page
// is shown again with a sentence, under this status) against everything else (the caller keeps
// its problem document).
func formInputStatus(err error) (int, bool) {
	switch {
	case errors.Is(err, org.ErrInvalid):
		return http.StatusBadRequest, true
	case errors.Is(err, store.ErrConflict):
		return http.StatusConflict, true
	case errors.Is(err, store.ErrNotFound):
		return http.StatusNotFound, true
	}
	return 0, false
}

// formNoticeCSS styles the sentence beside a field and the notice above a list.
const formNoticeCSS = `.field-error{color:#ffb4a5;margin:.4rem 0 0}.page-notice{padding:1rem 1.25rem;margin:1.5rem 0;border:1px solid #ffb4a5;border-radius:.75rem;color:#ffb4a5}`
```

**Per page, the same three steps:**
1. Rename the GET handler's body to `render<Page>(w, r, status int, notice formNotice)`; the GET handler becomes `handler.render<Page>(w, r, http.StatusOK, formNotice{})`. The render function writes `status` (`w.WriteHeader(status)` after the headers, before the body) and passes the notice to the template. Its own failures (store unavailable, list failed, no CSRF cookie, template error) keep today's problem documents.
2. In the form handler, **after the CSRF check passed** and the store returned an error: `if status, ok := formInputStatus(err); ok { handler.render<Page>(w, r, status, <notice>); return }`; otherwise today's `…Result`/`…Error` call, unchanged.
3. In the template: the sentence as `<p class="field-error" id="…-error" role="alert">{{…}}</p>` right after the field (the field gets `aria-invalid="true" aria-describedby="…-error"`), the typed value in the field's `value` (for the team `<select>`, `selected` on the typed option), and for a stale row a `<p class="page-notice" role="alert">` above the list. All values go through `html/template`'s escaping; never `template.HTML`.

**Rules that keep it safe and small:**
- Only the three store answers in `formInputStatus` are shown inline. `org.ErrForbidden` (403), CSRF failures, a wrong content type or an oversized body (both happen before the CSRF check and never come from the real form), 5xx and 503 keep their problem documents.
- The page is rendered only after the request's CSRF token was verified, so a forged POST never gets a page back.
- The HTTP status stays 400/409/404 (as `renderCostAlerts` and the others do); only the body changes from JSON to the page.
- The store stays the only judge of what is valid. The console chooses the sentence, with cheap local checks only to pick which field it sits beside (e.g. "the typed expiry is not after now" → beside Expiry); when no local check matches, the sentence sits on the whole form.
- Stale row rule: after a 404 (or 400) on a row form, the render function re-reads the list; if the row's team or project is no longer listed, the notice becomes the page-level "deleted meanwhile" notice; if it is still listed, the sentence sits beside that row's form.
- Change history: `auditRecords` is split so the page and the JSON API stop sharing an error writer: a small `auditFilter(r) (audit.Filter, error)` plus the list call; `ListAuditRecords` (API) keeps `teamResult`; `auditView` calls `renderAudit(w, r, status, notice)` with no rows on `org.ErrInvalid`.
- Routes, the OpenAPI contract, the stores and the migrations are not touched.

### Form actions and sentences (the builder uses these exact sentences; AC8 has one sub-test per row)

| Page · form action | Wrong input | Status | Sentence | Where it shows | Kept |
| --- | --- | --- | --- | --- | --- |
| Workspace · `POST /admin/workspace` | name of only spaces | 400 | Enter a workspace name: 1 to 200 characters, not only spaces. | beside Workspace name | typed name |
| Teams · `POST /admin/teams` | name of only spaces | 400 | Enter a team name: 1 to 200 characters, not only spaces. | beside Name | typed name |
| Teams · `POST /admin/teams` | duplicate name | 409 | A team named "<name>" already exists. Choose another name. | beside Name | typed name |
| Teams · `POST …/{teamId}/members` | team deleted meanwhile | 404 | That team was deleted meanwhile, so nobody was added. | above the list | — |
| Teams · `POST …/{teamId}/members` | not an email or ID | 400 | Enter the person's email address. | beside that row's member field | typed text |
| Teams · `POST …/{teamId}/members` | person does not exist, team still listed | 404 | That person was not found. Pick someone from the list. | beside that row's member field | typed text |
| Teams · `POST …/{teamId}/members/remove` | team deleted meanwhile | 404 | That team was deleted meanwhile. | above the list | — |
| Teams · `POST …/{teamId}/delete` | team already deleted | 404 | That team was already deleted. | above the list | — |
| Teams · `POST …/{teamId}/delete` | team still has projects | 409 | This team still has projects. Delete its projects first. | beside that row's Delete team | — |
| Projects · `POST /admin/projects` | expiry in the past | 400 | The expiry must be in the future. All times are UTC. | beside Expiry | name, team, expiry |
| Projects · `POST /admin/projects` | name of only spaces | 400 | Enter a project name: 1 to 200 characters, not only spaces. | beside Name | name, team, expiry |
| Projects · `POST /admin/projects` | duplicate name in the team | 409 | A project named "<name>" already exists in that team. Choose another name. | beside Name | name, team, expiry |
| Projects · `POST /admin/projects` | chosen team deleted meanwhile | 404 | That team was deleted meanwhile. Pick another team. | beside Team | name, expiry |
| Projects · `POST …/{projectId}/renew` | expiry not later than the current one, or in the past | 400 | The new expiry must be later than the current one and in the future (UTC). | beside that row's New expiry | typed expiry |
| Projects · `POST …/{projectId}/renew` | project deleted meanwhile | 404 | That project was deleted meanwhile, so it was not renewed. | above the list | — |
| Projects · `POST …/{projectId}/delete` | project already deleted | 404 | That project was already deleted. | above the list | — |
| Change history · `GET /admin/audit` | actor is not an ID | 400 | Actor ID must be an ID, not a name. Copy one from the Actor column, or clear the filters. | beside Actor ID | actor, target |
| Change history · `GET /admin/audit` | `limit` not 1–200, or target over 200 characters | 400 | That filter is not valid. Clear the filters and try again. | above the filter form | actor, target |

Any other invalid answer on a page (no local check matches) shows "That did not work: check what you typed and try again." on the form that was submitted, with its values kept. One row can't be reached in a browser on the live server: an unparsable expiry (`datetime-local` always sends a valid one); it gets the Expiry sentence "Enter the expiry as a date and time." and a unit test only.

## Choices made (and why)

1. **Re-render in place, no redirect.** A redirect with a message would need somewhere to keep the typed values (a cookie or the URL); the repo already re-renders with a status on other pages. Cost: a browser refresh on the error page asks to resubmit the form, as on those pages.
2. **Scope = the four pages on the cards.** `formNotice` is a small helper in `admin_ui.go`; the other ~50 files that call `writeProblem` are not touched. Moving every console form to it would be a repo-wide change: listed as a follow-up.
3. **Keep the error statuses** (400/409/404) so tests, logs and any script that reads the status see the same numbers.
4. **No name search in Change history** (Q3-A): the sentence says what the field takes. Filtering by people is Yan's card 1k5ntztyn1a.
5. **Sentences are fixed in this plan** so tests assert whole sentences, and they are plain English an admin can act on.

## Assumptions

- The live server runs in dev mode like the hunt's (an agent signs in through the server's own dev sign-in). If the Dev Admin sign-in job (1k5ntztyukn) changes that on the live server first, the live checks need the sign-in that job provides (see Overlap).
- A person "not found" on Add member can only come from the free-text field; with the directory picker the person is created from the email first.
- Row forms have no typed text except Add member and Renew; "kept" means those.

## Tasks (builder; worktree `~/Leorna/1k5ntztyukc-raw-json-errors`, branch `feat/1k5ntztyukc-raw-json-errors` from control-plane `main` 4a3a8fdb41ea89d21a16944c8766b3694141d70a; fast-forward the worktree to GitHub's main first and record the SHA; commits `fix(1k5ntztyukc): …`)

Forecast: build 60–90 minutes of editing plus gate time (`make check` with Postgres is the long part); review rounds on top.

Each task is test first: write the test, run it and see it fail with the card's symptom (`application/problem+json`), then make it pass. One commit per task, each green.

1. **Shared helper.** `internal/web/admin_ui.go`: the code block above. Test file `internal/web/form_notice_test.go`: `TestFormInputStatus` (the three errors → 400/409/404 true; `org.ErrForbidden`, a wrapped unknown error and nil → false; wrapped errors via `fmt.Errorf("%w")` still match) and `TestTypedValuesDropsCSRF`.
2. **Workspace** (the worked pattern for the rest). `workspace_view.go`: `renderWorkspace`; `workspaceForm` renders on `org.ErrInvalid` only (`workspaceError` stays for the rest); template: `formNoticeCSS`, the name input's value = typed text when the notice is on, else the stored name; the heading keeps the stored name. Test `TestAC1WorkspaceBlankNameShowsInlineError` in new `internal/web/inline_errors_test.go` (from the probe; assert the whole sentence, `value="   "`, `aria-invalid="true"`, and that `fakeWorkspace.renamedTo` is empty). The existing `TestWorkspaceFormRejectsBlankName` (status 400) must still pass unchanged.
3. **Teams.** `teams_view.go`: `renderTeams`; `teamForm` builds the notice per action (create / member / remove / delete) using the table; stale-row rule in `renderTeams`. Template: sentence beside Name with the typed name; per row beside the member field and beside Delete team; page notice above the list. Tests `TestAC2TeamDuplicateNameShowsInlineError`, `TestAC3TeamDeletedMeanwhileShowsInlineError`, plus `TestTeamFormWrongInputSentences` (table test for the other Teams rows, with a fake that returns each error).
4. **Projects.** `projects_view.go`: `renderProjects`; `projectForm` builds the notice (create: pick the field by local checks in this order: unparsable expiry, expiry not after `handler.now()`, blank name, else whole form; conflict → Name; not found → Team; renew/delete per table). Template: sentences, kept name/team/expiry, per-row renew value, page notice. Tests `TestAC4ProjectPastExpiryShowsInlineError`, `TestAC5ProjectDuplicateNameShowsInlineError`, `TestAC6ProjectDeletedMeanwhileShowsInlineError`, plus `TestProjectFormWrongInputSentences`. The fake project repository from the probe moves into the test file.
5. **Change history.** `audit.go`: `auditFilter`, `renderAudit`, `auditView` renders on `org.ErrInvalid`; `ListAuditRecords` unchanged in behaviour. Tests `TestAC7AuditActorNameShowsInlineError` (whole sentence, `value="Dev Admin"`, `href="/admin/audit"`) and `TestAuditInvalidLimitShowsInlineError`.
6. **Unchanged answers.** `TestAC9ApiAndCsrfAnswersUnchanged` in `inline_errors_test.go`: the API handlers (`CreateTeam` duplicate, `CreateProject` past expiry and duplicate, `RenewProject` missing, `ListAuditRecords` actor name) still answer `application/problem+json` with the base's codes; each of the four form handlers with a wrong `csrfToken` answers 403 `CSRF_REJECTED` as a problem document and the fake saw no write. Run it on the base export first and record that it is green there.
7. **Real routes, real store.** `TestAC8AdminFormWrongInputWithPostgres` in new `internal/web/inline_errors_postgres_test.go`, on the harness `TestTeamsAPIWithPostgres` uses (`teams_test.go:42-90`: skips without `LEORNA_TEST_DATABASE_URL`, applies migrations, real router, admin session with CSRF): one sub-test per table row (the unparsable-expiry row too, since a test can post it), each asserting `text/html`, the status, the whole sentence, the kept values and no `"code":` in the body. This test is what proves the fakes match the real store. Prove it can fail: revert one page's handler line and see that page's sub-tests go red, then restore.
8. **Gates and local screenshots.** `make check` per `leorna` → `references/gates.md` (Postgres container per `leorna-control-plane-workflow.md`); gofmt/vet/lint clean. One screenshot for each of AC1–AC7 from a local run of the branch (dev mode against the test Postgres, headless Chrome, `~/.cache/<4 chars>/{t,u}` as Chrome's temp and profile): the form's section only, showing the sentence and the kept values; terminal captures for AC8 and AC9 (command, pass lines, `EXIT=` line). Save under `~/.hermes/plans/leorna/evidence/1k5ntztyukc/builder/`. No banner or label on any image; no URL bar, server address, tenant ID or workspace handle (`tenant-…` on the Workspace page: capture the Rename workspace section only), token or email visible.
9. **The live-check script** (not in the product repo): `~/.hermes/plans/leorna/evidence/1k5ntztyukc/live/check-inline-errors.mjs`, modelled on the hunt's driver (`~/Leorna/1k5ntztwv8w-hunt/driver/lib.mjs`, read only: address from a file, dev sign-in, masking before every screenshot, refusing to save an image where an address, ID or email is still readable). It takes `--address-file`, `--out <folder>` and `--only AC<n>`; runs the seven live steps in "Live checks"; prints one `AC<n> PASS|FAIL` line each and never prints the address. The builder proves it against the local run from task 8 (address file = a scratch file holding the local origin), not against the live server.
10. **Docs & records (last).** `internal/web/README.md`: if it describes these pages or console form handling, add two lines on `formNotice` and the rule (wrong input → page again; other errors → problem document); if not, no doc change. `delivery/stories.json`: entries for `1k5ntztyukc` and `1k5ntztyn15` are added by the finisher's record commit once the PR number exists (appended as text at the end; both cards name the same PR). Closing-comment drafts for **both** cards in `clickup-evidence.md` format (WHAT WAS DONE / WHAT WAS VERIFIED with the AC → test → result table, gates, CI run, live run), posted only on "post" after merge. `leorna-workflow.md` status line by the main session. Stop at `ready-for-review`; never push.

## Touched files

- Source (5, all `internal/web/`): `admin_ui.go`, `workspace_view.go`, `teams_view.go`, `projects_view.go`, `audit.go`.
- Tests (new): `form_notice_test.go`, `inline_errors_test.go`, `inline_errors_postgres_test.go`. Existing tests stay unchanged and must pass (`workspace_view_test.go`, `teams_view_test.go`, `teams_test.go`).
- Records: `internal/web/README.md` (maybe), `delivery/stories.json` (finisher, after the PR exists).
- Not touched: `handler.go` (routes), `teams.go`/`projects.go` (API error writers), `internal/store/**`, `contracts/`, migrations, `.github/`.

## Live checks on Justin's live server

**What is checked:** the seven live steps written under AC1–AC7 above, one screenshot each (the form's section with the sentence and the kept values; masked as in task 8). They are run by an agent with the script from task 9, signed in through the server's own dev sign-in. The address is read from `~/.hermes/plans/leorna/live/sprint12-server-address.txt` and never printed, logged or shown on an image.

**Who and when:** after the review loop prints MOVE ON on the story's head and the candidate is on the server (below): first the **verifier** (`--out <evidence>/verifier/live/`), then the blind **auditor** (`--out <evidence>/auditor/live/`). Each records in its `ac.json` the commit the server reported (`/healthz`) or the deploy receipt's commit, and that the story's reviewed head is an ancestor of it. A fix after MOVE ON means a fresh review, a redeploy, then verifier and auditor again.

**Before pictures:** the hunt's own shots of the raw JSON pages on main (`~/Leorna/1k5ntztwv8w-hunt/walks/edge/shots/`, e.g. `081-projects.png`) are the "old code" live record; the verifier also runs each AC's test on the base.

**Test data:** the checks create one team and one project named `s12-ukc-<time>` and delete them through the console at the end (the stale-tab steps delete them anyway). They change nothing else: the workspace name is never saved, no member is added. Agents delete only rows the check created, never a cloud resource.

**How the candidate gets onto the server (Q2; one answer for all four Sprint 12 jobs).** Facts read from code and notes, nothing was run:
- The server runs main's published image now. Branch images are never published by CI.
- The installer can redeploy an existing install onto another image while keeping the address and the databases: resume mode (`LEORNA_RESUME=1`, `cmd/launcher/main.go:339-348`, `internal/installer/orchestrator/steps.go:122-125`), with `LEORNA_IMAGE_SOURCE=local` (builds the checked-out code with Docker and pushes it to the project's own registry, `internal/installer/image/image.go:39-48`) or `LEORNA_PREBUILT_IMAGE=<ref>`. The shared note "No in-place update: delete and reinstall" (`own-control-plane-install.md`) is older than this code.
- Resume needs the saved install state of the machine that installed the server (Windows only), Docker for a local build, and a Scaleway sign-in in the installer's browser when its profile has none left: **that sign-in is Justin's**.
- No note records a resume run that worked, so the first one is a trial.
- A local build does not stamp its commit (`Containerfile:9` defaults `LEORNA_BUILD_COMMIT=unknown`; `image.go:41` passes no build argument), so `/healthz` will say `unknown` unless the deployer builds with the argument: the deployer writes a receipt instead.

Recommended (Q2-A): **one combined candidate.** A local-only branch `test/sprint12-live` in its own worktree = main + each Sprint 12 story's reviewed head, merged in as each one reaches MOVE ON (never pushed). A **deployer** agent, dispatched by the main session (one at a time, never while a verifier or auditor is running live checks), redeploys it with resume + local image mode and writes `~/.hermes/plans/leorna/live/sprint12-deploy.json`: the combined commit, the story heads it contains, the image digest, the time; no address. Why combined: the four stories touch different parts, the data stays, and with forward-only migrations a server can't safely go back from one story's branch to main and on to a sibling's. Going back to main: after the PRs merge, a resume with `LEORNA_PREBUILT_IMAGE=ghcr.io/leornaai/control-plane:<main sha>` (the route proven on 2026-12-07 for installs).
If the first resume fails and can't be fixed quickly: fall back to Q2-C (live checks on main right after each merge, run by an agent), which needs Justin's OK because it tests after the merge.
The deploy itself is its own small job with its own brief (it serves four stories); this plan only states what it needs from it: the server runs a build that contains this story's reviewed head, proven by `/healthz` or the receipt, with the database kept.

## Overlap with the sibling jobs and other work

No open PRs on the control plane today, and no in-flight story in `leorna-workflow.md` touches these files.

| Job | Likely files | Collides with this story? |
| --- | --- | --- |
| 1k5ntztyukj (+ukh, ukp): small admin-page fixes | `handler.go:842` and the Workspace page for the company sign-in link (F-007); `setup.go` (F-003); `internal/store/postgres/tenants.go` for the rename audit write (F-009) | **Yes, one line:** the Workspace template is a single line (`workspace_view.go:122`) that both jobs edit, so the second to merge gets a text conflict there and re-applies its own small edit on main's line. `workspace_view_test.go` may also be edited by both (this story only adds new test files, to stay out of the way). If F-009 adds a method to `workspaceStore`, this story's tests need the same method on their fake. |
| 1k5ntztyukn: Dev Admin sign-in | `internal/installer/orchestrator/steps.go`, `handler.go:544`, sign-in pages | No file in common. **But it changes how anyone signs in on an installed server:** once it is on the live server, every job's live check needs the sign-in it provides. Put it on the combined candidate last, or have its plan give agents a sign-in. |
| 1k5ntztyx6q: teardown IAM cleanup | `internal/installer/**` | No. |
| All four | `delivery/stories.json` (each appends at the end) | The usual end-of-file conflict; resolved by appending. |

Can run in parallel: yes. Merge order: no hard order; whichever of this story and 1k5ntztyukj's opens its PR second brings main in first and re-applies its edit to `workspace_view.go:122`. Before "make a PR", run merge-tree against each open sibling PR and each local `feat/` branch as `leorna` step 7.2 says.

## Skills (builder and later roles)

`leorna`, `engineering-best-practices`, `test-driven-development`; `security-best-practices` (typed text shown back in HTML, CSRF order); `api-contract-drift-guard` (AC9: the JSON API's answers must not move; no contract change) and `frontend-accessibility-audit`, light use (the sentence is tied to its field with `aria-describedby` and `role="alert"`). **Both of those two end with a "Mandatory Validation and Agent Defect Loop"** (checked 2026-12-09): the pipeline's fixer, reviewer and verifier agents are that loop; the hand-over waits for a clean verifier. Not needed: `backend-data-migrations` (no migration), `multi-tenant-auth-management` (no auth or tenant rule changes; the admin guard and tenant scoping are untouched). Reviewers: `requesting-code-review` + `code-review-practice`. Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first.

## Tests and validation

- Named AC tests, no database: `go test -count=1 -run 'TestAC[1-79]' ./internal/web/`
- With Postgres: `LEORNA_TEST_DATABASE_URL=… go test -count=1 -run 'TestAC8AdminFormWrongInputWithPostgres' ./internal/web/`
- Whole gate: `make check`. On the Windows desktop, a run that dies with SIGTERM, exit 137/143 or "Killed" is checked against the earlyoom log before it is read as a result, and rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`.
- Old code vs new code: the tests for the first seven criteria fail on the base with `application/problem+json` (planner's log above) and pass on the head; the AC9 test passes on both.
- Done bar from the sprint card: CI green on the PR and on main after merge; `python3 scripts/check-story-shippable.py 1k5ntztyukc` and `… 1k5ntztyn15` after merge; the closing comment on each card.

## Risks

- **Typed text shown back in the page** (reflected input): held by `html/template` escaping; the review checks no `template.HTML`/`template.JS` wraps a typed value and that a name like `"><script>` renders as text (add that case to `TestTeamFormWrongInputSentences`).
- **Sentence beside the wrong field** when the console's local check and the store disagree: the fallback sentence on the whole form covers it; AC8 runs the real store.
- **Fakes drifting from the store:** AC8 exists for this.
- **The one-line templates** make diffs hard to read and conflict-prone: keep each edit to the smallest token change; no reformatting of the template lines.
- **Live route untested:** resume + local image has no recorded success; the first redeploy may cost time or need Justin's sign-in. Fallback in "Live checks".
- **A redeploy while another job's live check runs** would break that check: the main session serialises deploys and live checks.

## Other things found (not fixed here)

- Deleting a team that still has projects answers "A team with that name already exists" (`teams.go:76` maps every conflict to that sentence; `internal/store/postgres/teams.go:163-165`). Wrong sentence; this story fixes it on the console page (table row "team still has projects"), the JSON API keeps it. Low; API follow-up.
- Change history's actor filter with a name says "The **team** request is invalid" (`web/audit.go:32` reuses `teamResult`). Fixed on the page here; the `/v1/audit` API keeps that wording. Low.
- Add member in a stale tab with an email: `ResolveTenantUserByEmail` runs before the team is checked (`teams_view.go:183-195`), so a user row can be created for a person although the add then fails with "team deleted". Low; data hygiene.
- Expired sign-in or a missing CSRF cookie on these forms still gives a raw JSON 403 (`CSRF_REJECTED`, `teams_view.go:168-170` and the same lines in the other handlers). Medium for a real admin who leaves a tab open; Q4 leaves it as a follow-up.
- About 50 other files in `internal/web/` answer console form errors with `writeProblem`; some console pages outside the four may show raw JSON on wrong input too. Follow-up: a sweep, then moving them to `formNotice`.
- `own-control-plane-install.md` → "No in-place update" is out of date: the installer has a resume mode that redeploys an existing install.

## Completion and reporting

The builder stops at `ready-for-review` with: the branch and last commit, `git diff --stat origin/main...HEAD`, the gate log with `EXIT=` lines, the nine tests' pass lines, the screenshots list, the live-check script's local run, and `skill_lessons[]`. Nothing is pushed or posted. Live checks are reported by the verifier and the auditor, each from its own run.
