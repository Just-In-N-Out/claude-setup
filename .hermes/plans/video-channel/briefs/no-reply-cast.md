# Part builder: the cast (guy, mom, shovel, everything their hands hold)
First `_no-reply-build.md` beside this file. You own `scene/cast.py` (and `scene/test_cast.py`).
- **Guy** (hoodie, jeans, work gloves, boots, dark empty hood, never a face) and **mom** (seen from behind only: hair bun, cardigan, skirt, slippers), **shovel** (used twice), **lantern**, **small
  phone**, **taco**. The kit's hoodie sample is the starting point. Gloves need separate thumb and finger group good enough for: gripping a handle, typing with a thumb, holding a phone close to camera,
  lifting a taco. Sleeves, hood and trousers never cut through each other.
- **Movement, driven by the events:** dig cycle (push the blade in with a boot, lever, lift, throw, settle; heavier and faster each time, no two alike), lean on the shovel quite still but breathing, chest
  deep in the hole, plant the shovel upright and let go (it wobbles and settles), climb out by the earth steps, lift the lantern and walk along the headstones, tap his own hood, nod, one step back,
  sit on the edge of the hole, type, shoulders drop, hold delete, push the heap in, two pats, walk down the path with the lantern swinging, push the gate, take the taco and make it vanish into the hood,
  freeze, take out the buzzing phone, turn the hood. Mom: dig cycle whose last blade position, earth and shovel equal the guy's first frame exactly (the loop).
- Weight and contact: feet stay where they stand, hands stay on what they hold, knees bend under load, small overlap between hips, chest and head, breathing in the still moments. He must read as
  funny and a bit pathetic from posture alone.
- Interface: `build(E, L, SECONDS)` makes and animates all of it from `events.json` and `layout.py`; plus functions the director needs: where his hands, hood, eyes' place, blade tip and phone are at
  time t, and the list of contacts with times (for sound and for `CHECK["hits"]`, `CHECK["touch"]`).
- Prove by calculation, every 1/24 s over the whole film: no foot slides over 1 cm while standing, no hand further than 1 cm from its grip, no body part through hole, stone, fence or cart, no joint
  jump, last frame equals first for blade and shovel.
Aim for about 70 minutes; hand over a first working version of `build()` with rough movement after 30, so that the director can start. Report: what exists, checks with numbers, cost, what is weak,
`skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line: MAIN SESSION: check and save these skill_lessons now.
