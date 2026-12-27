---
name: docker-desktop-crash-wsl
description: On the WSL desktop Docker Desktop can crash mid-gate (docker_data.vhdx unmount error); Postgres tests then fail with connection errors; ask Justin before restarting it
metadata:
  type: reference
---

On the Windows desktop, Docker Desktop can crash in the middle of a gate run while its Windows processes keep running. WSL then loses `/var/run/docker.sock`, and every Postgres-backed test fails with "connection reset by peer / unexpected EOF / connection refused" — an environment block, not a branch failure.

- Linux `docker` only says the socket is missing. The real error: `cd /mnt/c && "/mnt/c/Program Files/Docker/Docker/resources/bin/docker.exe" info` → "Docker Desktop is unable to start … wsl.exe --unmount docker_data.vhdx: exit status 0xffffffff".
- Seen 2026-11-08 13:48 (86bccndx6 fixer 8); memory was fine (~14.5 GB free, no earlyoom kill) and it did not recover by itself; a WSL restart (14:32) brought it back with `leorna-pg` up. A restart also stops running background agents: resume or re-dispatch them from the saved briefs ([[resuming-stopped-sessions]]).
- After a WSL/Claude Code restart, Docker Desktop may not come back: `docker` prints "could not be found in this WSL 2 distro" and `/mnt/wsl/docker-desktop` is missing (2026-12-13). Before resuming agents that need Postgres, run `docker ps` yourself (unfiltered: a `grep` on its output hides that error) and ask Justin to start Docker Desktop if it fails.
- Restarting Docker Desktop is Justin's call: shared containers (`leorna-pg`, story preview containers) live there. Agents report the gate as environment-blocked and leave their containers for removal after the restart.
- Earlier variant (2026-11-07, 86bccndx6 fixer 2/reviewer 3): Docker WSL integration vanished after an internet reconnect.

Related: [[disk-full-recovery]].

Docker Desktop here refuses `-p 127.0.0.1:<port>` for host ports 50000-54275 ("ports are not available … /forwards/expose returned unexpected status: 500"): pick a port outside that range. At load ~35 the `postgres:18.6` image's first start can exit 1 with "pg_ctl: server does not shut down": add `-e PGCTLTIMEOUT=600` (or `docker start` the exited container; 1k5ntztyun5) (1k5ntztyukt builder, 2026-12-14). `docker exec <ctr> psql … <<EOF` without `-i` drops the heredoc silently (psql exits 0, writes nothing): use `docker exec -i` and check the row count after seeding (1k5ntztyn1a builder).

After `docker restart <ctr>` the published port can stay dead although the service answers inside the container: ping the port from the host before a run, and restart the container again if it is dead (1k5ntzu0vgc verifier 4, ClickHouse, 2026-12-25).

Docker Desktop can also publish a container port that refuses connections while the container runs: check the port and restart that one container, it then gets a new port (2026-12-27, a test MongoDB).
