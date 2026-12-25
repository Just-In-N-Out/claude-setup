# Part builder: the cast of video 003 (our guy, the tall man, the two bowlers, phone and what hands hold)
First `_height-build.md` beside this file. You own `scene/cast*.py`, `scene/draw_cast.py`, `scene/test_cast.py`. Start from copies of 002's cast.
- **Guy** 1.70 tall, hoodie, jeans, boots, empty dark hood, never a face; adult build. **Tall man** 1.91 to 1.93, same body in other colours, also the man in box two. **Two bowlers** seen from behind through the window, simple. **Phone** with our own screen
  (feed; TODAY 5 H 00 MIN), thumb free of the words. While he waits for `layout.py`: poses and hands.
- **Movement, driven by the events:** stands measured, back to the feed, RESEARCH notebook flat on his head, phone in the other hand; thumb flicks; turns to look at the mark; is pushed down a hand width; knees give way step by step until he sits; measures his
  own wrist with the paper tape; ends folded with his knees beside the hood; one pencil stroke; tilts the phone; watches the two calendar leaves fall, still for once; sweeps the paper women into the hat, shakes, tips them out; thumb on the letter scale; hood turns
  to the open flap; phone face down; crawls out, hood and hands first; stands with folded legs and unfolds them one after the other like a camp chair; walks beside the bowling window; lifts a hand back; passes under the sign; holds the door while the tall man
  bonks his hood on the sign and rubs it. Box two: the other man settles until the last frame has exactly the pose, place in the picture and light of the first frame (the loop).
- Posture alone must be funny and a bit sad inside, and lighter outside: his shoulders come up when he has straightened. The joke is never his height: outside he looks like a normal man among people.
- Folded and crawling poses are new and the hardest: cloth, knees, hood and arms must not cut through each other where the camera sees it. Notebook, lid and hood touch without passing through.
- Interface: `build(E, L, SECONDS)`; places by time `hand wrist hood eyes look hips chest knee feet phone notebook`; `CONTACTS HITS TOUCH MAY_PASS LOOP_SKIP`.
- Prove by calculation, every 1/24 s: standing feet slide under 1 cm, hands within 1 cm of what they hold, no part through box, lid, scale, door or sign, no joint jump, last pose equals the first.
Aim for about 75 minutes; a first working `build()` with rough movement after 30. Report: what exists, checks with numbers, cost, what is weak, `skill_lessons` (list of {skill, lesson, evidence, enforce}; empty is normal) and the line:
MAIN SESSION: check and save these skill_lessons now.
