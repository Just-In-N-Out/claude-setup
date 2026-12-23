# Paired client/server live-acceptance setup

Use this recipe when moving a reviewed Leorna candidate into a user-operated test-server setup. It establishes source/artifact identity and a local installer launch. It does **not** establish cloud installation, browser visibility, authentication, deployed image identity or completed live acceptance.

## Contents

- [Bind the candidate](#1-bind-the-intended-candidate)
- [Discover process and profile ownership](#2-discover-current-process-ownership)
- [Open the installer](#3-open-a-pinned-local-installer)
- [Guide the operator and launch the client](#4-operator-handoff-and-client-launch)
- [Review the write set and permission](#review-the-proposed-write-set-before-application)
- [Verify a scoped run](#verify-a-scoped-run-without-repeating-sync)
- [Preserve evidence](#preserve-evidence-and-the-current-handoff)

## 1. Bind the intended candidate

Resolve these values from the current approved handoff and actual artifact receipts, never from an older session or another story:

- `SERVER_WT`, `CLIENT_WT`: absolute feature worktrees.
- `SERVER_HEAD`, `CLIENT_HEAD`, `BRANCH`: exact approved identities.
- `LAUNCHER_BIN`, `CLIENT_BIN`: absolute built-artifact paths.
- Artifact sizes/SHA-256s and the validated Go toolchain binding.
- The real operator HOME, kept separate from isolated test homes.

For each worktree:

```sh
git -C "$SERVER_WT" branch --show-current
git -C "$SERVER_WT" rev-parse HEAD
git -C "$SERVER_WT" status --porcelain --untracked-files=all

git -C "$CLIENT_WT" branch --show-current
git -C "$CLIENT_WT" rev-parse HEAD
git -C "$CLIENT_WT" status --porcelain --untracked-files=all
```

Require the approved branch/head and no unexplained changes. Recompute each selected artifact's size/hash against its producer receipt, then inspect without executing it:

```sh
go version -m "$LAUNCHER_BIN"
go version -m "$CLIENT_BIN"
```

Require the intended module, clean VCS revision and OS/architecture when those metadata are embedded. Do not equate macOS launcher architecture with server deployment architecture. An unstamped `go run` binary is not a proven revision mismatch: retain its observed module/cwd binding and prefer the already-stamped artifact for a fresh launch. Docker readiness is a separate local prerequisite for local-image deployment.

## 2. Discover current process ownership

A local test server on a fixed port: check first that the port is free (`ss -ltnH "sport = :PORT"` prints nothing) and stop if it is not. A readiness loop with curl also talks to another agent's program there, and the scripts then send it their requests and passes (1k5ntzu0xe6).

Read full-width process data into a parser, not into chat:

```sh
ps -ww -axo pid=,ppid=,args=
lsof -a -p "$PID" -d cwd,txt -Fn
```

Filter before printing: command lines can contain private URLs or credentials. Print only PIDs, executable/cwd, parent relation and allowlisted mode flags. Match the installer by its approved executable or go-run module **and** server worktree. Match its browser by the exact dedicated `Library/Caches/Leorna/chrome-profile` path; do not read browser storage.

Refresh discovery immediately before stopping anything. With explicit restart authorization, gracefully stop only this owned installer/browser tree, verify those targets exited, and leave unrelated Chrome sessions and cloud resources alone. If no old targets remain, do not invent a cleanup step. Recheck before launching a replacement to prevent duplicate installers or profile locks.

Re-establish client profile ownership after an operator workaround or relaunch, even when the same artifact path is running. Start with `ps -ww -axo pid=,comm=` to find the exact verified executable without collecting arguments, then check executable/cwd with `lsof -a -p "$PID" -d cwd,txt -Fn`. When app-state isolation matters, inspect open-file **path metadata only** with `lsof -a -p "$PID" -F fn`: parse each `f` descriptor followed by its `n` pathname inside the tool process and retain only the expected app-database/WAL/SHM paths. Do not log the unfiltered stream or read database rows, credentials or unrelated files. Compare observed database paths with the launch receipt's owned root. A real-profile database is evidence that app-state isolation changed, not proof that every tool override disappeared; reconcile each writer separately before applying changes. Preserve the operator's state rather than restoring an old profile merely to regain an isolation claim.

## 3. Open a pinned local installer

Construct the command from verified absolute paths using `shlex.quote`, then JSON-escape it for AppleScript rather than manually nesting shell quotes. Use the operator's real HOME and the project's validated task-only PATH/toolchain; never inherit a test worker's HOME or offline proxy settings.

Command shape:

```sh
cd "$SERVER_WT" &&
test "$(git rev-parse HEAD)" = "$SERVER_HEAD" &&
test -z "$(git status --porcelain --untracked-files=all)" &&
env HOME="$OPERATOR_HOME" \
    PATH="$VALIDATED_PATH" \
    GOTOOLCHAIN="$VALIDATED_GO_TOOLCHAIN" \
    LEORNA_IMAGE_SOURCE=local \
    DOCKER_DEFAULT_PLATFORM=linux/amd64 \
    "$LAUNCHER_BIN"
```

Use the deployment architecture authorized by the test; do not substitute the Mac's host architecture. The working directory is essential because local-image installation consumes that source tree. It pushes and deploys a mutable tag (`<registry>/control-plane:demo`, `internal/installer/image/image.go`), so Scaleway reports that tag as the container image: a live check that binds the deployed image to a `name@sha256:` digest must resolve the tag through the registry, or it can never pass (86bccndx6 review-4). Read-only Scaleway registry calls do this without a Docker login: `ListNamespaces` → `ListImages` → `ListTags`, where each tag carries its content `Digest`; the provider key needs registry read (86bccndx6 fix-3, `domainLiveImageResolves`). With no test domain, a local rehearsal (supporting only; the live AC stays owed) runs the real server with the post-activation env behind a Go SNI reverse proxy (`r.Out.Host = r.In.Host`) and a throwaway CA trusted only in the client's pool, mapping both hostnames inside the client process with `http.Transport.DialContext` so SNI, certificate checks and Host stay real; the client probe's `-fixture` mode rewrites `URL.Host` to 127.0.0.1, so don't use it for this, and wait over 5 s (`autoDiscoveryRetry`) after the first `/dev/login` before asserting discovery (86bccndx6 rehearsal).

AppleScript shape, with `COMMAND_AS_APPLESCRIPT_STRING` safely encoded by the caller:

```applescript
tell application "Terminal"
    set launchTab to do script COMMAND_AS_APPLESCRIPT_STRING
    set custom title of launchTab to "Leorna feature - SERVER installer"
    activate
    return launchTab
end tell
```

Retain the returned tab/window handle. Read `custom title` and `busy` from **that exact target**, then use fresh process discovery to verify one intended artifact process. Never use whichever Terminal window happens to be frontmost. If the call times out, reconcile its actual effect before retrying; do not start another copy merely because no handle returned. For desktop previews started through execution tools, retain a managed foreground supervisor/session through the walkthrough and verify the rendered window; save its session ID with the process/window handles. Brief child liveness alone does not establish persistent startup.

Keep these claims separate:

1. Exact Terminal readback and launcher process verified.
2. Operator confirms the Scaleway sign-in/project screen is visible.
3. Operator selects his own empty project and completes installation.
4. Deployed feature image and live server/client behavior verified.

Only advance from proof of that stage. A successful local launch is not evidence for stages below it.

## 4. Operator handoff and client launch

### Follow the observed state

Read the latest screenshot, give one current next action, and ask a question only when necessary information or permission is missing. Do not append a routine readiness question to every click. Use persisted table rows to establish completed membership, assignments and existing projects; do not ask for another create/assign click merely because a blank creation form is also present. Conversely, a selected team in that form is not evidence about an existing project's team association.

If a window is not visible, reconcile/restart only within the user's local permission; do not silently select a cloud project or provision resources. Keep private targets and sign-in details on-device. Give an image description when that is what the user asked for, without turning it into permission for a new app/server action.

### Resolve the client's independent storage boundaries

After server readiness and before launching the paired client for sign-in, recheck `CLIENT_BIN` and build a source-backed path/authority matrix:

| Boundary | Establish before use |
|---|---|
| App database, settings and temporary state | Trace the actual runtime directory resolution and supported overrides. State which paths remain task-owned and whether existing user state would be reused. |
| Claude, Codex, Cursor and project output | Trace each destination separately, including native user-directory lookup versus environment lookup. Check every displayed target before Sync; config-home bindings alone do not establish every writer's destination. |
| Native credential integration | Inspect the selected production vault backend and how it obtains its user/session/store context. Separate normal authentication storage from permission to inspect or alter the credential store. |
| Coordinator environment | Keep the operator's real HOME/profile binding separate from test process bindings; apply task overrides to the child invocation rather than leaving shared exports changed. |

Record actual supported bindings such as HOME/tool/config overrides only after tracing them in the current candidate. Do not invent a flag, assume an arbitrary HOME preserves native sign-in, or assume switching HOME back preserves tool isolation. Source/environment analysis is not runtime authentication proof. If supported bindings cannot satisfy both credential integration and the approved data/output boundaries, stop with a precise decision before launching a different configuration.

On Darwin, check `os.UserConfigDir` rather than assuming XDG overrides move app state: it normally uses `HOME/Library/Application Support`. Trace the real credential backend through subprocess creation too; a native backend that invokes an absolute `/usr/bin/security` with inherited environment can resolve default-keychain preferences under the test HOME, and a PATH shim will not change that executable. Tool config overrides do not necessarily cover user-level `.cursor` or `.agents` writers. Returning to the real HOME can therefore expose the real app DB/startup AutoSync, user tool roots and an existing credential entry even while Claude/Codex config overrides remain set. Reverify these details in the current candidate instead of treating them as permanent API contracts.

Classify a fully traced source mechanism plus a captured launch environment as source-supported, not runtime-confirmed. State inferred filesystem absence, unmatched OS source builds and untested alternatives explicitly. If a disposable native credential store is proposed, keep it UNAPPLIED until the operator approves that exact test-profile scope. Before any default/search-list setter, require a guarded canonical target, an expected initial scope and fail-closed handling of every command; an interactive throwaway password stays local and never goes into chat, agent typing, argv or a recorded script. A source-only proposal is not a validated correction or general permission to alter the user's normal Keychain.

Launch the verified binary with the approved bindings, not a similarly named installed app. Have the operator sign in. Distinguish these checkpoints: company discovery, saved company settings, browser/device approval, successful native credential storage, and authenticated client UI. An approval page or a running process does not establish the later checkpoints. Do not proceed to Sync while any required checkpoint is blocked.

For native project-folder selection, resolve the approved workspace from the current launch receipt and verify its canonical, existing, non-symlink path before giving instructions. Do not accept the picker's highlighted folder merely because its name sounds like a test: the dialog can start in an older real-user directory, which does not establish the app's HOME or output isolation. Give the exact approved path with **Cmd+Shift+G → paste → Return → Open**, then distinguish completed selection from proof of the full selected path. Prefer an existing supported absolute-path readback. If the UI exposes only a basename and no supported readback exists, ask once whether the operator pasted that exact canonical path; record the path and answer as **operator-attested selection**, not direct runtime readback. Do not keep requesting the same basename-only screenshot or repeat an answered confirmation unless the selection changes. An open picker or a highlighted row is not a completed selection, and selecting a folder is not permission to write elsewhere. Raw picker screenshots can expose unrelated personal filenames; crop/redact them before sharing.

### Review the proposed write set before application

1. Keep automatic startup updates off for a permission-scoped manual test unless the approved scenario explicitly requires them. Confirm the remote-project selection and local-project state from the current screen, not an earlier image.
2. Distinguish **Review Sync**, the confirmation checkbox and **Apply Sync**. An open review with an unchecked confirmation and disabled Apply button is review-state evidence, not an executed Sync. Before promising that preview is write-free, establish which supported operation writes app cache/settings versus actual tool files.
3. Check what the review actually exposes. Version and tool names do not prove absolute destinations, individual content items or deployed source identity. If paths are absent, reuse the existing path matrix and commission only the missing read-only binding/source check; do not rerun clean feature reviews or keep requesting screenshots of a summary that lacks those fields.
4. Confirm whether detected-tool checkboxes are editable or informational before telling the operator to exclude a tool. A checked or grey-looking control alone does not establish a supported tool-selection mechanism. When a subset is supported, uncheck out-of-scope tools and test only the permitted target; do not assume the project choice confines other tools' user-level writers. Treat the previous review and consent as stale after changing targets, reopen Review Sync as needed, and verify the displayed target list before confirmation. Keep excluded tools' acceptance criteria pending.
5. Classify every destination as **observed**, **source-inferred** or **unknown**, then compare the complete proposed writes with the actual permission. Use current process/path metadata and supported readbacks first. If nonsecret launch bindings are needed and authorized, extract only an explicit allowlist inside the tool before returning output; never print or persist a complete process environment, raw arguments or private values. Do not inspect credential stores or private tool configuration to compensate for missing path visibility.
6. Resolve app-state and tool-output scope separately. A project-only Sync can still record history and remember targets in the normal app database. Check whether existing approval covers those records; if not, ask for that narrow permission rather than blanket access to real tool homes. Group an independent exact-path confirmation and app-record permission into one `clarify` form when both are needed. Permission for normal desktop-app records does not authorize a normal native CLI profile's history/configuration, credential administration or broad tool-home writes.
7. Record the accepted tool subset, exact project path and its evidence class, permitted app records, automatic-update setting and unchanged exclusions before Apply. While scope is unresolved, hold application and return one concrete inspection or decision. Once resolved, give the operator the confirmation-checkbox → **Apply Sync once** procedure and request its result; do not repeatedly ask for already-settled readiness. A prepared bundle or confirmation screen never expands a one-file grant into a whole real-tool-home bundle.

### Diagnose a native credential blocker without changing user security state

When a native credential-store dialog blocks sign-in, identify the visible failure without echoing auth identifiers or approval codes. Ask the operator to cancel rather than use a reset/reinitialize action. If the same blocker returns, pause retries and start a bounded read-only diagnosis of the captured launch environment and actual vault implementation; do not repeat a Cancel/retry loop or restart the entire clean feature pipeline.

Keep an isolated-HOME explanation a hypothesis until supported by evidence. Do not reset/create/replace a user's default Keychain, read/export stored secrets, copy or symlink credential stores into scratch, remove auth checks, or substitute a mock/plaintext vault to manufacture live acceptance. A normal-HOME relaunch is an unapplied proposal until its app-state, credential and every tool-output consequence is established and authorized. No working correction is prescribed here: a failed or unresolved launch is not a validated recipe.

### Verify a scoped run without repeating Sync

After an authorized manual Apply, advance through these checkpoints without treating one as proof of the next:

1. **Sync result:** capture the actual per-tool status and exact item warnings. A successful tool run can skip individual content kinds. Identify the warned kind before attributing a failure to the feature under test; an agent-skip warning is not evidence that a prompt failed. Do not invent why an item was skipped.
2. **Recorded-file integrity:** use **Check files** for the completed run and capture its result, within the authorized app-record scope. A clean result proves agreement with recorded hashes, not that every required content item was included. Do not repeat Apply merely to obtain this check.
3. **Expected artifact:** check the specific approved output path using metadata first: regular file, not a symlink, canonical target inside the authorized workspace. Label file existence separately from body/frontmatter correctness. Read only the authorized artifact when semantic validation is necessary; do not inspect unrelated tool profiles or credentials.
4. **Native behavior:** retain a separate checkpoint for the actual tool's command menu or invocation, whichever the acceptance criterion requires. File existence, clean hashes, headless fixtures and an unapplied launch recipe are not interactive proof. Keep CLI profile/auth/write permission separate from desktop-app record permission; an unfinished launch preflight remains pending, not a validated workaround.

Where the native-tool step is already part of the approved scenario, include its executable, supported launch bindings and auth/write questions in the existing acceptance preparation when feasible. Reuse still-valid preparation instead of serially spawning a fresh checker after each successful screenshot; investigate only a newly unresolved boundary. Do not save unexecuted CLI or credential-store repair proposals as proven recipes.

### Native command-menu verification

Separate native CLI metadata, generated-prompt structure and interactive menu visibility. Bare/simple/safe modes can disable custom-command discovery or OAuth and therefore cannot stand in for an ordinary authenticated menu. Establish task-owned bindings before even help/version; do not assume a separate config directory shares the normal profile's login or macOS credential entry. A fresh isolated profile may require its own setup; normal-profile startup may write global state/cache/session backups. Ask for any missing normal-profile write/native-login scope explicitly, separately from permission for Leorna's app database. Never copy credentials or blindly fake HOME to manufacture native sign-in.

Check current official documentation and actual safely isolated help instead of adopting a stock skill's historical version, model pin or another person's configuration paths. Where supported, suppress prompt/transcript history explicitly; interactive history suppression is not write-free startup, and print-only no-session flags do not solve an interactive menu test. Type only a completion prefix without Enter; stop at unapproved login/security/trust prompts. For long Terminal commands use a short file-backed launch invocation, then verify the exact target's real process and UI. Carry any denied-input pause into every successor; do not reroute a blocked cleanup action.

**Agent-driven run of a Claude Code slash command (WSL, 2.1.312; 86bcm901b AC5, 2026-10-28):** drive an interactive `claude` in a dedicated tmux server (`tmux -L <name>`) started with `CLAUDECODE`, every `CLAUDE_CODE_*` variable, `CLAUDE_PID` and `CLAUDE_EFFORT` unset, or the nested session inherits the parent's identity and messaging socket. The folder-trust prompt defaults to "No, exit" (send Down, then Enter). The TUI uses the alternate screen, so `capture-pane -S -` keeps no history: `tmux resize-window -y 400` and capture the visible pane. Wait for a state, never count presses or trust the first drawing: it can draw its window and still ignore keys for ~20 s (type one key until it shows in the box), it drops PageUps sent fast, two Ctrl+C at least 1.2 s apart don't close it, and at load 15–23 its first window took over 90 s, so such a run takes its turn alone (1k5ntzu0v9x fixer 3). The `/` menu shows 5 rows: type the name to filter. To prove which command and skill ran, read only the user/assistant blocks of the session JSONL (`<command-name>` with the expanded body; "Base directory for this skill"), never its attachments, which hold the account email and org ID. A built-in can share the name: `/code-review` has the alias `review`; a project `/review` is listed first and is what ran.

### Preserve evidence and the current handoff

Capture actual admin, Sync, warning, file and menu evidence during their checks; log screenshots and fixture completion do not satisfy manual UI proof. Label user-provided screenshots as operator-observed state, preserve the original locally, and crop/redact copies without concealing the demonstrated result. Inspect sanitized copies for server addresses, tenant/account identifiers, auth-item labels, device approval codes, tokens and email before sharing.

Save source/artifact pins, exact new process/window handles, mode/architecture, supported bindings and the proven stage outcome in the feature evidence and handoff. For native PowerShell JSON receipts, capture the child exit immediately and validate the expected JSON shape before saving a success receipt; preserve error output separately. Returning to the prompt or creating a `.json` file does not prove the script ran. Replace superseded current instructions without rewriting sealed historical reports. Keep installation, live acceptance, publication and teardown permissions distinct.

## The seven setup steps

1. **Verify both candidates first:** approved worktrees, branches, exact reviewed heads and full tracked/untracked status; then executable size/hash, `go version -m`, clean VCS revision and OS/architecture. A correct checkout does not identify an installed or running app.
2. **Install the feature being tested:** use its verified launcher from its verified server worktree with explicit local-image mode and deployment architecture. Prefer an existing hash/VCS-verified artifact. If a `go run` binary lacks VCS metadata, retain its module/cwd binding without inventing revision or deployment proof.
3. **Reconcile before reuse/restart:** use fresh full-width process discovery and executable/cwd/dedicated-browser ownership, not remembered PIDs. Reuse a correct instance unless restart is requested. Stop only still-present owned processes; leave normal Chrome, browser storage and cloud resources alone. If old processes are gone, launch once.
4. **Verify the local launch:** retain/read back the dedicated Terminal's exact returned handle and confirm one intended process. After timeout, reconcile actual effects before retrying. Supersede old handles. A busy Terminal/process proves neither visible browser UI nor successful installation.
5. **Guide one observed manual step, with minimal typing:** read the latest screenshot first. For “what do I click?”, lead with the exact visible button label and one necessary stop condition; for an image-description request, briefly describe what is actually visible. Ask a question only when the next step genuinely requires an answer. Distinguish an available dropdown option from a selected one, a project basename from its absolute path, and a preview from an applied operation. Do not repeat readiness already granted or recreate an object already shown. Confirm membership/assignment/project state from saved rows, not blank-form defaults. When a later screenshot establishes success, retire the old checkpoint's instructions without inventing how it was fixed or clearing unrelated isolation/persistence holds. Reuse accepted preflight evidence instead of dispatching a new checker for every screenshot, ordinary button instruction or simple metadata check on a known approved output path; delegate unresolved code/security questions and substantive validation. Justin handles sign-in and cloud installation; local restart permission does not authorize provisioning/deletion.
6. **Preflight storage and recheck it after a relaunch:** separately map app database/settings, every tool/project destination and native credential integration using supported bindings and source. An isolated `HOME` does not prove native sign-in or complete write isolation. Launch the verified feature binary—not the installed/main app—and re-establish current process/profile identity after an operator fix or restart; the same executable can now use a real app database. Before Apply Sync, verify actual destination paths and compare the entire write set with the approved scope. A basename, version/tool summary or checked confirmation control is not destination proof; if the UI omits paths, use a bounded read-only preflight instead of requesting more screenshots of the same summary. Permission for one temporary file does not authorize a whole real-tool-home bundle. Prefer a supported subset of tools when only that subset fits the grant, then refresh the review for those targets. Separate permission for app history/remembered Sync targets from tool-home and native-CLI profile writes; resolve only missing scope and record it before Apply. Keep company discovery, sign-in and deployed-source identity separate from Sync status, per-item warnings, recorded-file integrity, expected-artifact presence and native-menu proof; unexecuted criteria remain NOT VERIFIED.
7. **Escalate a repeated sign-in blocker, not the retry loop:** after a safe Cancel instruction, pause sign-in/Sync and commission a narrow read-only launch/credential-boundary diagnosis rather than repeating the same instruction or rerunning clean feature reviews. Keep suspected environment causes labelled hypotheses until demonstrated. Ordinary setup permission does not authorize Keychain resets, credential-store reads/exports/copies/symlinks, an unconditional real-HOME relaunch or a mock/plaintext credential fallback; return a specific decision if the supported correction cannot preserve the approved boundaries.

- **Driving the installer from WSL** (videos-s12 v1, 2026-12-15): `powershell.exe -File start-installer-*.ps1` doesn't return after the script ends, because the started installer keeps the pipe open: run it in the background or bound it with `timeout` and read `started-*.json`. When counting processes with `Get-CimInstance Win32_Process | Where CommandLine -like '*X*'`, exclude the query itself (`-and $_.ProcessId -ne $PID`), or a finished script looks like it is still running. **Agent live checks of client ACs** (1k5ntzu0b0k live checker, 2026-12-18): the client's login e2e harness runs against a live server with a scratch-only adaptation (host from `LEORNA_LIVE_HOST`, the loopback rewrite in `e2eNetwork.RoundTrip` skipped, a `startLiveE2E` with no binary that ends with `POST /admin/logout`; kept in `~/.hermes/plans/leorna/evidence/1k5ntzu0b0k/live/bin/`), so the plan's AC tests run unchanged live, offline, lost-answer and multi-process ones included, since those tricks are client-side. **A second install beside a running server** (1k5ntzu0b0k live setup, 2026-12-18): use the Windows installer exe from its own `%LOCALAPPDATA%\Leorna-<job>` folder with its own `LEORNA_INSTALL_STATE`, `LEORNA_CHROME_PROFILE` and `LEORNA_DEPLOY_LOG`, but leave `LEORNA_IAM_KEY_CACHE` unset: the shared cache makes it reuse the org-wide `leorna-directory` key, while a fresh cache makes `EnsureAppKey` delete and recreate that app's keys and breaks the other install (`iam_ensure.go:79-97`). Servers that later stories upgrade need the Windows installer, since resume (`LEORNA_RESUME=1`, same project picked again) reads the DPAPI saved state. To prove a resume upgrade reached the server (`/healthz` says commit `unknown` for local images and there is no schema-version endpoint): a no-session GET of the story's new admin route goes from `303 -> /admin` (catch-all) before to `302 -> /login` after, and a signed-in 200 of a page that reads the new migration's tables proves the migration ran; reusable before/after probes `~/.cache/b0p-live/snap.mjs` and `verify.mjs` (1k5ntzu0b0p upgrade, 2026-12-19).

## Driving the real Windows app from WSL (ctxsw-batch1 Windows live check, 2026-12-21)

- **Clicks and pictures:** WebView2's debugging port can't be used (go-webview2 blanks the browser arguments). Click with UI Automation, picture one window with `PrintWindow`. The folder dialog refuses UI Automation's Value and Invoke: set control 1152 with `WM_SETTEXT`, send `BM_CLICK` to button 1. The title-bar Close ignores Invoke: post `WM_SYSCOMMAND` `SC_CLOSE` (real-window run 2026-12-21).
- **Opening a terminal or the app:** make a `.lnk` and run `explorer.exe <file>.lnk`. A terminal started with `Start-Process` from WSL's `powershell.exe` gets a PATH without System32, and `leorna switch` then says WSL is not running. To answer a terminal the app opened without taking focus, attach to the console of its own `wsl.exe` pid (`AttachConsole` + `WriteConsoleInput`); never name a script `con.ps1` (CON is reserved). An open `<select>` list is a window of its own (`Chrome_WidgetWin_1`): capture it separately (1k5ntzu0v99 live run). Read the screen before **every** Enter: a helper that typed `/exit` + Enter blind into his real Windows Codex accepted its update question (0.164.0 → 0.179.0, 2026-12-21). Start his real Codex with `-c check_for_update_on_startup=false` where you start it yourself, and note his tools' versions before and after.
- **Share and Import live:** the demo admin can make a throwaway project on `/admin/projects` in an existing team, share, revoke and delete the project (1k5ntzu0v99 live run; earlier notes said the demo person has no project). Every share leaves a copy on the server under a random id, and taking the share back only marks it revoked: share made-up chats, or note the id for the clean-up (live run 2026-12-21: two copies of his real chat stayed). Clean up shares as well as uploads: deleting an upload leaves the share, taking back a share leaves its text until the project is deleted, and a Share clicked in the app leaves a hidden upload whose id is shown nowhere, so click it only with made-up or scrambled chats (19 shares were left after "0 left", ctxsw-live-joined-2).
- **Cleaning up after the client's `TestLive…` suite:** record chat ids in the test's HTTP client, and note `TestLiveAC7HelperProcess`'s own `claudeID` before it runs (it uploads from a separate process and never deletes). Read chats back with `login.Manager.HandoffClient`; `Manager.Client` stops at 64 KiB with "http: request body too large", which looks like a product bug (live suite 2026-12-21: 141 ids gone, 1 left).
- **After a run in his real app:** don't restore `chats.db` from the backup when a real chat was uploaded meanwhile (its counters would send messages twice): delete only your own rows, by folder and by id, compared by the full key (tenant, address, source, tool, chat id); rows left by "Delete from Leorna" have an empty folder. A made-up Codex limit turn needs the `event_msg` `user_message` record too, or Leorna sees nothing new and reopens the old copy. Windows can hold two Claude Codes (`.local\bin\claude.exe`, which `leorna switch` opens, and npm's `claude.cmd`): note both versions (live run 2026-12-21). **Open every chat file Leorna writes in those installed versions too, not only the newest:** Claude Code before 2.1.337 stops at a summary line with `parentUuid: null` and hid 332 of 680 messages that 2.1.354 showed. Make the source chat in the old version as well: 2.1.310 saves a typed `/compact` twice, so the copy showed it twice (1k5ntzu0v9x). Older versions come from npm's platform packages and run in a scratch HOME; the classic screen (`CLAUDE_CODE_NO_FLICKER=0`) draws only the newest 200 messages of any chat. **On Windows a Codex chat file's modified time can stay behind its last message** (11 minutes on 2026-12-22, also after `/exit` and when asked through an open file; 0 of 195 files in Ubuntu): tests set the file time old, and checks and code read the last message's time inside the file. A picture of a Windows Terminal window shows the active tab, not the tab you typed into: run `wt focus-tab` first, or use one window per terminal.
- **Before the Terminal switch:** back up `~/.local/state/leorna/terminals.jsonl`; turning it off deletes the notes of every open terminal, and on does not bring them back.
- **Notification pop-ups** are missing from `EnumWindows`: find them with `FindWindowEx`, class `Windows.UI.Core.CoreWindow`, owned by ShellExperienceHost and not cloaked. Prove the scan on a known pop-up before reporting "no pop-up" (two false misses). In the notification centre, expand the entry first; its buttons don't exist before that. Match on the app's name and your own folder: the AC10 test's "Leorna test" / "my app" pop-ups look the same, and Justin photographed one as the real thing, so don't run native AC10 beside a live pop-up check.
- **Scratch `APPDATA`:** set `npm_config_prefix` to the real npm folder, or `leorna switch` says "Codex was not found" for an npm-installed Codex. The offer link still starts with Explorer's environment.
- **The OK and backup must also list** what opening the real tools through the product writes: `~/.claude.json` (folder trust), both tools' `history.jsonl`, Codex's `session_index.jsonl` and databases, messages to his Codex account, and Codex's background program, which can download a newer copy of itself (~0.5 GB in `~/.codex/packages/app-server-daemon/releases/`). Don't run `sync.sh` while the hook lines are in his real settings: it pushes them to the setup repo.
- **Rehearsing a server update with real databases first** (1k5ntzu0xe6, scripts in its `live-local/tools/`: `wake.sh`, `repeat.sh`, `fp.py`): fingerprint every chat, upload and share before, right after, after the first night, and on the way back to the old version. Compare MongoDB by hashes made inside the database (`$toString` of `$toHashedIndexKey` on `$$ROOT`): `mongosh` stops with "Invalid UTF-8 string" on packs that `249e35d` or older cut inside a character. A container published on a random port gets a new one after `docker stop` and `docker start`: read `docker port` again before the server starts.
- **Pictures:** redact form field values too; the Company domain box holds the server address.
- **Timed clauses:** picture the state first, and never put a click on "Sign out" or "Delete" in the same command as the check (a stray Sign out lost the one-hour reopen proof). On `/admin/client-devices` the first button in a person's row can be "Sign out all N", the user's own computer included: press only the one named exactly "Sign out" in the row of your own device id.
- **A real Windows console without a window:** start `conhost.exe "<program>"` with `-WindowStyle Hidden` and `AttachConsole` to its child; typing and reading work (`evidence/ctxsw-live-joined-2/tools/hterm.sh`). It keeps the user's screen free for the steps that need the app window.
- **Compare two heads' chat readers before a live run:** run both over the same real-shaped copies and sort every difference by kind (`tools/readers.sh` there). In under a minute it found 273 agent messages that all green tests had missed.
- **Reading a whole reopened Codex chat from the terminal** (1k5ntzu0vgd live run, 2026-12-22): Ctrl+T opens the folded replies, then Ctrl+Home until the `OpenAI Codex` header row shows; a big chat loads its top late, and an earlier read looks complete but misses the start (1,210 of 1,301). Use a window of about 1,500 rows (at 6,000 Ctrl+Home never got to the top); Ctrl+T toggles, so check the replies really are open; PageDown leaves no overlap under a sticky top row, so send about 9 mouse-wheel-up events after each before joining pages (1k5ntzu0vge live run). A `ps` check for chat text runs from a script file: a heredoc puts the words on the shell's own command line and counts itself. Questions Codex asks start with `? `, not a dot. **Closing Claude Code from a script:** the second Ctrl+C must come within about 0.8 s of the first (2.1.355), or it runs on and looks hung; on a busy PC press the pair again and log the gap. **Before a scripted `/compact`** wait until the last answer is in the chat file, or the summary hides everything before it. **Changing a chat while the background helper sends:** read the next run's time from the last line of `chat-upload.log` (`next in …`), SIGSTOP your own test server just before it, change the chat, SIGCONT; `Upload now` refuses a chat that is kept up to date. Codex and Claude Code draw on their own full screen, so after `/exit` the terminal holds no chat: read it inside the tool, Ctrl+Home, then Page Down with each screen saved and compared with the message list (597 of 597, ctxsw-live-now).
- **Claude Code in Plan mode from a script:** press shift+tab until the screen says `plan mode on`; `permissions.defaultMode: plan` in the settings opens an auto-mode question in 2.1.355 and gave no Plan mode in 2.1.310 (1k5ntzu0v9x fixer 1).
- **Slow, stalled and broken lines, for the command and the app:** `HTTPS_PROXY` with a small local CONNECT proxy that slows, stops or cuts (set it in the app's start environment); `evidence/ctxsw-live-joined-2/kit/after/slow4.cjs`.
- **Checking what Leorna uploaded:** count role `system` (summaries) too, addresses sit there; equal copies don't prove that the server holds no doubles, because the client drops repeated numbers, so compare the raw answer. Never stop a script in the middle of `leorna delete`: the server marks first and purges second, and the next call says "deleted" while the count stays.
- **When calls from Ubuntu to Windows hang** (`accept4 failed 110`): run the whole series of steps inside one Windows process (`kit/after/worker.ps1`), 5 s instead of 2 minutes a step. A built `leorna-client.exe` prints nothing until its PE subsystem byte is set from 2 to 3.
- **Ctrl+C scenes** (1k5ntzu0vge fixer 1, 2026-12-23): in a Windows-started Ubuntu window WSL's launcher ends at once and Windows kills the program, so the `leorna` script must say the last sentence; test with a stand-in that dies on Ctrl+C, not only with a Linux program that catches the signal. Start programs and Go tests that get signals with `env --default-signal=HUP,INT,QUIT` in a background script (`&` jobs inherit an ignored SIGINT and SIGQUIT, `nohup` an ignored SIGHUP; else their control is red for no reason). To hit a short gap, let the scratch program pause 3 s at that line (12 of 12); polling the screen and freezing the process missed it 14 times. At a Windows prompt, don't write the key into a console (`WriteConsoleInput`, `GenerateConsoleCtrlEvent`: the program seems to hang); open a pseudo console (`CreatePseudoConsole`, no window needed) and write byte 0x03 (ended in under 1 s; ctxsw-live-now).
- **Line faults and server errors in the real app** (ctxsw-live-now, 2026-12-23): the app keeps its connection open, so set the fault in the proxy, then start the app, and count the run only when the proxy's log shows the fault (a Share needs it on the upload side). A pass-through proxy can't answer 503 or 404 inside HTTPS: that takes a stand-in that ends the TLS, with a test build trusting its certificate (127.0.0.1 only, named as a test build); it can also answer an upload as stored, so failure paths leave nothing on his server.
- **Backup before a server upgrade** (1k5ntzu0xe6, 2026-12-23): Scaleway never shows a database password, only "new user" or "change password"; the logins are in the installer's encrypted `install-state.dpapi` (admin rights). Get Justin's explicit yes for reading that file, or for users he makes, before dispatching the live run. The console opens on the project "Default", not his: check the project name before every click.
