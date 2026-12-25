# Homepage redesign: three concepts to pick from

Status: waiting for Justin's pick. No acceptance criteria yet; they come once a concept is chosen.

Concepts: `/home/justin/.hermes/plans/local-services-site/evidence/homepage-redesign/concepts/` (`a/`, `b/`, `c/`, `overview.png`, `references.md`).

"Gobetween" is a stand-in name in all three.

## Questions for Justin

1. Which one: A "The house", B "The line" or C "Knock knock"? I recommend A.
2. What is the real business name? It changes the logo, and it may change the headline.
3. Only if B: is stock video fine to launch with, until you can film real tradespeople? I recommend yes, with the small note that says so.

## What was wrong with the old page

- **No picture.** On a phone the first screen is a five-line headline, a paragraph, two buttons and six pills on white. The animation starts below that, so many people never see it.
- **It is a diagram, not a scene.** Thin lines and small icons explain the idea, but there is no person, place, light or depth to feel anything about.
- **Nothing answers your thumb.** The first screen has nothing to touch, turn or play with.
- **Dead space.** The "how it works" steps leave large empty grey areas while you scroll.
- **It could be anyone's.** White, navy and yellow with rounded buttons fits any company in any trade.

What was worth keeping: few words, one clear action, and a page that works for both sides.

## A, "The house" (my pick)

- **Idea:** a doll's house at dusk. "We know a plumber." The lights come on room by room and the right person pops up in each: plumber, electrician, painter, cleaner, mover, gardener. It ends on "We know someone."
- **What moves:** drag to spin the house in real 3D, tap a room to light it. Scroll and the camera rises over the street. A dotted path of light runs from your house to a neighbour's, and the plumber walks back along it. That is the go-between idea, shown without explaining it.
- **How it was made:** modelled and lit in Blender, with the light saved into the model, so the phone only has to draw it. Drawn by a small script with no library. One 2.0 MB file; a still shows until the 3D starts.
- **Risks:** it is live 3D, and I could not test it on a real phone here. It lowers its own sharpness if a phone struggles. The people are simple toy figures, less expressive than C's.
- **Full build:** more rooms as trades are added (each needs modelling and a new light bake), a lighter version for old phones, a job form that opens from the room you tapped, and the remaining page sections in the same dusk style.

## B, "The line"

- **Idea:** a blue chalk line splits the screen. Above it the problem, below it the person: "The tap drips." / "There's a plumber for that."
- **What moves:** real video on both sides. Drag the line and it bends, springs back and throws chalk dust. Tap the handle for the next job. Below, "What needs doing?" opens a strip of video for each job.
- **How it was made:** ten short free-licence stock clips, colour-matched, with a line drawn by a small spring simulation. About 1 MB in the first second and up to 3.1 MB if someone watches everything.
- **Risks:** the people are stock performers, so it needs the note that says so. Other sites can use the same clips. White text on video needs care with each new clip. Phones in battery-saver mode may show stills instead of video.
- **Full build:** film real local people when there are some, a clip pair for each trade, and a way to swap clips without a developer.

## C, "Knock knock"

- **Idea:** your phone screen is a front door. "Knock knock." The door swings open. "It's your plumber." Each trade has its own character and colour.
- **What moves:** faces peek through the porthole, the door swings open, they wave. Drag the door shut or ring the bell and the next one knocks. Scroll and it flips for people selling a service: "Now you knock. It's your next job."
- **How it was made:** six characters modelled in Blender and rendered as picture sequences, 48 frames each. About 0.8 MB per character on a phone, loaded one ahead, so about 2.2 MB in the first ten seconds or so. The whole folder is bigger because it holds phone and wide versions of everyone.
- **Risks:** the jokiest of the three, so it may feel young for a big or urgent job. You meet one trade at a time. Each new trade needs a new character and a render.
- **Full build:** a character per trade, a poster set for adverts and social posts, and a calmer style for the form and account pages.

## My pick

**A.** It is the only one that shows the whole business in one look: a home, six kinds of help, one line. It is real 3D that turns under your thumb, and the scroll shows what a go-between does. It also stays calm and clean.

C is a close second and has the most personality, but its first two seconds are a closed door. Choose B if you want it to feel real and grown-up rather than drawn.

## What was checked

All three ran in Chromium at 390x664, 360x640 and 1440x800, inside a locked-down frame like the one a shared link uses. No page errors, no outside requests, no sideways scrolling. Dragging, tapping and the reduced-motion version work.

Not checked: a real phone, Safari, and the true frame rate. This PC's test browser has no graphics card access, so its numbers say nothing about a phone.

## Justin's answers
- 2026-12-25, after getting links to concepts A, B and C: "i need somewething a little more classy and profesional." None of the three was picked. Round 2 makes classier concepts (`briefs/homepage-redesign-designer-2.md`).

