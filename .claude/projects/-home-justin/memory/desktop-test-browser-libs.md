---
name: desktop-test-browser-libs
description: "On the WSL desktop, Chrome/Playwright lack libnss3/libnspr4/libasound; ~/.cache/chrome-libs supplies them via LD_LIBRARY_PATH, no sudo"
metadata:
  node_type: memory
  type: reference
  originSessionId: f1556db6-6159-4975-89fb-c984b55ca19a
  modified: 2026-11-26T01:01:21.663Z
---

On the Windows desktop (WSL Ubuntu 26.04), `libnss3`, `libnspr4`, `libnssutil3`, `libsmime3` and `libasound.so.2` aren't installed system-wide, so Chrome for Testing and Playwright's headless shell fail with `libnspr4.so: cannot open shared object file`. The folder `~/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu` (unpacked Ubuntu packages from earlier jobs) supplies all of them: run browser tests with `LD_LIBRARY_PATH=$HOME/.cache/chrome-libs/root/usr/lib/x86_64-linux-gnu`. No install or system change is needed. Try that before calling the browser blocked or asking Justin to run sudo. Proven by the tennis-booking builder on 2026-11-21: Playwright 1.65 launched Chrome 158 OK.

Screenshots from that Chrome show some emoji (🤝, 🙌, 😂) as empty boxes: there's no colour emoji font. That's the test machine, not a page bug; don't "fix" it in the page (seen again 2026-11-25 on the tennis-with-elsa artifact).

Fonts there are also wider: without Segoe UI it falls back to DejaVu Sans, so a page's longest line read 67 characters in the test and 78 in Justin's Windows Chrome (2026-12-21, FallForge page). Check line lengths in a scratch copy with an `@font-face` pointing at `/mnt/c/Windows/Fonts/segoeui.ttf`; never commit that font.

To test a reader's 200% text size, start that Chrome with `--blink-settings=defaultFontSize=32`: font sizes and `em` media queries both respond. Assert that the body text really doubled first.

Related Node gotcha from the same job: on Node 22, `node --test test/` doesn't run the folder's tests. Node treats the argument as a file (MODULE_NOT_FOUND). Use `node --test "test/*.test.js"` instead.

Related: [[desktop-docker-gotchas]], [[desktop-disk-fills-c]]
