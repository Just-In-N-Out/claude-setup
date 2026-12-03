# Finisher brief: after-merge steps for photo-image-avif (website importer app; Mini pipeline)

**Role:** after-merge finisher (Opus 5.5, high), in the **main folder** `/home/justin/Documents/FigmaToBricksV2` (not a worktree). The session fast-forwarded local `main` from `783b1d02` to `84ca90fb` (`photo-image-avif`: review 1, verifier and blind auditor clean on `f5ee5b55`, ac-check READY FOR THE USER; rebased with a HANDOFF-only conflict, code identical, review 2 MOVE ON on `84ca90fb` with every AC test re-run, Justin's notes-only rebase rule; AC6 live). The ledger is already at `docs/plans/2026-12-03-photo-image-avif-ledger.md`. Never stop to ask. Never load any live site; no logins; never write to WordPress; never read `~/.config/figma-to-bricks/site-passwords.json` or `alttext-key`; touch nothing under `~/Downloads`. Start no agents; touch no other agent's processes, worktrees or branches, nor the merge lock. Files only with Write/Edit (no heredocs, no `sed -i`); plain `git`, each command alone. Leave the untracked `site-check-out/` alone. Quick: 20 minutes. TMPDIR `~/.cache/piamf/t1` (create it).

**Skills:** load `git-commit-rules`; read the repo `CLAUDE.md` "Finish" step 3.

## Steps
1. Confirm `git rev-parse HEAD` starts `84ca90fb`, branch `main`, clean but for `site-check-out/`.
2. `src/shared/build.ts` is `2026-12-03.2`: set `2026-12-03.3` (read it first; take the next free N). `npm run build`.
3. Same commit (docs and `build.ts` only): in HANDOFF's photo-image-avif section put the BUILD in its heading as neighbours do; the ledger's "Merged" line names the build; check 3ge sits once in "End-of-run check list".
4. Commit `Build <BUILD>: the importer app makes a scanned page's pastes with the folder's own media.json, so photo boxes stay Images after a rescan (photo-image-avif)` (no author override, no AI or Co-Authored-By lines; `git diff --cached --name-only` without CLAUDE.md). Run `npm run check` under `systemd-run --user --scope -p MemoryMax=9G -p MemorySwapMax=0 --working-directory=<repo> /bin/bash -c 'export PATH="/home/justin/.local/node-v22.23.3/bin:$PATH"; npm run check'` with no `F2B_*` variable exported; known load flakes (`references/testing-pitfalls.md`): rerun one alone before calling it real. On a real failure stop before pushing and report. Then `git push` (`main` only).
5. Repo `CLAUDE.md` (not in git):
   - the build line `**Current build `<BUILD>`**`;
   - one compact line at the top of the feature list, written from the plan `docs/plans/2026-12-03-photo-image-avif.md`, the ledger and HANDOFF's section: website importer app; a scan made again in a folder, and Make pastes again, make the pastes with the folder's own `media.json` (and `pages.json`) whichever upload or tool wrote it (`tools/lib/importer-app/folder-maps.ts`), so photo boxes stay Bricks Images (B-Dry's home map and truck; privacy-policy and terms-conditions 0 → 1), one line naming the map and its date; an unusable file is named and left out; a folder with no map or an upload of this very capture byte for byte as before; not a photo-rule or AVIF regression (the app had dropped the map); builder ruling B1 and Q1–Q3 ⭐ A not yet confirmed; paste check **3ge** (take its steps from HANDOFF's 3ge entry).
   - the standing rule the ledger proposes (ledger line ~139, under "Working in this repo"), word for word unless it contradicts the code.
   If writing is refused, leave the lines in `~/.hermes/plans/figma-to-bricks/photo-image-avif-claude-md-pending.md`.
6. Verify `git log --oneline -2 main`, author `Justin <issajustin04@gmail.com>`, `origin/main` = `main`.

## Report (as text)
Build SHA and BUILD; push; check; CLAUDE.md written or pending; `skill_lessons[{skill, lesson, evidence, enforce}]` (empty is normal), ending with: `MAIN SESSION: check and save these skill_lessons now.`
