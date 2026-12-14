---
name: figma-saves-to-desktop
description: "On the Windows PC, Figma desktop saves plugin downloads (debug file, palette, WPForms file) via its Save window in the last-used folder (the Desktop), never Downloads"
metadata:
  node_type: memory
  type: reference
  originSessionId: efa62463-3108-4f1d-aac0-423e57e61511
  modified: 2026-12-14T20:08:04.407Z
---

Figma desktop on Justin's Windows PC saves a plugin download ("Save debug file", the palette file, the WPForms file)
through its own Save window, opened in the folder used last time: the Desktop. No debug file has ever landed in
`C:\Users\Admin\Downloads` (five on the Desktop, 2026-10-30 to 2026-12-14). Before treating "it didn't download" as a
bug, look there: `find /mnt/c/Users/Admin -maxdepth 3 -iname "figma-to-bricks*" -not -path "*/AppData/*"`, then copy the
file into `/home/justin/f2b-files/` (projects stay off `/mnt/c`).

On 2026-12-14 the panel's line still said "Saved … to your Downloads folder", which sent a job hunting a size bug;
job debug-save fixes the words.
