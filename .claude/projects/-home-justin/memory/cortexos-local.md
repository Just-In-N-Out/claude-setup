---
name: cortexos-local
description: "Local CortexOS on the Windows desktop — how it's started, the untracked stop-gap override, search gate and query-logging gotchas"
metadata:
  node_type: memory
  type: project
  originSessionId: a9335c8b-35f9-4848-b6b7-031b4326a629
  modified: 2026-12-26T03:35:39.000Z
---

Justin runs CortexOS (LeornaAI/cortexos, ~/Leorna/cortexos) locally on the desktop since 2026-11-06, for trying it with Claude Code; he doesn't want branches/pushes for it.

- Start/stop from ~/Leorna/cortexos: `docker compose -f docker-compose.yml -f local/docker-compose.override.yml -f local/docker-compose.dev.yml up -d` (or `down`). No restart policy: not up after a reboot. ~1.4 GB RAM (embedder).
- `local/docker-compose.dev.yml` and `.env` are untracked (`.git/info/exclude` also has `local/data/`). The override grants the key `leorna:*`, requires the channel header, maps Postgres to 5433 (5432 = leorna-pg), fixes the seaweed healthcheck, and pins `DATABASE_MIGRATION_URL ...?options=-csearch_path%3Dpublic` — a stop-gap for the fresh-DB crash; real fix planned, not built: ~/.hermes/plans/leorna/nocard-cortexos-fresh-db-migration.md. If that fix ever lands, drop the pin and recreate local/data/postgres once.
- API 127.0.0.1:8080, headers `X-API-Key` (CORTEXOS_API_KEY in .env) + `X-Betwixt-Channel: desktop`; tenant `leorna`.
- **Search gate:** /v1/query and context packs drop pure-vector hits sharing no 3+ letter non-stopword term with the content (relevance_gate_query_rows, crates/cortexos-api/src/main.rs:14314), so paraphrases miss. A non-empty metadata filter (other than label, correlation_id, agent_id+cycle) skips the gate (main.rs:14318).
- **Query text is logged:** every query's full text goes to the event log (log_event 'memory_object_query', main.rs:9941; readable via GET /v1/events).

**Why:** set up 2026-11-06; the memory-hook planner found the gate and logging the same day ([[desktop-docker-gotchas]]).
**How to apply:** brief any CortexOS work with these; the memory hook plan is ~/.hermes/plans/claude-setup/cortexos-memory-hook.md.

- **A shared one exists too (checked 2026-12-24):** Leorna's hosted CortexOS + Fleet run on Scaleway, reached through Fleet (`LeornaAI/ai-development-fleet`) with a leorna.com Google sign-in; this PC's CortexOS is separate from it. Fleet's newest work is on `fix/workspace-google-exchange` (0.6.20) while `main` is 0.4.1, so check the branch too. `LeornaAI/cortexos` and `telepathy` return "Repository not found" for Justin-Leorna, so the local clones stop at 2026-11-03: say so before calling CortexOS facts current.

- **Fleet install (2026-12-25):** client 0.6.20 installed on the Windows side only (`%LOCALAPPDATA%\ai-development-fleet-client`); signed in and Connected the same day; Windows Claude, Codex and Hermes are configured. Justin said he'd just run it on Windows if Ubuntu doesn't work out. Ubuntu costs: keyring to install and unlock, auto memory turned off, and Fleet's block in CLAUDE.md/settings.json would sync to the Mac. Settings backup from before: `~/backups/fleet-before-2026-12-25` (private, not synced). Ubuntu/WSL has no Secret Service keyring, which the Ubuntu installer requires (`gnome-keyring` not installed), so Ubuntu Claude/Codex are not connected.

- **Cortex benchmark (Dec 2026):** `C:\Users\Admin\cortex-benchmark` (findings in `VIDEO-NOTES.md`; its `config` and `results` folders hold account/device details). Next: teammate test on the MacBook. Fleet `recall` is exact-substring only (checked live 2026-12-25: one word finds a note, several usually do not), newest 8 notes; notes follow the Workspace account, not the computer. Fleet on the Mac would write into the synced `CLAUDE.md`/`settings.json`; its code honours `CLAUDE_CONFIG_DIR` and `CODEX_HOME` (untested). `Justin-Leorna` still got 404 on `cortexos` and `telepathy` on 2026-12-25; Fleet gives developers no Telepathy key.

- **Where the Fleet installer comes from (2026-12-25):** no GitHub releases; the zips are build artifacts of the "Developer installer smoke tests" runs in `LeornaAI/ai-development-fleet` (`fleet-standard` = Mac M-chip/Windows/Ubuntu/Fedora plus SHA256SUMS, `fleet-macos-intel` = Intel Macs), kept 7 days: `gh api repos/LeornaAI/ai-development-fleet/actions/artifacts/<id>/zip`. First setup sets `autoMemoryEnabled: false` in `~/.claude/settings.json` and adds a CortexOS block to `CLAUDE.md`, both synced; `fleet/registration.py` sets the memory switch only on first setup, so turning it back on afterwards should stick (read in code, not tried). `fleet disconnect` undoes both. Mac settings backup: `~/backups/fleet-before-2026-12-25-mac` (not synced).
