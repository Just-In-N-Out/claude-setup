# Plan: Delete instance also removes the project's IAM applications, keys and policies (1k5ntztyx6q)

Card: [Launcher teardown leaves IAM apps, API keys and policies behind](https://app.clickup.com/t/1k5ntztyx6q) (Christian Ceballos, 2026-12-08; assigned to Justin; Sprint 12 Polish, workflow Install, first-run & Org). Pipeline: Full. Planned 2026-12-09 on control-plane `main` `4a3a8fdb41ea89d21a16944c8766b3694141d70a` (GitHub's `main` re-read at 21:45Z: the same commit; no open PR). Client `main` `004242ce943999f570dd10becd4ae28938a874e8`: not touched. Repo: `leorna-control-plane` only.

## Open questions (the plan is written as if every ⭐ answer was chosen; "go" approves them)

**Q1. How does the audit offer the cleanup?** The card says "one-click"; the audit is a terminal command, so the nearest thing is one word.
- A ⭐ At the end of `launch.bat audit`: type `delete`, Enter
- B A separate command: `launch.bat audit cleanup`
- C A button on a browser page (bigger change)

**Q2. What may the audit cleanup delete?**
- A ⭐ Only apps whose project Scaleway confirms is deleted
- B Also every old-style `leorna-db-…`/`leorna-dir-…` app

Why A: an old-style app can belong to an install that still runs; B could cut its access. With A, an old `leorna-db-<project>-…` app is cleaned only when its project is gone; `leorna-dir-…` is never cleaned by the tool.

**Q3. You click Delete after the Scaleway sign-in ran out** (it lasts under 15 minutes; deleting IAM objects needs it).
- A ⭐ Refuse, delete nothing, say "start the installer again"
- B Delete the server, leave the IAM apps, show a warning
- C Renew the sign-in by itself, then delete (bigger change)

Why A: B is today's bug in another coat. With A, a delete right after a long fresh install in the same window is refused; starting the installer again (sign-in is remembered) and deleting from there works in under a minute.

**Q4. A delete stopped half-way and the window was closed. How is it finished?**
- A ⭐ Same window: click again. Later: audit cleanup
- B Audit also cleans apps of empty, existing projects

Why A: leftover apps in a project that still exists are reused by the next install there (same names), and the audit cleanup removes them once the project is deleted. B needs the audit to be sure a project is empty; a region it does not scan would make a running install look empty. B is listed under "Other things found" as a follow-up.

**Q5. Is the audit cleanup itself run on your real organisation this sprint?**
- A ⭐ No: fakes prove it; live shows only its offer
- B Yes, if it lists orphans: you type `delete`

With A an agent runs the audit read-only (its input closed, so nothing can be typed) and records what it would offer. With B you run it yourself once and type the word.

## Acceptance criteria

The first four (AC1 to AC4) are the card's, in its order and words. The other six (AC5 to AC10) are **proposed** (written by the planner; "go" approves them). Tests are Go tests; each name is unique in its package. Run one with `go test -count=1 -v -run '^<name>$' <package>` (always the full name: `cmd/launcher` already holds an older `TestAC6_…` test of another story).

- AC1 (card): Launcher teardown of a project deletes that project's `leorna-{bootstrap,deploy,update}-<projectId>` applications, their API keys and their policies, after the project's resources are gone. It never touches apps of other projects, or the org-level `leorna-directory-*` and Scaleway `serverless-namespace-*` apps. Test: `TestAC1_DeleteInstanceDeletesTheProjectsThreeAppsKeysAndPoliciesAfterItsResources` (`./internal/launcher/`).
  Verify: integration test on the repo's fakes (the real teardown and the real Scaleway SDK client against the fake IAM server; no cloud). Steps: an organisation with the project's three apps (one key and one policy each), another project's three apps, the directory app and a `serverless-namespace-…` app; run Delete instance with the word `delete`. Expected: the resource teardown ran once and before the first IAM request; exactly the project's 3 apps, 3 keys and 3 policies are gone; every other app, key and policy is byte-for-byte as before. Second half: when the resource teardown fails, no IAM request is sent at all and the message is "teardown failed; some resources may remain". Pictures: terminal capture of the test run, plus the Delete box of the installed page (cropped to the box) with its new sentence. Live: AC10.
- AC2 (card): Teardown is idempotent: rerunning after a partial failure finishes the IAM cleanup. Test: `TestAC2_DeleteInstanceAgainAfterAPartialFailureFinishesTheIAMCleanup` (`./internal/launcher/`).
  Verify: integration test on the fakes. Steps: first click, the fake refuses to delete one policy (403) and one application (500) → the message is "the Leorna resources were deleted, but not all of the project's access keys; click Delete instance again", part of the IAM objects are left, the deploy app is already gone. Second click in the same window → everything of the project is gone, and the resource teardown did **not** run a second time (its key no longer exists). Third click → still success, nothing else touched. Picture: terminal capture. (A delete finished in a later run: Q4.)
- AC3 (card): `launch.bat audit` (or equivalent) offers a one-click cleanup for the orphaned-IAM findings it already reports. Test: `TestAC3_AuditOffersTheCleanupAndDeletesTheOrphanedAppsWhenDeleteIsTyped` (`./cmd/launcher/`).
  Verify: integration test of the audit's last step on the fakes. Steps: an organisation with one running install and the three apps of a deleted project; the audit reports three findings; the answer typed is `delete`. Expected: the output lists exactly those three apps under "Cleanup: 3 orphaned IAM application(s) can be deleted now, each with its API keys and policies:", asks "Type delete and press Enter to delete them.", prints one `deleted <name> (1 key(s), 1 policy(ies))` line each, the audit ends without error, and the running install's apps, the directory app and the `serverless-namespace-…` app are unchanged. Picture: terminal capture of the audit's own output from that test (made-up IDs). Live: the offer is recorded read-only (Live checks, L1); the cleanup itself per Q5.
- AC4 (card): Tests cover: teardown removes exactly the three scoped apps, keys and policies; other projects' apps are untouched. Test: `TestAC4_TeardownRemovesExactlyTheThreeScopedAppsAndLeavesOthersUntouched` (`./internal/installer/scaleway/`).
  Verify: unit test of the one deletion routine on the fake IAM server. Steps: as AC1's organisation plus a hand-made `leorna-genai-test` app with two keys and an app named `leorna-deploy-<project id>-legacy` (Scaleway's name filter also returns longer names). Expected: exactly 9 objects removed (3 apps, 3 policies, 3 keys); the before/after listing of everything else is identical; the routine reports each app as found with 1 key and 1 policy. Picture: terminal capture.
