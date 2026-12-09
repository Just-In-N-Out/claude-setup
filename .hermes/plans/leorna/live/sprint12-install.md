# Sprint 12 live server install (Justin's own Scaleway project; address never written here)

- 2026-12-09 21:25:48Z: installer started by the main session from Ubuntu via powershell.exe.
- Installer: built from control plane main `4a3a8fdb41ea89d21a16944c8766b3694141d70a` with `scripts/dist.sh` (Go 1.27.4, VERSION=s12-4a3a8fd), SHA-256 `ed6fc0dae02d0d0550171199246a6c1844962d6836747db0fbe8c33a76124c83`.
- Folder: `%LOCALAPPDATA%\Leorna-S12-20261209` (bin, installer, logs; start script `start-installer.ps1`, adapted from the hunt's `driver/win/start-installer.ps1`). Fresh state and Chrome profile: never read the `chrome-profile` folder or `.dpapi` files.
- Image: `LEORNA_IMAGE_SOURCE=prebuilt`, `ghcr.io/leornaai/control-plane:4a3a8fdb41ea89d21a16944c8766b3694141d70a` (manifest exists; main CI green incl. Deploy main to shared DEV).
- Justin: signs in to Scaleway, picks the new project, presses Install. He clicks every delete.
- Address: only in `sprint12-server-address.txt` (mode 600) beside this file, once known.
