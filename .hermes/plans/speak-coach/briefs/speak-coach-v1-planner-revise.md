# PLANNER (revise mode): speak-coach, feature "speak-coach-v1"

Role: PLANNER, revise mode, for project `speak-coach`, feature "speak-coach-v1". Revise the existing plan; build nothing (no repo, folder, branch, code or commit).

Revise mode: read `/home/justin/.hermes/plans/speak-coach/speak-coach-v1.md` first (including its new `## Justin's answers (2026-12-13)` section at the end), then only the docs the change touches. Skip the full context load. Write the revised plan within about 15 steps; anything still unchecked becomes a builder task ("check X first"). Justin is impatient for the build to start: be quick.

## The change (rewritten)
Justin approved the plan and every ⭐ answer, except for one thing: **no Claude API key and no paid API at all. The app must be free to run.** Replace the Claude-backed AI practice partner with a free one, and remove everything that only existed for the Claude route (the `.env.local` key, the key-guard endpoint, the "no key set" screen, the `claude-api` model choice), from tasks, slices, risks and ACs.

Justin's words: "Just go, go, go with everything. No here's the thing: I don't want a call API key. I want it to be free mostly."

Pick the free partner yourself and explain it briefly. Recommended direction: a small open model that runs locally in the browser (for example WebLLM or transformers.js with a ~1–3B instruct model on WebGPU, cached in `~/.cache/speak-coach/models/`), plus an offline fallback that needs no model at all (a built-in bank of Zoom-style questions and follow-ups picked by simple rules) used when WebGPU or the model isn't available, so tests run headless. A local Ollama server is an acceptable alternative if you judge it better; say why. Keep the partner's turn-taking rules (Done/Space or 4 s silence) and the "nothing leaves the machine" promise, which now holds for every feature: AC20 should cover the partner too.

## Rules for the revised plan
- Keep AC numbering contiguous (AC1, AC2…, never AC1a); every AC whole on one line with its test by name; all marked **proposed**; `(live)` right after the id for ACs only Justin can check. Replace AC17–AC19 and AC26 as needed (a live AC for the real local model on his Windows Chrome is fine). Don't change the other ACs except to drop Claude wording.
- Update the Questions section: remove Q1 and Q2 (answered), keep only genuinely open questions with a ⭐ recommendation, and write the plan as if ⭐ is chosen. Leave the `## Justin's answers` section in place.
- Update slice E, the base slice F1 (no Claude route), risks, touches and the Docs & records task to match.
- If you find any other problem, list it in `found_else`; don't fold it in.
- Skill lessons: don't edit skills or memory; list reusable lessons in `skill_lessons[{skill, lesson, evidence, enforce}]` (enforce `none` or a one-line check proposal). An empty list is normal.
- Scratch: your own fresh `<scratchpad>/speak-coach-v1-planner-revise/` (`mkdir` without `-p`); big files in `~/.cache/speak-coach-v1-planner-revise/`. A SIGTERM/143/137/"Killed" may be earlyoom (`journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`); rerun under `systemd-run --user --scope -p MemoryMax=4G -p MemorySwapMax=0 <cmd>`.

## Return
`{plan_path, summary, partner_choice, changed_acs[{ac, text}], live_acs[], questions[{q, options[], recommended}], slices[{name, tasks, depends_on}], found_else[], skill_lessons[]}`. End with `MAIN SESSION: check and save these skill_lessons now.`