- AC5 (proposed): The audit also reports the `leorna-update-<projectId>` application of a project that no longer exists (today it reports only the deploy and bootstrap ones). Test: `TestAC5_AuditFlagsUpdateAppOfDeletedProject` (`./internal/installer/scaleway/`).
  Verify: unit test of the audit's analysis. Steps: the deploy, bootstrap and update apps of a deleted project, plus the update app of a project that exists. Expected: three "belongs to a project that no longer exists" findings, the third naming the update app; none for the existing project. On today's code the planner's probe gets two (`evidence/1k5ntztyx6q/planner/probe-rootcause-base.log`). Picture: terminal capture.
- AC6 (proposed): The audit cleanup deletes only per-project launcher applications whose project Scaleway confirms is deleted; an application whose project still exists or cannot be checked is listed with the reason and left alone, and the directory application, old `leorna-dir-…` applications and every other application are never offered. Test: `TestAC6_CleanupDeletesOnlyAppsWhoseProjectScalewayConfirmsGone` (`./internal/installer/scaleway/`).
  Verify: unit test on the fakes. Steps: apps of a deleted project (three, plus one old `leorna-db-<project>-<8 hex>`), of a project that exists but is missing from the audit's project list, of a project Scaleway refuses to answer about (403), an old-style app of a running project, `leorna-dir-…`, the directory app. Expected: the offer holds only the four apps of the deleted projects; the two others are under "Not offered for cleanup" with "its project still exists" and "could not confirm its project is deleted"; making the offer changes nothing; running it removes only those four with their keys and policies. Picture: terminal capture.
- AC7 (proposed): The audit cleanup deletes nothing unless the single word `delete` is typed: any other answer, an empty answer or closed input sends no deleting request and the audit still ends with its findings. Test: `TestAC7_AuditCleanupDeletesNothingUnlessDeleteIsTyped` (`./cmd/launcher/`).
  Verify: integration test on the fakes, six answers: closed input, Enter alone, `yes`, `y`, `DELETE`, `delete all`. Expected each time: only reading requests were sent, the listing is identical, the output says "Nothing was deleted.", the audit ends with "audit found 3 issue(s) to clean up". Picture: terminal capture.
