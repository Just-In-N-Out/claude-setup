# Shared rules for the two part builders and the director of video 002
Read in this order: `_common-marc.md` (beside this file), `/home/justin/video-channel/marcskill.md` sections 7 to 9 and 19, `videos/002-no-reply/script.md` (the picture table is the order: follow
it line by line), `audio/events.json`, `audio/words.json`, `kit/pic/README.md` and `kit/pic/samples/scene.py`. Load `engineering-best-practices` and `python-debugger`; read
`~/.hermes/skills/autonomous-ai-agents/feature-dispatch/references/repeat-mistakes.md`.
- Code lives in `videos/002-no-reply/scene/`: `layout.py` (places, sizes, one place for every number that two parts share; **written by the set builder in the first ten minutes**), `cast.py`,
  `set.py`, `screens/` and `draw_screens.py`, later `scene.py` by the director. Each part imports the kit; nobody changes `kit/pic/` (report a kit fault instead; copy a function if you must).
- Kit conventions: metres, seconds, 24 fps, +z up, front is -y. Times only by name from `events.json` (`E["shovel_down"]`), never typed. One number drives one mechanism (depth of hole, heap and his
  feet; heap and hole when it fills). Give every name in Blender a prefix (`guy_`, `mom_`, `set_`).
- Marc's rule: no test renders, no preview pictures. Check by calculation: `check.py --fast` on a small scene of your own with your part in it, contact and overlap at small steps, sizes, speeds. To judge
  a shape you may draw outlines or shaded points from the numbers (Python plot from the evaluated mesh, from the real camera side), and look at them with the Read tool. The one real render starts with
  every 48th picture; what is wrong there comes back to you.
- Realistic, high detail where the camera comes close (see the camera column), simpler far away. Greyer colours than you think. The whole scene must stay under 6 GB on the graphics card and near 2 s a
  picture: say what your part costs in points and materials.
- Commands short, independent parts side by side, one Blender at a time each, under 5 GB. Another job is building a website: don't slow the PC more than needed.
