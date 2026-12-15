# 1k5ntztzwnx: pin the Scaleway OpenTofu provider so the GitHub check is green again

Card: [Bug: GitHub checks fail on every PR since Scaleway's OpenTofu provider v2.95.0 removed two fields our Scaleway setup reads](https://app.clickup.com/t/1k5ntztzwnx)
Pipeline: **Mini** (Justin, 2026-12-15). Repo: `~/Leorna/leorna-control-plane`. Base: GitHub `main` `9ba99f3015e13b800c300eef5b7541d947b6c8ca` (read 2026-12-15 18:15Z; re-read before branching).
Planner evidence: `~/.hermes/plans/leorna/evidence/1k5ntztzwnx/planner/`.

## Questions for Justin (each has a ⭐ default; a bare "go" takes the ⭐ answers)

1. **How tight is the pin?**
   - ⭐ **Exact: `= 2.94.1`.** Nothing floats. A newer provider arrives only when someone changes one line on purpose and the test passes. This is the version CI used until this morning.
   - `~> 2.94.0`: 2.94.x patch releases still arrive by themselves. Smaller chance of the same surprise, not zero.
2. **Move to the new fields now, or later?**
   - ⭐ **Later, as its own card.** The new field (`public_endpoint`) exists only from v2.95.0, published this morning. Whether it gives the right address after a real database is created can only be proven by a live Scaleway run, which creates a billable database and is yours to start. The pin alone turns the check green today and unblocks PR #196.
   - Now, in this PR: the PR then waits for that live run before it can merge, and #196 waits with it.

## Playback

The GitHub check "Go quality gates" is red on main and on every PR since 09:53 UTC today. Justin asked for a small, separate fix PR from main ("Yes, make the fix PR"); agents never merge it. After he merges it, PR #196 brings main in and turns green too.

## Root cause (proven)

1. The rendered Scaleway setup allows any 2.x provider: `internal/cloud/scaleway/templates/postgres_versions.tf.tmpl:5` and `internal/cloud/scaleway/testdata/golden/versions.tf:5` say `version = "~> 2.0"`.
2. No lock file exists anywhere in the repo (`git ls-tree -r origin/main | grep lock.hcl` is empty), and the files are rendered into a fresh temp folder each time (`iac_tofu_test.go:22`, `engine_tofu.go:20`), so every `tofu init` installs the newest release the constraint allows.
3. The endpoint outputs read two fields that provider v2.95.0 removed: `templates/postgres_main.tf.tmpl:19` (`…endpoint_ip`) and `:23` (`…endpoint_port`); the same in `testdata/golden/main.tf:19,23`. They sit inside `try(...)`, but a field that does not exist in the provider's schema is refused when the file is checked, before `try` can fall back.
4. `TestGoldenHCLPassesTofuValidate` (`internal/cloud/scaleway/iac_tofu_test.go:36-37`) runs `tofu init` then `tofu validate` on those files. CI installs OpenTofu 1.12.6 (`.github/workflows/ci.yml:142-145`), so the test runs there and fails.

Reproduced on base `9ba99f3` with OpenTofu 1.12.6 (`planner/probe-tofu-2.log`): init installs `scaleway/scaleway v2.95.0`, validate exits 1 with "Unsupported attribute … `endpoint_ip`" and "… `endpoint_port`". With the constraint `= 2.94.1` the same files install v2.94.1 and validate exits 0 (`planner/probe-tofu-1.log`). The same through the Go tests, on a clean export of the base and on the base plus this plan's change (`planner/go-with-tofu.log`): base, both AC tests `--- FAIL`; with the change, both `--- PASS`.

What v2.95.0 changed (its docs for `scaleway_rdb_instance`, compared with v2.94.1's): `endpoint_ip` and `endpoint_port` were marked deprecated in 2.94.1 and are gone in 2.95.0; a new `public_endpoint` map (`hostname`, `ip`, `port`) replaces them; `load_balancer` is still exported. `public_endpoint` does not exist in 2.94.1, so no single file works on both sides of 2.95.0 through `try` (`planner/probe-tofu-2.log`, probe `try-old-and-new`).

**The real cause is the floating constraint, not the two fields:** any future provider release can break CI the same way with no change in our repo. The fix removes that.

## Who is affected (real installs)

- **Installed servers are not affected, before or after the fix.** The installer creates the databases through Scaleway's Go SDK, not OpenTofu (`internal/installer/README.md:3-4`), and the runtime image holds only the server binary and gitleaks, no `tofu` (`Containerfile:33-35`; `internal/web/setup.go:126-127`: "the distroless container can't run OpenTofu anyway"). So the pin changes nothing a real install downloads, and no install reads these two outputs.
- **Where this file does run:** CI's validate test; the live test `TestProvisionManagedPostgresLive` behind `SCW_LIVE=1` (`launch.bat live`); a server started from source on a machine that has `tofu`. There the outputs feed `buildDSN` (`internal/cloud/provision/service.go:307-310`). Since this morning those runs fail at plan for the same reason; the pin restores yesterday's behaviour exactly.
- State files written by an older provider stay readable: 2.94.1 is the newest release before the break, and nothing can have been applied with 2.95.0 (plan fails).

## The fix (recommendation: pin now, move fields later)

Pin the provider to the exact release `= 2.94.1` in the template and the golden file, add one test that refuses anything but one exact release, and say why in the package README. `main.tf`, `buildDSN` and every other Go file stay as they are.

Why not move to `public_endpoint` now: it validates on 2.95.0 (`planner/probe-tofu-2.log`, probe `new-map`), but validate only checks the field exists. What it holds while planning and after a real apply, and whether the address still builds the right connection string, needs a live run; and the field is hours old. Moving later is one card: change the two output lines, bump the pin, live run.

Why not the middle road (read only `load_balancer`, which both versions have): at plan time that list is empty (`internal/cloud/scaleway/README.md:56-58`), so it also needs a live run to prove, for no gain over the pin.

## Acceptance criteria (all **proposed**: the card has a "Done when" line but no numbered ACs)

- AC1 (proposed): Given OpenTofu 1.12.6 on PATH and the public registry reachable, when the canonical Scaleway PostgreSQL setup is rendered and `tofu init` then `tofu validate` run on it, validation succeeds. The old code fails here with "Unsupported attribute" for `endpoint_ip` and `endpoint_port`. Test: `TestGoldenHCLPassesTofuValidate` (must print `--- PASS`, never `--- SKIP`).
- AC2 (proposed): The rendered `versions.tf` has exactly one provider version line, and it names one exact release (`= X.Y.Z`), never a range, so a new provider release cannot change what `tofu init` installs. Test: `TestRenderedHCLPinsOneExactScalewayProviderVersion`
- AC3 (proposed) (live): On the fix PR, the GitHub check "Go quality gates" is green. Check: `gh pr checks <n> -R LeornaAI/leorna-control-plane` shows `Go quality gates` as pass. It exists only after the push, so the PR finisher reads it and Justin sees the green block; no verifier or auditor can run it before.

Not an AC, kept green as regression: `TestRenderHCLMatchesGolden` (template and golden change together) and the rest of `./internal/cloud/... ./cmd/distpack/ ./internal/distribution/` (base tally: all `ok` except the new pin test; `planner/go-no-tofu.log`).

## Tasks (builder, test first)

Branch `fix/1k5ntztzwnx-scaleway-provider-pin` from GitHub `main` (bug branches use `fix/`, as PR #193 did), in its own worktree; commits `fix(1k5ntztzwnx): …`. The main checkout is 11 commits behind `origin/main`: fast-forward it first as the `leorna` skill says (clean on `main`, only untracked `.claude/`), and stop and ask if git refuses.

Every role first puts `tofu` 1.12.6 on its own PATH: copy an existing `~/.cache/*/bin/tofu` into the role's own scratch bin (sha256 of the linux_amd64 binary used here: `8f95cbe1523ef7b7913773634a6d6ac94c38f3c8eadba2e18b1e5b01567561ad`), run `tofu version` unpiped, and keep `TMPDIR` short (`~/.cache/<4 chars>/t`). A run where `internal/cloud/scaleway` takes about 1 s skipped the tofu test; on this desktop the real run took 92 to 108 s (the provider download), about 14 s in CI.

1. **RED for the pin rule.** Add the new file `internal/cloud/scaleway/iac_provider_pin_test.go` with exactly the content of `~/.hermes/plans/leorna/evidence/1k5ntztzwnx/planner/prototype/iac_provider_pin_test.go` (gofmt clean; it compiles on base; 10 of 10 deliberate breaks of the pin fail it, `planner/pin-test-mutants.log`). Run `go test -count=1 -v -run '^TestRenderedHCLPinsOneExactScalewayProviderVersion$' ./internal/cloud/scaleway/`. Expected: `--- FAIL` with `scaleway provider version constraint = "~> 2.0", want one exact release`.
2. **RED for validate.** With tofu on PATH run `go test -count=1 -v -run '^TestGoldenHCLPassesTofuValidate$' ./internal/cloud/scaleway/`. Expected: `--- FAIL` with "Unsupported attribute". A failure that says "Failed to resolve provider packages" or "Client.Timeout" is the network, not the bug: rerun.
3. **GREEN.** Change line 5 of `internal/cloud/scaleway/templates/postgres_versions.tf.tmpl` and line 5 of `internal/cloud/scaleway/testdata/golden/versions.tf` from `version = "~> 2.0"` to `version = "= 2.94.1"` (or the answer to question 1). Rerun both commands: `--- PASS` each, plus `TestRenderHCLMatchesGolden`. Commit the test and the two files together.
4. **Docs & records.** In `internal/cloud/scaleway/README.md`: line 49 becomes "against the live Scaleway API (the constraint was `~> 2.0` at the time; the provider is now pinned, see Provider version):", and a new section "Provider version" at the end says: the exact pin and why (no lock file travels with the rendered files; v2.95.0 removed `endpoint_ip`/`endpoint_port`), that `TestRenderedHCLPinsOneExactScalewayProviderVersion` refuses a range, and how to move to another release (change template and golden together, run `TestGoldenHCLPassesTofuValidate` with tofu on PATH, live `SCW_LIVE=1` run when the release changes fields `main.tf` reads; from v2.95.0 the outputs must read `public_endpoint`, not done yet). Own commit. `delivery/stories.json` gets this card's entry only after the PR exists (the finisher's record commit, appended as text).
5. **Gates.** `make check` on the head with tofu on PATH and the test database (`references/gates.md`), then show from a `-v` run that `TestGoldenHCLPassesTofuValidate` printed `--- PASS`. Evidence: one terminal capture per AC (AC1: the `-v` pass on head and the fail on base; AC2: the same pair for the pin test), no banners on the images. No `.github/` change; no Go code change outside the new test file.

Touched files: 2 one-line edits, 1 new test file, 1 README. Nothing else.

## Mini pipeline steps

1. Justin says **go** (approves the plan, the proposed ACs and the ⭐ answers).
2. Builder (Opus 5.5 xhigh): tasks 1-5, stops at `ready-for-review`. More than this, or any design choice, means `stop_reason: escalate to full`.
3. Reviewer round 1 (fresh Fable 5.2 high): one full review plus the verifier's AC work (each AC on head and on base `9ba99f3`), writes `review-1/review.json` and `verifier/ac.json`.
4. `review-check.sh`; on `MOVE ON` the blind AC auditor (Opus 5.5 xhigh), then `ac-check.sh --reviews`. `READY FOR THE USER` is the expected end: AC3 is live.
5. Finisher (Opus 5.5 high): stop-and-show, PR text, then, since Justin already said "make the fix PR", the `leorna` step 7 (gates on the exact head, push, `gh pr create`, record commit in `delivery/stories.json`), reads AC3 with `gh pr checks`, and never merges.
6. After Justin merges: PR #196's branch brings main in (a merge, with the bring-in checks). It touches none of these files; `delivery/stories.json` conflicts by design (both append), resolved by the append rule.

## Risks and assumptions

- The validate test (AC1) needs the network. The registry timed out once during planning (`planner/probe-tofu-1.log`, first probe); a rerun passed.
- The validate test fails on the old code for as long as the newest 2.x release lacks the two fields, which is the bug itself.
- The pin changes the rendered `versions.tf`, so the content hash of new IaC revisions and the portal package's `iac/` checksum change. Both are computed, nothing pins them (`cmd/distpack`, `internal/distribution` tests pass on the prototype).
- With an exact pin the provider no longer updates by itself; moving up is a deliberate change (follow-up below).
- Assumption: branch prefix `fix/` (PR #193's precedent) rather than the skill's general `feat/`.

## Follow-ups (not in this PR)

- Move the endpoint outputs to `public_endpoint` and the pin to a 2.95+ release, with a live `SCW_LIVE=1` run. Planner probe: `public_endpoint.ip` / `.port` validate on 2.95.0.
- `TestGoldenHCLPassesTofuValidate` skips silently when `tofu` is missing; making CI require it would need a workflow change (CI changes are off by default).