# Round 2: two classier concepts, D and E

Status: waiting for Justin's pick. They're in the same concepts folder as before (`d/`, `e/`, `overview-2.png`). A, B and C are unchanged.

## Questions for Justin

1. Which one: D "The piece in the middle" or E "The introduction"? I recommend E.
2. What is the real business name? "Gobetween" is still a stand-in, and in D it sits in the middle of the picture.
3. Only if E: is stock film fine to launch with, until you can film real local people? I recommend yes, with the small note that says so.

## D, "The piece in the middle"

- **Idea:** two parts and the one precise piece that joins them. "We're the piece in the middle." A copper pipe and its brass coupling for a plumber, oak boards and a walnut key for a carpenter, a lamp for an electrician. Under the picture a line runs from "You" to "Gobetween" to "Your plumber".
- **What moves:** the parts glide in and close by themselves, then it moves on to the next trade. When the bulb screws in, the green room turns warm. Drag to pull the parts open and let go to close them, or tap a trade. Scroll and the joint opens ("A job on one side. A skill on the other.") and closes again for people selling a service.
- **How it was made:** modelled and lit in Blender, rendered as picture sequences that follow the thumb. No live 3D, so it asks less of a phone.
- **Look:** one deep green wall, copper, brass and oak, one clean modern typeface.
- **Risks:** you see no people, so the words carry the "people to people" part. Cleaners, painters and movers have no natural joint, so they need their own object. Each new trade needs a model and a render.
- **Full build:** an object for each main trade, a sharper set for big screens, the job form, and the same green set for the other pages.

## E, "The introduction" (my pick)

- **Idea:** what a middleman really does is introduce two people. "You two should meet." On one side someone at home ("You"), on the other a carpenter ("Your carpenter").
- **What moves:** the two films drift together, and where they overlap you see the finished job. Then that picture opens up: "The kitchen, finished". It parts again with a gardener. Drag the two together or apart, or tap. Scroll and a workshop film opens to full screen for sellers: "And you, meet your next job."
- **How it was made:** seven free-licence stock clips chosen for the same light, then cropped and colour-graded as one film. Only video and simple movement, which phones handle well.
- **Look:** wine red and sage, taken from the footage, with a narrow classic typeface at large size.
- **Risks:** the people are stock performers, so it needs the note at the bottom, and other sites can use the same clips. Only carpenter and gardener are shown so far: the good free plumber clip I found was for personal use only. Phones in battery-saver mode may show stills instead of film.
- **Full build:** film real local people, one pair for each trade (plumber first), and a way to swap films without a developer.

## My pick

**E.** It shows people in the first second, it says what you do in four words, and the overlap is the business itself. It feels grown-up without being cold. D is the more unusual picture and the better choice if you don't want stock people on the page.

## What was checked (D and E)

Both ran in Chromium at 390x664, 360x640 and 1440x800, inside a locked-down frame like the one a shared link uses. No page errors, no outside requests, no sideways scrolling. Dragging, tapping, scrolling and the reduced-motion version work. On a phone D loads about 0.7 MB in the first second and 1.7 MB in all; E about 1.4 MB and 3.1 MB.

Not checked: a real phone, Safari, battery-saver mode, and the true frame rate (this PC's test browser has no graphics card access).

## Where things stand (2026-12-25, for a fresh session)
- Private pages only Justin can open: old page https://claude.ai/artifact/SBhgXUyt2Hv74bvZtNWsyR · A https://claude.ai/artifact/WybnYbTPdnSTqrQYuR2ajj · B https://claude.ai/artifact/P5KEcGVh4wm5yAsWpemQ1M · C https://claude.ai/artifact/5gk4V444GCZ628ZzPobvS7 · D https://claude.ai/artifact/CL3efQdquCQCEu7TDkidrZ · E https://claude.ai/artifact/R2GAv9WPSi7ReXP4ZjgrKN
- D and E were sent to him; waiting for his pick and the real business name.
- After the pick: a fresh planner writes the full build plan here with numbered ACs (Full pipeline), he says "go", then builder, first live run, reviews, verifier, auditor. Show him a private phone page at every look decision, before tests.
- Reusable from the old build (`/home/justin/local-services-site`, branch `feat/animated-homepage` at 209c751, not merged; `main` is the blank base 8fe662f): the form, its tests, the font and loading fixes. Open points: `evidence/animated-homepage/follow-ups.md`.
- Concept sources: `~/.cache/homepage-redesign/` and `~/.cache/homepage-redesign-2/`. Keep until the pick is built.
- Heavy jobs run on processors 8-15 only, one at a time (the PC loses power by itself).
