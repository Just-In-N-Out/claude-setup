# Update feed token vs public releases (2026-12-14)

Justin (2026-12-14): "I don't know. Just guess that is most accurate" (asked: should the installer set LEORNA_UPDATE_FEED_TOKEN, or should client releases be public?).

Main session's pick: **public releases, private source** — publish control-plane and client release files (binaries, checksums, notes) to a release-only public place (e.g. a public `LeornaAI/<name>-releases` repo); source repos stay private.

Why:
- A token set by the installer would put one Leorna GitHub token on every customer's server; one leaked server exposes the private repo, and rotating it means redeploying every server.
- A server-side token does not help desktop clients: an approved client version points at a file in the private repo, so clients would still need a GitHub sign-in to download it. Public release files fix both Updates and client downloads with no secret at all.
- Common practice for shipped desktop apps.

Not done by agents: creating a public repo or changing CI publishing is outward-facing; needs Justin / the GitHub admin, and is its own story (not batch 3). Batch 3's wording (names the missing token) stays correct until then.
