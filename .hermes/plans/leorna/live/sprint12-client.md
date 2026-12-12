# Sprint 12 desktop client (Windows, scratch profile; address never written here)

- 2026-12-10 22:34Z (17:34 EST): client STARTED by the client-starter agent, pid 3012, window "Leorna" up and responding.
- Source: leorna-client main `004242ce943999f570dd10becd4ae28938a874e8` (fetched over HTTPS via gh; local main already equal, ff no-op). Built from a `git archive` copy in `~/.cache/s12-client/src-004242c`.
- Build route (WSL, no Windows Go): Go 1.27.4 `~/.local/leorna-toolchain/go1.27.4/bin/go`, `GOWORK=off CGO_ENABLED=1 GOOS=windows GOARCH=amd64 CC="<zig 0.15.2> cc -target x86_64-windows-gnu"`, `go build -buildvcs=false -mod=vendor -tags desktop,production -ldflags="-H windowsgui -X github.com/LeornaAI/leorna-client/selfupdate.Version=dev -extldflags=-Wl,--subsystem,windows" ./cmd/leorna-client` (same flags as `scripts/build-windows-client.ps1`, plus the extldflags: with Zig as linker, `-H windowsgui` alone gives a console-subsystem exe (PE subsystem 3); the flag makes it 2 = GUI).
- Exe: `C:\Users\Admin\AppData\Local\Leorna-S12-20261209\client\bin\leorna-client.exe`, SHA-256 `122697ac3379f973a97ed26a9b4d4c90745b32bb3eaf2eeeecc59a1fe7d6b936` (version stamp `dev`: never self-updates).
- Start: double-click `C:\Users\Admin\AppData\Local\Leorna-S12-20261209\start-client.cmd` (runs `start-client.ps1`: hash check, scratch USERPROFILE/HOME/APPDATA/LOCALAPPDATA/CODEX_HOME/CLAUDE_CONFIG_DIR under `client\profile`, keeps an already-running copy, logs to `client\logs`, receipt `client\launch.json`). It reads the address from `sprint12-server-address.txt` (via `\\wsl.localhost\Ubuntu\...`) and puts it on the clipboard only, never printed; `-NoClipboard` skips that.
- Client state: DB `client\profile\roaming\Leorna\leorna.db`, WebView2 data `client\profile\roaming\leorna-client.exe`. The sign-in token goes to Windows Credential Manager (per Windows user, company-specific key): that is not folder-isolated.
- Next (Justin): paste the address into Company domain, Connect, Sign in (browser opens the server's demo sign-in).

## 2026-12-12 rebuild (client-starter 2)

- 2026-12-12 21:16Z (16:16 EST): client STARTED again, pid 18148, window "Leorna" up, Responding=True, process path is the scratch `client\bin\leorna-client.exe`. Its log shows only "[WebView2] Environment created successfully".
- Source: leorna-client main `6e52b8c180102e2bf0010f83a8be2c377e316dc5` (local main = GitHub main, checked with `gh api`; no fast-forward needed). Built from a `git archive` copy in `~/.cache/s12-client2/src-6e52b8c`, same Zig cross-build route and flags as before (Go 1.27.4 matches the repo's go.mod toolchain).
- Exe: `C:\Users\Admin\AppData\Local\Leorna-S12-20261209\client\bin\leorna-client.exe`, SHA-256 `d42fcc110775295b80118c48a7a961044a442e1da9c21287db43a6f9e9bdd0ed`, PE subsystem 2 (GUI), version `dev`. The old exe was kept as `client\bin\leorna-client-004242c.exe` (`122697ac…`).
- `start-client.ps1`: only the header SHA note and `$expected` hash changed; `start-client.cmd` unchanged.
- Client state: scratch DB `workspace` table is empty (no company domain saved), so Justin still needs to paste the address into Company domain, Connect, then Sign in. The start script put the address on the clipboard.