- AC8 (proposed): Delete instance refuses before deleting anything when the Scaleway sign-in it needs for the IAM cleanup has run out or runs out within 2 minutes, and says to start the installer again. Test: `TestAC8_DeleteInstanceRefusesBeforeDeletingAnythingWhenTheSignInExpired` (`./internal/launcher/`).
  Verify: integration test on the fakes. Steps: a sign-in that ended a minute ago, and one that ends in 60 seconds; click Delete with `delete`. Expected: the message "your Scaleway sign-in has expired; close this window, start the installer again and delete from there (nothing was deleted)", the resource teardown did not run, no IAM request was sent. A sign-in whose end time is unknown is used as it is (today's rule) and deletes; one with an hour left deletes as in AC1. Picture: terminal capture.
- AC9 (proposed): The audit lists the organisation's `leorna-*` IAM policies and reports one that is attached to no application, so "its policies are gone" can be checked without deleting anything. Test: `TestAC9_AuditListsLeornaPoliciesAndFlagsOneAttachedToNoApplication` (`./internal/installer/scaleway/`).
  Verify: unit test on the fakes. Steps: one app with its policy, one `leorna-bootstrap-…-<8 hex>` policy with no application, one policy with another name. Expected: the report prints "IAM: 2 leorna-* policy(ies)" with both names, the loose one marked "(no application)" and reported as the only finding; the other-named policy is not listed. (Supporting test `TestAuditStillRunsAndSaysSoWhenPoliciesCannotBeRead`: when policies cannot be read, the report says "note: could not list iam policies…" and the rest of the audit still runs.) Picture: terminal capture.
- AC10 (proposed) (live): On the Sprint 12 live server Justin types `delete` and clicks Delete instance in the fixed installer; an agent's read-only audit before and after shows the project's three applications, their keys and their policies gone, the `leorna-directory-…` application and its key still there, and every other application unchanged. Check: `check-iam-after-delete.py` (evidence script, see Live checks L2).
  Verify: live, once, at the end of the sprint after the sibling jobs' live checks. Justin's part: his Scaleway sign-in if the window asks, the word `delete`, the click. An agent's part: build the installer from the reviewed head, start it, run the audit read-only before and after, compare. Expected and steps: "Live checks", L2. Picture: terminal capture of the comparison with every ID masked.

## Playback

Deleting a Leorna install with the installer's "Delete instance" removes the server, registry and databases but leaves three Scaleway IAM applications behind (`leorna-bootstrap-`, `leorna-deploy-`, `leorna-update-<project id>`), each with an API key and a policy. They are working credentials that pile up in the organisation and count against its key limit. You want Delete instance to remove them too, safely (never another project's, never the shared directory app, never Scaleway's own), to be finishable after a half-failed run, and you want `launch.bat audit` to offer to clean up the ones old deletes already left. Agents test only on fakes; the real proof is your own delete of the Sprint 12 server with the fixed installer.

## Root cause (proven on today's `main`, `4a3a8fd`; the bug still reproduces)

1. **Delete instance never calls IAM.** `cmd/launcher/main.go:662-689` (`deleteFn`) only runs `d.Destroy(ctx)` (line 674) and then says "All Leorna resources deleted" (line 679). `Destroy` (`internal/installer/scaleway/detect.go:102-161`) deletes containers, container namespaces, PostgreSQL, MongoDB, ClickHouse and registry namespaces, and nothing else.
2. **It could not, even if it tried.** IAM objects can be changed only with the console sign-in, not with the launcher's deploy key (`internal/launcher/deploy.go`, `DeployPermissionSets`). The sign-in (`extracted.SessionToken`, `mintInput` at `cmd/launcher/main.go:426-431`) lives inside the install routine and never reaches `deleteFn`.
3. **The audit sees two of the three and can only talk.** `internal/installer/scaleway/audit.go:54` lists the per-project prefixes as `leorna-deploy-` and `leorna-bootstrap-`; `leorna-update-` (added the same day, `internal/launcher/reusekey.go:26-31`) is missing, so an orphaned update app is never reported (`audit.go:283-289`). `cmd/launcher/audit.go:19-74` prints the report and ends with "audit found N issue(s) to clean up"; no code deletes anything (`launch.bat:115-121`: "Nothing is created or deleted").

Proof, run by the planner on a clean export of `4a3a8fd` (no repo touched): `evidence/1k5ntztyx6q/planner/zz_probe_rootcause_test.go` → `probe-rootcause-base.log`: `TestProbeDestroyDeletesTheProjectsIAMApplications` fails with "Destroy sent 0 IAM deletes"; `TestProbeAuditReportsUpdateAppOfDeletedProject` fails with "orphan findings = 2, want 3". The touched packages' own suites are all green on the base (`base-suites.log`).

The card's first sentence ("teardown deletes the Scaleway project") is not what the code does: the installer never deletes the project; the operator does that by hand in the console afterwards. The plan follows the card's criteria, which are right either way.

## The fix

One deletion routine, used by both Delete instance and the audit cleanup, so the safety rules exist once.

**`internal/installer/scaleway/iam_cleanup.go` (new)**, on the Scaleway SDK client with the console sign-in (`scw.WithJWT`, the pattern `RunAudit` already uses):
- `projectScopedAppPrefixes` moves here from `audit.go` and gains `leorna-update-`; order = teardown order, deploy last: `leorna-bootstrap-`, `leorna-update-`, `leorna-deploy-`. `ProjectScopedAppPrefixes() []string`, `ProjectAppNames(projectID string) []string`.
- `LauncherProjectApp(name string) (projectID string, ok bool)`: true only for those three prefixes followed by an ID, and for the old `leorna-db-<project uuid>-<8 hex>`. Everything else (`leorna-directory-…`, `leorna-dir-…`, `serverless-namespace-…`, hand-made names) is false.
- `DeleteIAMApplication(ctx, client *scw.Client, organizationID, name string) (IAMDeletion, error)`: refuses a name `LauncherProjectApp` rejects **before any request**; lists applications by name and takes only an exact name match; deletes that application's API keys (only keys whose `ApplicationID` is this application), then its policies (only policies whose `ApplicationID` is this application), then the application. "Not found" on any delete counts as done. `IAMDeletion{Name string; Found bool; Keys, Policies int}`.
- `DeleteProjectIAM(ctx, client, organizationID, projectID string) ([]IAMDeletion, error)`: the three names of one project; tries all three and joins the errors, so one refusal does not hide the others.
- `PlanCleanup(ctx, client, report AuditReport) CleanupPlan` (reads only): candidates are the report's IAM applications that `LauncherProjectApp` accepts and whose project is not in the audit's project list; each such project is asked for directly (`account/v3` `GetProject`); only "not found" puts its apps in `Delete`; "exists" or any other answer puts them in `Skip` with the reason. `(CleanupPlan).Run(ctx, client) []CleanupResult` calls `DeleteIAMApplication` per app.

**`internal/installer/scaleway/fake_iam.go` (new, beside the repo's other fakes in `fakes.go`)**: `FakeIAM`, an in-memory Scaleway IAM and project API as an `http.Handler` (`NewFakeIAM`, `AddApp`, `AddPolicy`, `AddProject`, `AppID`, `PolicyID`, `Fail`, `Heal`, `Snapshot`, `Requests`). It copies the real API's traps: the name filter matches longer names, a missing object answers 404 `not_found`, deleting an application removes its keys but leaves its policies without an owner, and every request must carry the session header. The three test packages share it.

**`internal/launcher/teardown.go` (new)**: `Teardown` (the Delete instance action for the picked project) and `TeardownSlot` (what the page's delete handler runs). `Teardown.Run(ctx, confirmation)`:
1. the word must be `delete`;
2. if the sign-in has run out or runs out within 2 minutes (`SessionNeedsRefresh`, the existing rule) → `ErrSessionExpired`, nothing deleted;
3. resources: the existing `Destroy`, once. If it fails → `ErrResourcesRemain`, **IAM untouched** (the deploy key is still needed for the next try);
4. IAM: `DeleteProjectIAM`. If it fails → `ErrAccessKeysRemain` ("…click Delete instance again"); a later `Run` skips step 3, because the deploy key may already be gone;
5. progress goes to the installer's event stream as step `delete-iam`; the real error goes to `deployment.log` only (as today).
`NewTeardown(broker, destroyer, in MintInput, sessionExpiresAt time.Time, clientOptions ...scw.ClientOption)` builds the IAM client from the sign-in in `in`; tests pass `scw.WithAPIURL(<fake>)`.

**`cmd/launcher/main.go`**: the `activeDestroyer` variable and its mutex become one `launcher.TeardownSlot`; where the destroyer is stored today (lines 455-460, reached on both the fresh-install and the already-installed path) the code stores `launcher.NewTeardown(broker, destroyer, mintInput, extracted.ExpiresAt)` with `BeforeDestroy = domains.Clear` and `LogError = deployLog.Errorf`; `deleteFn` becomes `teardown.Run(ctx, confirmation)` followed by today's saved-state delete. The duplicate, unused `InstallerFlow.Delete` and its `Destroyer` field (`internal/launcher/installer_flow.go:126-138`, used only by `installer_delete_test.go`) are removed with that test: a second delete path without the IAM step would be a trap. Its two cases (wrong word; delete runs) are covered by the new teardown tests.

**`cmd/launcher/audit.go`**: after printing the report, `finishAudit(ctx, in io.Reader, out io.Writer, client, report) error` prints "Not offered for cleanup:" lines, then the offer and the question of AC3, reads one line, and runs the plan only for the exact word `delete`. It returns "audit found N issue(s) to clean up" for whatever is left (so the exit code stays non-zero until the organisation is clean) and nil when nothing is left.

**`internal/installer/scaleway/audit.go`**: the collector also lists `leorna-*` policies (`KindIAMPolicy`, `AuditResource.Unattached`); `Analyze` adds an orphan finding for a policy with no principal; `WriteAuditReport` prints the policies. Policies that cannot be read go under the report's existing "note: could not list …" lines.

**Words on screen**: the installed page's Delete box (`internal/launcher/ui_installer.go:737`) says "…removes the control plane, registry, database and all provisioned data, then the Leorna access keys of this project in Scaleway IAM." `launch.bat` (`:auditcmd` comment and echo, and the help line) no longer says the audit only reads: "The audit only reads unless you type delete at its last question."

**Reference build.** The planner built all of this in a scratch copy to prove the plan: `evidence/1k5ntztyx6q/planner/prototype.patch` (applies cleanly to `4a3a8fd` with `git apply`; 14 files, +1423 −105). On it: the touched packages pass with `-race` (`prototype-suites.log`), the nine agent-run AC tests pass (`prototype-ac-tests.log`), `golangci-lint` reports 0 issues, `GOOS=windows go vet` is clean, and 15 hand-made breaks of the guards are each caught by a test (`prototype-mutants.log`, script beside it; two of them were caught only as build errors, so the builder's own mutation run uses breaks that compile). On the base the AC test files do not build (`undefined: DeleteProjectIAM` and friends, `ac-tests-on-base.log`), which is the base failure `ac-check.sh` accepts; the behaviour itself is shown failing on the base by the two probes above. The builder builds test-first and may take code from the patch, but owns every line it commits.

## Choices made (and why)

- **Order: resources first, IAM second, deploy app last.** The card asks for "after the project's resources are gone"; and the deploy key is what deletes the resources.
- **Keys, then policies, then the application.** Scaleway's SDK says deleting an application deletes its keys; it does not say so for policies. Deleting each kind explicitly does not depend on either.
- **The guard is on the name and on the owner, twice.** A name outside the launcher's per-project shapes is refused before any request; keys and policies are deleted only when their owner is the application being deleted, even if a list call returned more (tested with unfiltered lists).
- **A project counts as deleted only when Scaleway says "not found" for it.** The audit's own project list reads one page (see Other things found), so "missing from the list" is not proof.
- **Loose policies are reported, not cleaned.** A policy with no application cannot be tied to a project; the finding tells the operator to delete it in the console.
- **Same exit rule for the audit.** Still non-zero while findings remain; zero only when the cleanup removed the last one.
- **No change to key creation, the key cache or the server.** A cached key of a deleted application is ignored by the next install (`internal/cloud/scaleway/iam_ensure.go:79`: the cache is used only when the application ID still matches), so a re-install into the same project makes fresh keys.
- **No API, database or client change**: no OpenAPI, no migration, nothing in `leorna-client`.

## Assumptions (each is safe if wrong)

- Scaleway answers "not found" (404) when asked for a deleted project. If it answers something else, the cleanup lists those apps under "Not offered… could not confirm" and deletes nothing: safe, but AC3's cleanup would then offer nothing in real use. The read-only live audit (L1) shows which it is before anything depends on it.
- The console sign-in may delete IAM applications, keys and policies. It creates them today, and the installer's own rollback deletes with it (`internal/cloud/scaleway/iam_ensure.go`, `rollback`).
- A console sign-in lasts under 15 minutes (commit `5ccbfdd`: "captured 07:10, project picked 07:25" → expired). So AC8's refusal is what happens when Delete is clicked long after signing in; the message says what to do.
- Scaleway's documentation site refuses automated reading (403); the facts above come from the pinned SDK's source (`scaleway-sdk-go v1.0.0-beta.37` in the Go module cache) and the repo's own calls.

## Tasks (builder; worktree `~/Leorna/1k5ntztyx6q-teardown-iam-cleanup`, branch `feat/1k5ntztyx6q-teardown-iam-cleanup`; commits `feat(1k5ntztyx6q): …` / `fix(1k5ntztyx6q): …`, one per task, each green)

Tools on this desktop (checked by the planner): `go` 1.27.4 at `~/.local/leorna-toolchain/go1.27.4/bin`, `golangci-lint` and `govulncheck` at `~/.local/leorna-toolchain/bin`, `make`, `gcc`, `gitleaks`, `docker` (running). Use `GOTOOLCHAIN=local`.

0. **Worktree.** Fetch `main` over HTTPS through gh (the `leorna` skill's command); create the worktree and branch from `origin/main` (expected `4a3a8fd`; if it moved, record the SHA and diff the touched files below against it). Do not fast-forward the shared checkout unless it is clean on `main`. Run `go test -count=1 ./internal/launcher/... ./internal/installer/... ./internal/cloud/scaleway/... ./cmd/launcher/...` once and keep the tally (planner's: all `ok`).
1. **The fake and the names.** Files: `internal/installer/scaleway/fake_iam.go`, `iam_cleanup.go` (names only: prefixes, `ProjectAppNames`, `LauncherProjectApp`), `audit.go` (the prefix variable moves out; nothing else), `iam_cleanup_test.go`. Tests first: `TestAC5_AuditFlagsUpdateAppOfDeletedProject` (red by assertion, "orphan findings = 2, want…", before the prefix is added), `TestProjectAppNamesAreTheThreeLauncherApplicationsDeployLast`. Then green.
2. **The deletion routine.** Files: `iam_cleanup.go`, `iam_cleanup_test.go`. Tests first, each seen red by assertion against a stub that deletes nothing: `TestAC4_TeardownRemovesExactlyTheThreeScopedAppsAndLeavesOthersUntouched`, `TestDeleteIAMApplicationRefusesNamesThatAreNotPerProjectLauncherApps` (no request sent for a refused name), `TestDeleteProjectIAMRerunAfterAFailedPolicyDeleteFinishes`, `TestDeleteIAMApplicationTreatsAnAlreadyDeletedKeyOrPolicyAsDone`, `TestDeleteIAMApplicationLeavesOtherBearersKeysAndPoliciesEvenWhenTheListReturnsThem`. Then `DeleteIAMApplication`, `DeleteProjectIAM`.
3. **Delete instance.** Files: `internal/launcher/teardown.go`, `teardown_test.go`; remove `InstallerFlow.Delete`, the `Destroyer` field and `installer_delete_test.go`; `cmd/launcher/main.go` wiring. Tests first: `TestAC1_DeleteInstanceDeletesTheProjectsThreeAppsKeysAndPoliciesAfterItsResources`, `TestAC2_DeleteInstanceAgainAfterAPartialFailureFinishesTheIAMCleanup`, `TestAC8_DeleteInstanceRefusesBeforeDeletingAnythingWhenTheSignInExpired`, `TestTeardownRequiresTheTypedConfirmation`, `TestTeardownSlotIsEmptyUntilAProjectIsPicked`, and the drift guard `TestEveryProjectScopedKeyKindIsCleanedUpByTeardownAndKnownToTheAudit` (every per-project key kind in `reusekey.go` has its prefix in the teardown list, and the directory kind does not: a fourth key kind added later fails this test until teardown knows it). Then the code. Check by reading that `teardown.Set(...)` sits before the "already installed?" branch in `main.go`, so the installed page of an existing install can delete.
4. **The cleanup offer's rules.** Files: `iam_cleanup.go` (`PlanCleanup`, `Run`), `iam_cleanup_test.go`. Test first: `TestAC6_CleanupDeletesOnlyAppsWhoseProjectScalewayConfirmsGone`.
5. **The audit's last step.** Files: `cmd/launcher/audit.go` (`finishAudit`, called at the end of `runAudit` with `os.Stdin`, `os.Stdout`), `cmd/launcher/audit_test.go` (new). Tests first: `TestAC3_AuditOffersTheCleanupAndDeletesTheOrphanedAppsWhenDeleteIsTyped`, `TestAC7_AuditCleanupDeletesNothingUnlessDeleteIsTyped`, `TestAuditCleanupReportsAFailedDeleteAndKeepsTheFinding`, `TestAuditWithoutOrphansOffersNothing`.
6. **Policies in the audit.** Files: `internal/installer/scaleway/audit.go`, `iam_cleanup_test.go`. Tests first: `TestAC9_AuditListsLeornaPoliciesAndFlagsOneAttachedToNoApplication`, `TestAuditStillRunsAndSaysSoWhenPoliciesCannotBeRead`. The existing `audit_test.go` cases must stay green unchanged.
7. **Words on screen.** `internal/launcher/ui_installer.go:737` and one assertion added to `TestRenderDashboardShowsConfigAndDelete` (`ui_installer_test.go`); `launch.bat` (three lines; the file has Windows line endings: keep them, `file launch.bat` must still say CRLF and the diff must show only those lines); the `--audit` line of `cmd/launcher/main.go`'s header comment.
8. **Guards really fail when broken** (`mutation-testing-discipline`; every run under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0`). At least these, each caught by an assertion of the named test, each compiling: exact-name check dropped (AC4 test); policies not deleted (AC4 test); owner check on keys dropped, and on policies dropped (the unfiltered-lists test); IAM before resources (AC1 test); IAM cleaned while resources remain (AC1 test); retry runs the destroyer again (AC2 test); sign-in check dropped (AC8 test); "exists" counted as gone, and "could not check" counted as gone (AC6 test); any answer deletes (AC7 test); `delete` never deletes (AC3 test); update prefix dropped (AC5 test); loose policy not flagged (AC9 test); directory prefix added to the teardown list (drift guard). Receipt: `evidence/1k5ntztyx6q/builder/mutants.log`.
9. **Gates and pictures.** `make check` with the Postgres test database (the builder starts its own disposable `postgres:18.6-alpine3.23` container on a free 127.0.0.1 port, sets `LEORNA_TEST_DATABASE_URL`, and removes it with `docker rm -f -v <its own name>` at the end; this story touches no database code, the gate is repo-wide); `GOOS=windows GOARCH=amd64 go vet ./cmd/launcher/ ./internal/launcher/... ./internal/installer/...`; `VERSION=s12-x6q-<head7> OUT=<scratch>/win bash ./scripts/dist.sh` must produce `leorna-installer-windows-amd64.exe` (it is not started by the builder). One picture per AC in `evidence/1k5ntztyx6q/builder/`: `ac1-…png` to `ac9-…png`, terminal captures of each AC's own test run (`go test -v`, the AC's test only), plus `ac1-delete-box.png`: the Delete box of the installed page rendered locally from `renderInstallerDashboard` and cropped to the box (no address, no URL bar). No banner, label, test-helper name, SHA or note on any image. Stop at `ready-for-review`.
10. **The live comparison script** (not in the product repo): `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/live/check-iam-after-delete.py` with its own small test on two made-up audit outputs. Input: the audit's text output before and after, and the project's name. Output, every ID cut to its first 4 characters: for each of the three app names present → gone; keys of those apps N → 0; policies named after them N → 0 and none "(no application)"; `leorna-directory-…` present → present with the same key count; the list of all other application names identical; exit 0 only if all hold.
11. **Docs & records (last).** `internal/installer/README.md`: a short section "Delete instance and the audit cleanup" (what is deleted and in which order, what is never touched, the sign-in rule, how to finish a half-done delete, what the audit offers and that it deletes only on the word `delete`). `cmd/launcher/README.md` "Usage": the `--audit` line. `delivery/stories.json`: entry `"1k5ntztyx6q"` appended as text at the end with the PR number, by the finisher once the PR exists. PR text (plain style, Test Plan, Assumptions incl. "CI gap: no test drives the real Scaleway IAM API"), team message, and the closing comment draft below. Shared notes: only lessons, per the finisher rules.

## Touched files

- New: `internal/installer/scaleway/iam_cleanup.go`, `internal/installer/scaleway/fake_iam.go`, `internal/installer/scaleway/iam_cleanup_test.go`, `internal/launcher/teardown.go`, `internal/launcher/teardown_test.go`, `cmd/launcher/audit_test.go`.
- Changed: `internal/installer/scaleway/audit.go`, `cmd/launcher/audit.go`, `cmd/launcher/main.go`, `internal/launcher/installer_flow.go`, `internal/launcher/ui_installer.go`, `internal/launcher/ui_installer_test.go`, `launch.bat`.
- Removed: `internal/launcher/installer_delete_test.go`.
- Docs and records: `internal/installer/README.md`, `cmd/launcher/README.md`, `delivery/stories.json`.
- Not touched: `.github/workflows/*`, `packages/contracts`, migrations, `internal/web/**`, `internal/cloud/scaleway/**`, `leorna-client`.

## Live checks on Justin's Sprint 12 live server

**How the fix reaches the server: it does not need to.** Delete instance and the audit are code of the **installer program on your PC**, not of the server. The server you installed today with today's installer can be deleted with a newer installer: it finds the install in the project you pick and shows the "Leorna is installed" page with the Delete box (`cmd/launcher/main.go:462-474`). So this story needs no redeploy, no combined image and no second install, and it does not disturb the three sibling jobs' checks. Its one live action destroys the server, so it comes **last of all four jobs**.

**Which installer you must use for the delete:** the file an agent builds from this story's reviewed head (or from a `main` that holds its merge) with `scripts/dist.sh`, version `s12-x6q-<head7>`, placed at `%LOCALAPPDATA%\Leorna-S12-20261209\bin-x6q\leorna-installer.exe`, SHA-256 written to `evidence/1k5ntztyx6q/live/installer.json`. **Never the `s12-4a3a8fd` file in `bin\`** (today's installer: it would delete the server and leave the three IAM applications, and the live proof would be gone). If the siblings' combined candidate is chosen and it holds this story's head, an installer built from that commit counts too. The agent starts it for you, so you never pick a file.

**L1. Read-only rehearsal (agent-run; after the review loop prints MOVE ON; by the verifier, then again by the auditor in its own folder).** Not an AC: it proves the new build starts on Windows and shows what the real Scaleway answers, before the one-shot delete depends on it.
- Build the Windows installer from the head; copy it to `bin-x6q\`; check its SHA-256.
- Start it with `--audit` from Ubuntu through `powershell.exe` (a copy of the Sprint 12 `start-installer.ps1`: same `LEORNA_CHROME_PROFILE`, so the sign-in is remembered), output to a file, **input from an empty file** so the cleanup question gets no answer (AC7: nothing is deleted). If the window asks for the sign-in, the main session asks Justin to sign in; nothing else is his.
- Raw output: `evidence/1k5ntztyx6q/<role>/live/raw/audit-<time>.txt`, mode 600, never quoted. Recorded in `l1.json` as counts and yes/no only: the audit ran to its end; the live project's three apps are listed with 1 key each; policies are listed; the directory app is listed; how many apps the cleanup would offer and how many it would not (with the reason words, no names); nothing was deleted (the two listings before and after the question are the same run).
- Never: read or list the `chrome-profile` folder or `.dpapi` files; send `POST /install/delete`; answer the cleanup question; open the server.
- If Claude Code's auto mode refuses an agent this run (it uses Justin's remembered cloud sign-in), Justin runs the one command with `!` and the agent reads the output file.

**L2. The delete (AC10; once; end of the sprint, after the main session confirms the siblings' live checks are done or Justin says so).**
1. Agent: audit as in L1 → `before.txt`. Stop if the three apps of the live project are not all listed.
2. Agent: start the fixed installer (no `--audit`); it opens the installer window. Justin: sign in if asked, pick the Sprint 12 project; the "Leorna is installed" page appears; check it names that project; type `delete`; click **Delete instance**; read the message. Do this within about 10 minutes of the sign-in (AC8).
   - "…deleted" → go on. "…not all of the project's access keys; click Delete instance again" → click again (AC2). "teardown failed; some resources may remain" → the IAM apps were left on purpose; delete the leftover it names in the console (MongoDB and ClickHouse survived a delete on 2026-10-06), then click again in the same window. "sign-in has expired" → the agent starts the installer again.
3. Agent: audit again → `after.txt`; run `check-iam-after-delete.py`. Expected: the three apps gone, their keys 3 → 0, their policies 3 → 0 with none left loose, the `leorna-directory-…` app and its key unchanged, every other application name unchanged, no finding naming the project.
4. Agent: `evidence/1k5ntztyx6q/live/ac10.json` (time, installer SHA-256, head, the script's lines, Justin's words) and `ac10-live.png` (terminal capture of the script's masked output). The main session deletes `live/sprint12-server-address.txt` when Justin says the server is gone. The usual console leftovers list (databases gone? project delete if wanted) is his, as in the hunt.
- Until then the pipeline's `ac-check.sh` ends `READY FOR THE USER` naming AC10; the hand-over and the closing comment name it as owed.
- If the server gets deleted with the old installer by mistake: the three apps stay in a project that still exists, so the audit will not offer them. Then either a second small install into the same project (it reuses those apps) deleted with the fixed installer, or Justin deletes the project and runs the audit cleanup himself (Q5-B); the main session asks which.

Privacy in every live record: no server domain, URL, tenant ID or workspace handle, token or email; organisation, project and key IDs cut to 4 characters; raw outputs stay in mode-600 files in the evidence folder and are never attached to ClickUp.

## Overlap with the sibling jobs and other work

| Job | Its files (from its plan or card) | Collision with this story |
|---|---|---|
| `1k5ntztyukc` (+`1k5ntztyn15`) raw JSON errors | `internal/web/**` | None. |
| `1k5ntztyukj` (+`ukh`, `ukp`) small admin fixes | `internal/web/**`, `internal/onboarding`, READMEs of those | None. |
| `1k5ntztyukn` Dev Admin sign-in | `internal/web/handler.go`, maybe `internal/installer/orchestrator/steps.go` | No file in common as planned. If it also edits `cmd/launcher/main.go` (an installer option), the second to merge rebases a few lines there. |
| All four | `delivery/stories.json` (each appends at the end) | The usual end-of-file conflict: take `main`'s file, append the entry. |

Parallel: yes, fully. Merge order: any; this story has no dependency on the others and they have none on it. Live order: this story's delete (L2) is **last**; L1 can run any time and changes nothing. No open PR on the control plane touches these files; `main`'s CI is green on `4a3a8fd`.

## Tests and validation

- Per AC: the named test, alone, verbose, on the head; on the base with the head's test files copied in it fails to build (`undefined:` the new functions), which the verifier records as the base log.
- Whole gate: `make check` (workspace, contracts-check, fmt, vet, `go test -race`, lint, govulncheck, gitleaks, library-check, build), the Windows vet and the `dist.sh` build of task 9.
- A command that dies with SIGTERM, exit 143/137 or "Killed": check earlyoom's log before reading it as a result, and rerun under the 4 GB cap.
- Verifier and auditor: every AC's test on head and base in their own folders, their own pictures, L1 each; AC10 `not_run` ("live: Justin clicks the delete") until L2.

## Done bar (the card's and the sprint's)

Every agent-run AC accepted on one reviewed head with its test and picture; `make check` green; the PR's CI green; after the merge `python3 scripts/check-story-shippable.py 1k5ntztyx6q` passes; AC10 recorded after Justin's delete; the closing comment posted only when Justin says "post". The builder never pushes; the finisher hands over without pushing or posting.

**Closing comment draft (finisher fills the brackets):**
> **What was done.** Delete instance now also deletes the project's three Scaleway IAM applications (bootstrap, update, deploy) with their API keys and policies, after the server, registry and databases are gone. It never touches another project's applications, the shared `leorna-directory-…` application or Scaleway's own. If part of it fails, clicking Delete again finishes it. `launch.bat audit` now also reports the update application and loose policies, and offers to delete the applications of projects that no longer exist: it deletes only when you type `delete`. PR #[n].
> **What was verified.** [9] tests on the repo's fakes, one per criterion (pictures attached); each guard was broken on purpose and a test caught it; `make check` and CI green. Live: on [date] Justin deleted the Sprint 12 server with the fixed installer; the audit before and after shows the three applications, 3 keys and 3 policies gone and the directory application untouched [or: owed, planned for the end of the sprint].

## Skills (builder and later roles)

`leorna` first, then `engineering-best-practices`, `test-driven-development`, `mutation-testing-discipline` (the delete guards of task 8), `security-best-practices` (credential deletion, least privilege, nothing secret in logs or messages), `authorized-write-safety` (the code's effect is a destructive write to a cloud account: guard on every entry point, offline proof only). Reviewers: `requesting-code-review` + `code-review-practice`. Fixers: `receiving-code-review`. Finisher: `git-commit-rules`, `github`. Builders, reviewers and fixers read `leorna/references/repeat-mistakes.md` and `feature-dispatch/references/repeat-mistakes.md` first. None of these skills ends with a "Mandatory Validation and Agent Defect Loop"; the two that do (`api-contract-drift-guard`, `backend-data-migrations`) are not needed: no API contract and no migration changes. `multi-tenant-auth-management` is not needed either: no tenant or sign-in code of the server changes.

## Risks

- **A wrong delete in a real organisation** is the worst case. Held by: name refused before any request, exact-name match, owner check on every key and policy, project confirmed gone by Scaleway itself, the typed word, and a broken-on-purpose test for each.
- **The real Scaleway API may differ from the fake** (list filters, the answer for a deleted project, whether the sign-in may delete policies). L1 shows the reading side early; the deleting side is first seen at L2, where a refusal leaves a clear message and a second click or a console delete finishes it.
- **Delete right after a long fresh install is refused** (sign-in ran out; Q3). One restart of the installer fixes it; the message says so.
- **A half-done delete whose window was closed** leaves apps in a project that still exists (Q4): reused by the next install there, cleaned by the audit once the project is deleted.
- **The old installer is used for the Sprint 12 delete by mistake**: see L2's last point.
- **`launch.bat`'s line endings**: an editor that rewrites them turns a 3-line change into a whole-file diff (task 7 checks it).

## Other things found (not folded in)

- **The project picker and the audit read only the first page of projects** (`internal/cloud/scaleway/projects.go:35-61`): an organisation with more projects than one page shows an incomplete picker, and the audit calls a live project's apps "belongs to a project that no longer exists". Medium. (This story's cleanup is not fooled: it asks Scaleway about each project. The default page size is unverified.)
- **No way to finish a teardown in a later run once the server's container is gone**: the installer then treats the project as "not installed" and offers a fresh install; leftover databases or IAM apps in a project that still exists have no delete entry point, and the audit does not offer them. Medium. Follow-up for Q4-B.
- **The installed page's Delete box does not mention MongoDB or ClickHouse**, which Delete also removes (`internal/launcher/ui_installer.go:737`). Low (wording).
- **The older IAM helper reads one page of 100 and loses error types** (`internal/cloud/scaleway/iam_http.go`, `iam_ensure.go`: `page_size=100` without paging; `delete` errors are plain text). Low today; an organisation near the 100-key limit could miss a key when reusing.
- **The key cache keeps entries of deleted keys** (`internal/installer/keycache`). Harmless: they are ignored when the application ID no longer matches. Low.
- **Shared notes out of date**: `own-control-plane-install.md` still says there is no in-place update (there is since PR #131), and the `MEMORY.md` index line for the workflow note is dated 2026-11-08. Low.
- **The card's problem line says teardown deletes the Scaleway project**; the installer never does. Low (card wording; worth one line in the closing comment).

## Completion and reporting

Builder returns: branch, head SHA, base SHA, the gate tallies, the mutants receipt, the nine pictures, anything in the plan it could not do as written (as a question, not a silent change), `skill_lessons[]`. Reviewers, verifier and auditor return `verdict` and `ac_status[]`. Evidence folder: `~/.hermes/plans/leorna/evidence/1k5ntztyx6q/` (`planner/` holds this plan's proofs).

## Skill lessons (planner)

- `implementation-planning`: to turn a scratch prototype into a patch against a `git archive` base without committing (the commit guard rightly refuses an identity override even in a scratch repo): `git add -A; T=$(git write-tree)`, copy the prototype over the tree, `git add -A; git diff --cached --binary $T > prototype.patch`, then prove it with `git apply` on a second clean export and `diff -rq`. Evidence: this plan's `prototype.patch`.
- `leorna` (or memory): Scaleway's developer documentation site answers 403 to automated reading; the pinned SDK's source in the Go module cache (request structs, doc comments, error types) answers the same questions offline. Evidence: this session.
