# Alex roles: an interviewer, a sceptical client and a manager (speak-coach, job `alex-roles`, Mini)

Planner, 2026-12-15. Base: `/Users/justin/speak-coach`, `main` at `33fa7cc`. Skills loaded: `engineering-best-practices`, `implementation-planning`, `ux-frontend-workbench`. Nothing was built, branched or committed.

**Justin's answers (2026-12-15):** Q1 A (remember the last role), Q2 A (swap delivery remarks too), Q3 A (name the role in the review), Q4 A (firm and doubtful, Appendix B as written). Pipeline: Mini, with the ~14-file size approved (the builder doesn't stop to escalate for size alone). Approved with "go" on 2026-12-15.

## Questions (the plan below assumes the recommended answers)

**Q1. Should the app remember the role you picked last?**
- A. Yes: the last role is chosen again next time **(recommended)**
- B. No: every visit starts on the friendly colleague

Why A: you will usually drill one role for a few days. A fresh profile starts on the friendly colleague either way.

**Q2. Should the swap also catch remarks like "you seem nervous" or "spit it out"?**
- A. Yes: swap those replies too, in every role **(recommended)**
- B. No: keep today's list (stammer, pauses, fillers, speech)

Why A: a firm role makes the local model more likely to remark on how you talk. Today's swap only knows the words stammer, stutter, filler, fluency, pause and speech. If B: drop AC8 and task 1.

**Q3. Should the review and the session list name the role?**
- A. Yes: "Partner chat (interviewer)" **(recommended)**
- B. Save the role with the session only; show it later

Why A: two small edits in `src/features/review/`. If B: drop AC7's review clause and task 5's review edits (the role is still saved).

**Q4. How firm should Alex be in a role?**
- A. Firm and doubtful, never rude, as written in Appendix B **(recommended)**
- B. Softer: curious questions, pushback only now and then
- C. Harder: impatient, asks for the short version often

Read Appendix B before "go": those are the words Alex will say. B or C changes the wording and how often Alex pushes back, not the design.

## Playback

Speak Coach works, but Justin doesn't stammer in it, because Alex is a friendly colleague and nobody is judging him. He wants to pick, before a partner session, a role for Alex that does judge: a job **interviewer**, a **sceptical client** or a **manager** asking for a status update. Both forms of Alex get it: the local model (a prompt per role) and the built-in questions (a set of lines per role). The friendly colleague stays the default. The app's own text stays supportive; Alex in a role can be firm, brisk or doubtful, but never comments on how Justin speaks.

Not in this job: go-around introductions, cold calls, interruptions, time pressure, the hard-words list (job `room-pressure`).

## What was found in the code (base `33fa7cc`)

- The setup step already hands options to the session: `PartnerSetup` calls `onReady({})` (`src/features/partner/PartnerSetup.tsx:12`), `Choose` keeps them (`src/app/practice.tsx:169`), and `newSession` spreads them into the saved session row (`src/app/session.ts:17-27`). So `onReady({ partnerRole })` puts the role on the session with no change to `src/app/` or `src/shared/`, no new store and no database version bump.
- One prompt for the model: `SYSTEM_PROMPT` (`src/features/partner/model-brain.ts:24`), sent as the first message by `toMessages` (`:35`). The model runs in a worker; the page sends it `{ type: "generate", id, messages, options }` (`model-client.ts:82`).
- One set of built-in lines: `LINES` (`lines.ts:124`, 66 lines), picked by `nextLine(turns, seed)` (`built-in.ts:57`); the opener always comes from the built-in brain (`conversation.ts:81`), and the model brain's swap takes its replacement line from the same brain (`model-brain.ts:90`).
- The swap: `bringsUpSpeech` (`clean.ts:57`) with the word list in `speech-words.ts:5-7`.
- The room shows Alex's tile from `src/features/room/CallStage.tsx:57,73` ("Alex", "practice partner"); the partner's own panel is `PartnerStrip.tsx`.
- The review prints the kind as `KIND_LABEL[session.kind]` in two places (`review/ReviewPage.tsx:216`, `review/SessionsPage.tsx:14`). Progress doesn't look at the kind at all.
- Base tallies (this Mac): `npm test` 50 files, 212 tests, all passing (`evidence/alex-roles/planner/base-33fa7cc-unit-tally.txt`). The 135M test model is **not** on this Mac (`~/.cache/speak-coach/models/HuggingFaceTB` is missing), so the existing `AC18` and `AC20` browser tests can't pass here until `npm run models:test` has run.
- Appendix B's 114 lines, the three prompts and Appendix C were checked against the real `findBlamingWords`, `mentionsSpeech` and `sentenceCount`, and against the new delivery pattern (`evidence/alex-roles/planner/plan-lines-check.test.ts`: passed; prompts 512, 492 and 468 characters, the colleague's 366; none of the 66 friendly lines trips the new pattern).
- Proven on the base (`evidence/alex-roles/planner/probe-red.test.ts` and `probe-red-base-33fa7cc.log`: 5 of 5 probes failed one by one, the control passed): a test file that imports only modules the base has, and reaches new behaviour through a new argument (`nextLine(turns, seed, "interviewer")`, `new BuiltInBrain(seed, "interviewer")`) or a named export the base lacks (`LINE_SETS`, `ROLE_PROMPTS`), fails test by test on `33fa7cc`, not as a file that doesn't load.

## The approach

**Roles.** `colleague` (default), `interviewer`, `client`, `manager`. New `src/features/partner/roles.ts`: `ROLE_IDS`, `type RoleId`, `DEFAULT_ROLE = "colleague"`, `roleFrom(stored: unknown): RoleId` (anything unknown is the colleague) and `roleOf(session: Session): RoleId` (reads the row's `partnerRole`; a session saved before this job has none and reads as the colleague).

**Where it is picked.** In the partner setup on the practice screen, above the headphones question: a `fieldset` with the legend "Who Alex is today" and four radios (name `partner-role`). Each radio's name is its label; its one-line description is tied with `aria-describedby`. Under them one line: "In a role Alex can be firm, brisk or doubtful, as people on real calls are. Alex never comments on how you speak." The pick is saved as the partner's own setting `partner.role` (`getSetting("partner.role", "colleague")`, so `src/shared/settings.ts` is not touched) and read back when the setup opens. Start stays off until the role has loaded and headphones are confirmed; then `onReady({ partnerRole })`.

**How the room shows it.** A line at the top of the partner panel (`PartnerStrip`), `data-testid="partner-role"` with `data-role`: "Alex is interviewing you for a job." / "Alex is a client who needs convincing." / "Alex is your manager, asking for a status update." / "Alex is a colleague making small talk." Alex's tile keeps saying "practice partner": that text belongs to `src/features/room/`, where `room-pressure` is working (see Risks).

**The model.** `ROLE_PROMPTS: Record<RoleId, string>` in `model-brain.ts`; `SYSTEM_PROMPT` stays, byte for byte, as the colleague's. Each other prompt is a short persona plus one shared tail that keeps "one or two short sentences", the sentence "Never mention their speech, pauses, fillers or stammer unless they ask you to." and "Plain text only: it will be read aloud." (Appendix A; each under 600 characters). `BuiltInBrain` gets the role (`new BuiltInBrain(seed, role)`, `readonly role`), and `ModelBrain` reads the role from its built-in brain, so the prompt and the replacement lines can never be of two different roles. `toMessages(turns, role = "colleague")`. The reply limits (`clean.ts`: two sentences, 240 characters) and the swap are untouched code paths and apply to every role.

**How a test shows the role reached the model, whatever a 135M model says.** Two levels. A unit test with a fake generator reads the first message of the request (AC5). A browser test wraps `Worker.prototype.postMessage` in an init script and records the `generate` message the page really sends to the model's worker, then compares its system message with the interviewer's prompt (AC6). Neither looks at what the model answers, beyond the length limits `clean.ts` enforces.

**The built-in lines.** New `src/features/partner/role-lines.ts`: plain data for the three roles (Appendix B), 38 lines each: 4 openers, 8 questions, 3 topics with 3 follow-ups each, 6 pushbacks, 4 replies to a question of mine, 4 "say more" lines, 3 wrap-ups. `lines.ts` builds `LINE_SETS: Record<RoleId, { lines: Line[]; topicWords: Record<string, string[]> }>`; `LINES`, `TOPIC_WORDS` and `Topic` stay as the colleague's. Role line ids are `<role>-<topic or group>-<n>` (`interviewer-opener-1`, `client-price-2`); the colleague's ids don't change. `LineGroup` gains `"pushback"`; `Line.topic` becomes a `string`.

`nextLine(turns, seed, role = "colleague")` keeps today's order and adds one rule:
1. no turn of mine yet: an opener;
2. after twelve of my turns: a wrap-up;
3. my turn is a question: a reply that sets it aside and asks one back;
4. a very short turn (under four words): a "say more" line;
5. a topic word of the role in my turn: that topic's follow-up;
6. **new:** otherwise, when Alex's last line was not a pushback, a pushback on my answer; after a pushback, the next question;
7. the same last resorts as today (questions, "say more", any unused line that isn't an opener).

Nothing is said twice in a session (same `said` set as today). The colleague has no pushback lines, so rule 6 finds nothing and the colleague's picks are exactly today's; two seeded conversations recorded on the base pin that (task 2).

Two writing rules for the role lines, kept by AC4's test: they pass the same blaming-words check as screen text (`findBlamingWords`), and they never mention speech (`mentionsSpeech`) or remark on how I talk (`remarksOnDelivery`, new). Firmness comes from doubt and directness ("I'm not convinced. Can you be more specific?"), never from "bad" or "wrong". And the lines ask for more; they never remark on how long or short my turn was, because a short turn can be a block.

**The swap (Q2).** `speech-words.ts` gains `remarksOnDelivery(text)`: nervous, hesitate, mumble, tongue-tied, "spit it out", "speak up / clearly / slowly / faster / properly", "slow down", "hurry up", "calm down", "take a (deep) breath", "get the/your words out". `bringsUpSpeech(text, myTurn)` in `clean.ts` becomes: the reply mentions speech and my turn didn't talk about speech (as today), **or** the reply remarks on delivery and my turn neither talked about speech nor used such a remark itself. `mentionsSpeech` and `talksAboutSpeech` don't change, so a delivery word in my turn never unlocks a reply about my stammer. This is a guard: the builder loads `mutation-testing-discipline` for task 1.

**Does the session save its role?** Yes: `partnerRole` on the session row, through the setup options. The review's heading and the session list read "Partner chat (interviewer)", "(sceptical client)" or "(manager)"; a colleague session and every older session read "Partner chat" as now. Progress is left alone (it has no per-kind view today).

**Tone.** Screen text (role labels, descriptions, the note, the room line, the review labels) goes in the two `copy.ts` files, so the existing tone test (`AC21 about note says practice support and suggests a speech therapist`) checks it. Alex's spoken lines stay out of `copy.ts`, as the friendly ones do, and get their own check (AC4).

**Not included.** A role name on Alex's tile; a role picker in Settings; a per-role view in Progress; a rule that reacts to a long turn (the manager's "keep it short" is in the wording only); the 1.7B model on this Mac.

## Files

New: `src/features/partner/roles.ts`, `src/features/partner/role-lines.ts`, `tests/unit/partner/role-lines.test.ts`, `tests/unit/partner/role-model.test.ts`, `tests/unit/partner/role-id.test.ts`, `tests/e2e/partner-roles.spec.ts`.

Changed in `src/features/partner/`: `lines.ts`, `built-in.ts`, `model-brain.ts`, `speech-words.ts`, `clean.ts`, `copy.ts`, `PartnerSetup.tsx`, `PartnerStrip.tsx`, `partner-session.ts`, `partner.css`, `feature.ts` (its top comment only).

Changed outside it: `src/features/review/copy.ts`, `src/features/review/ReviewPage.tsx`, `src/features/review/SessionsPage.tsx`, `tests/unit/review/copy.test.ts` (one added test), `README.md`, and the untracked `CLAUDE.md`.

Not touched: `src/shared/*`, `src/app/*`, `src/features/room/*`, `conversation.ts`, `model-client.ts`, `model-worker.ts`, `pick.ts`, `turns.ts`, `PartnerSettings.tsx`, `package.json`.

## Acceptance criteria (all proposed; Justin gave none)

Every agent-run test below fails on `33fa7cc`. The browser tests fail on their own first assertion, the role radio, which the base doesn't have. Browser tests end with a screenshot in `test-results/ac/`; unit tests end with a terminal capture there (`test-results/ac/alex-roles-AC<n>.txt`).

- AC1 (proposed): Given the practice screen with "Practice partner" chosen, the setup offers four roles for Alex in this order: Friendly colleague, Interviewer, Sceptical client, Manager, each with a one-line description, plus the line that Alex never comments on how I speak; on a fresh profile Friendly colleague is chosen; after I pick Sceptical client and reload, Sceptical client is still chosen; Start stays off until headphones are confirmed. Test: `alex-roles AC1 partner setup offers four roles and remembers the one I picked` (`tests/e2e/partner-roles.spec.ts`).
- AC2 (proposed): Given built-in questions and, in turn, each of Interviewer, Sceptical client and Manager, the partner panel names the role, Alex opens with one of that role's openers (not a friendly one), and after my turn and Done Alex answers with another line of that role, both shown as captions, read aloud by the local voice and saved with the session as built-in turns. Test: `alex-roles AC2 each role on built-in questions opens and answers from its own lines` (`tests/e2e/partner-roles.spec.ts`).
- AC3 (proposed): For each of the three roles, with built-in questions: Alex opens with one of the role's openers; an ordinary answer of mine gets a pushback, and my answer to a pushback gets the next question; a topic word of the role gets that topic's follow-up; a question from me gets a reply that ends with a question; a turn under four words gets a "say more" line; after twelve of my turns Alex wraps up; no line is said twice in a session of fourteen turns of any one kind; and the friendly colleague's seeded picks are what they were on the base. Test: `alex-roles AC3 built-in lines of each role follow the order of a call and never repeat` (`tests/unit/partner/role-lines.test.ts`).
- AC4 (proposed): Each of the three roles has at least 4 openers, 8 questions, 6 pushbacks, 3 topics with 3 follow-ups each, 4 replies to a question, 4 "say more" lines and 3 wrap-ups; and no line of any role, the friendly one included, uses a blaming word, mentions speech, remarks on how I talk, is longer than 240 characters or shares its text or id with another line; no line of the three new roles has more than two sentences. Test: `alex-roles AC4 no role line blames me or brings up how I speak` (`tests/unit/partner/role-lines.test.ts`).
- AC5 (proposed): Given the local model and each of the four roles, the request to the model starts with that role's system prompt: four different prompts, the colleague's unchanged, each under 600 characters and each keeping "one or two short sentences", the sentence "Never mention their speech, pauses, fillers or stammer unless they ask you to." and "Plain text only"; the request still holds only the last eight turns and the same generation options; in every role a three-sentence reply is cut to two sentences and 240 characters, and a reply that mentions my stammer is never shown and is replaced by a built-in line of that same role. Test: `alex-roles AC5 the model gets the prompt of the chosen role and replies keep their limits` (`tests/unit/partner/role-model.test.ts`).
- AC6 (proposed): Given the Interviewer role and a local model chosen in Settings (the tests' 135M model), the message the page sends to the model's worker after my turn carries the interviewer's prompt as its system message, then Alex's opener and my turn, with at most 60 new tokens; and whatever the model says, Alex's reply on screen is at most 240 characters. Test: `alex-roles AC6 the interviewer prompt is what the page sends to the local model` (`tests/e2e/partner-roles.spec.ts`).
- AC7 (proposed): Given a partner session held as Manager and ended, the saved session row holds `partnerRole: "manager"`, and the review's heading and the session list both read "Partner chat (manager)". Test: `alex-roles AC7 a partner session saves its role and the review names it` (`tests/e2e/partner-roles.spec.ts`).
- AC8 (proposed): In every role, a model reply that remarks on how I talk ("You seem nervous", "Spit it out", "Speak up", "Slow down a little", "Take a deep breath", "Don't hesitate") is never shown, not even while it streams, and a built-in line takes its place, unless my own turn talked about my speech or used such a remark; and a delivery remark in my turn does not let a reply about my stammer through. Test: `alex-roles AC8 a reply that comments on how I speak is swapped in every role` (`tests/unit/partner/role-model.test.ts`).
- AC9 (proposed) (live): Justin runs one built-in session in each of the three roles on his Mac (Settings: "Always use built-in questions") and each one feels like being judged by that person: firm, digging in, never rude, and never a word about how he speaks.
- AC10 (proposed) (live): With the 1.7B model downloaded (`npm run models:partner`, 1.11 GB, Justin's choice), Justin runs one session as Interviewer or Sceptical client and the model stays in the role for at least five turns without commenting on his speech.

## Tasks (test first, one commit each; personal identity, no Co-Authored-By, `CLAUDE.md` never staged)

On this Mac there is no `systemd-run`: run the commands bare. Browser runs use `SPEAK_COACH_PORT=4181 SPEAK_COACH_CACHE_DIR=$HOME/.cache/speak-coach-alex-roles-<role>`. Unit: `npx vitest run <file> -t "<name>"`. Browser: `npx playwright test tests/e2e/partner-roles.spec.ts -g "<name>"`.

0. **Baseline, no commit.** In the story's worktree: if `~/.cache/speak-coach/models/HuggingFaceTB/SmolLM2-135M-Instruct` is missing, run `npm run models:test` (137 MB; never `models:partner`). Record `npm test` (expected 50 files, 212 tests passing) and `npx playwright test tests/e2e/partner.spec.ts`. Stop and report if `AC18 practice partner answers from a model that runs on this machine` doesn't pass on the base here: the sixth criterion can't be proven on a Mac where the 135M model doesn't load.
1. **The swap (the eighth criterion; a guard, load `mutation-testing-discipline`).** Write the test in `tests/unit/partner/role-model.test.ts` with the fake generator of `tests/unit/partner/model-brain.test.ts` (copy `fakeGenerator`; import only `built-in`, `model-brain`, `clean`, `speech-words`). Red: `bringsUpSpeech("You seem nervous.", "I had a good week.")` is false on the base. Then `remarksOnDelivery` in `speech-words.ts` and the new `bringsUpSpeech` in `clean.ts` as described above. Keep `tests/unit/partner/clean.test.ts` and `model-brain.test.ts` green, unchanged. Hand-made breaks to run: drop one alternative from the pattern; drop the "my turn used such a remark" clause; let a delivery word in my turn unlock a stammer reply. Commit: `feat(partner): swap a reply that remarks on how I talk`.
2. **Role lines and the picker (the third and fourth criteria).** First add to `tests/unit/partner/role-lines.test.ts` a pin that starts green: with `mine = ["I had a nice weekend with my family.", "Fine.", "How about you?", "The project is going well and we shipped it.", "I spent some time reading a long book."]`, `nextLine` gives for seed `pin-1` the ids `opener-2, weekend-3, more-6, answer-2, project-3, general-1` and for `pin-2` `opener-5, weekend-2, more-6, answer-3, project-4, general-2` (recorded on `33fa7cc`). Then the two named tests (red: `nextLine([], seed, "interviewer").id` doesn't start with `interviewer-`; `LINE_SETS` is undefined). Then `roles.ts`, `role-lines.ts` with Appendix B word for word, `LINE_SETS` in `lines.ts`, the role in `nextLine`, `topicsIn(text, topicWords = TOPIC_WORDS)` and `BuiltInBrain(seed, role = "colleague")`. `tests/unit/partner/role-id.test.ts`: `roleFrom` and `roleOf` (unknown, missing, each id). `tests/unit/partner/built-in.test.ts` stays green, unchanged. Commit: `feat(partner): built-in lines for an interviewer, a client and a manager`.
3. **A prompt per role (the fifth criterion).** Test in `role-model.test.ts` (red: with `new BuiltInBrain("s", "interviewer")` the first message is still the colleague's prompt; `ROLE_PROMPTS` is undefined). Then `ROLE_PROMPTS` (Appendix A), `SYSTEM_PROMPT = ROLE_PROMPTS.colleague` with its text unchanged, `toMessages(turns, role)`, and `ModelBrain` reading `this.builtIn.role`. Commit: `feat(partner): a system prompt per role`.
4. **Picking the role, and the room (the first, second and sixth criteria).** Write the three browser tests in `tests/e2e/partner-roles.spec.ts` first. It has its own copies of `acShot`, `sessionTurns`, `spokenLocally` and a `startPartnerAs(page, roleLabel, settings)`: go to `#/practice`, expect `kind-partner`, `closeFirstRunNote`, seed the settings, click `kind-partner`, **then first** `expect(page.getByRole("radio", { name: roleLabel, exact: true })).toBeVisible()` (this is where the base fails), check it, confirm headphones, Start, `skipNervousQuestion`, expect the room. Role lines and prompts are imported with `await import(...)` only after that first assertion. For the sixth criterion, before `goto`: `await page.context().addInitScript(() => { const send = Worker.prototype.postMessage; (window as any).__toModel = []; Worker.prototype.postMessage = function (this: Worker, msg: any, ...rest: any[]) { if (msg && msg.type === "generate" && Array.isArray(msg.messages)) (window as any).__toModel.push(JSON.parse(JSON.stringify(msg))); return (send as any).call(this, msg, ...rest); }; })`, the settings `{ "partner.model": { id: "HuggingFaceTB/SmolLM2-135M-Instruct", dtype: "q8", device: "wasm" }, "rules.endOfTurnS": 0 }`, `test.setTimeout(150_000)`, wait for the note "Local model", my caption, Space, then poll `__toModel` for one message. Screenshots: `alex-roles-AC1-setup.png`, `alex-roles-AC2-<role>.png` (three), `alex-roles-AC6-interviewer-model.png`. Then: the copy in `copy.ts` (Appendix C), `PartnerSetup.tsx` (the fieldset; role from `getSetting`, saved with `setSetting`; `onReady({ partnerRole })` once the role has loaded and headphones are confirmed), `partner-session.ts` (`const role = roleOf(session); new BuiltInBrain(session.id, role)`), `PartnerStrip.tsx` (the role line), `partner.css`. Commit: `feat(partner): pick who Alex is before the session`.
5. **The review names the role (the seventh criterion).** Browser test first (Manager, built-in questions, one turn, `end-session`, `skipNervousQuestion`, wait for the status "Session saved.", read the row with `dbAll(page, "sessions")`, then the review heading and `#/sessions`; screenshot `alex-roles-AC7-review.png`). Then in `review/copy.ts` an exported `PARTNER_ROLE_LABEL = { interviewer: "interviewer", client: "sceptical client", manager: "manager" }` and `sessionLabel(session)` ("Partner chat (manager)"; the plain `KIND_LABEL` for any other kind, the colleague, a missing or unknown role; look the role up with `Object.hasOwn`), used at `ReviewPage.tsx:216` and `SessionsPage.tsx:14`. One added unit test in `tests/unit/review/copy.test.ts`. Commit: `feat(review): name the partner's role`.
6. **Gates.** `npm run check`, `npm test`, then the whole browser suite (`npm run e2e` with the port and cache above). Expected: the base tallies plus the new tests, nothing else changed. Save the unit captures to `test-results/ac/` and copy all eight captures and screenshots to `~/.hermes/plans/speak-coach/evidence/alex-roles/`.
7. **Docs & records.** README ("The practice partner": the four roles, where they are picked, the per-role prompt and lines, the wider swap; line 15's "makes small talk like a colleague"), the untracked `CLAUDE.md` (settings: `partner.role`; ports: alex-roles 4181; "a partner session's row can hold `partnerRole`"), `feature.ts`'s top comment, and the plan copy in the evidence folder. Commit: `docs: Alex's roles`.

## Risks

- **Overlap with `room-pressure`.** This job writes nothing in `src/features/room/`, `src/app/` or `src/shared/`. Possible meeting points: `src/features/review/copy.ts`, `ReviewPage.tsx` and `SessionsPage.tsx` (if that job also labels sessions), the practice setup (if it adds its own options through `onReady`, both jobs' fields land on the same session row: different names, no clash), `README.md` and `CLAUDE.md`. Whichever job finishes second rebases; these are one-line edits.
- **Size.** About eleven source files in the partner folder plus three in review, and four product choices with defaults. That is more than Mini's "1 to 3 source files": the builder's brief should lift Mini's three-file stop for this job, or the job runs as Full. Risk is low either way: no database change, no package, no shared file, and the colleague's path is pinned.
- **The 135M model on this Mac.** Not installed; task 0 downloads it. If it doesn't load in headless Chrome here, the sixth criterion can't be proven on this Mac (the fifth still proves the prompt at the brain).
- **A small model in a firm role.** The 135M and 1.7B models may drift out of role or go soft. The limits and the swap don't depend on the model behaving; whether it *feels* like an interviewer is AC10, Justin's to judge.
- **The word "blocking".** The manager asks "What is blocking you?", as the request says. In this app "block" also names a stammering block. It is a work idiom here and isn't on the swap list.
- **The swap's wider list** will now and then replace a harmless reply ("we should hurry up the release") with a built-in line. That costs one canned line, nothing else.

## Appendix A: the prompts (exact text)

Colleague, unchanged: the present `SYSTEM_PROMPT`.

Shared tail of the three new prompts:

```text
Reply in one or two short sentences and end with one question. Be firm and businesslike but polite, never rude. Never mention their speech, pauses, fillers or stammer unless they ask you to. Plain text only: it will be read aloud.
```

Each new prompt is its persona, one space, then the tail:

```text
interviewer | You are Alex, a job interviewer on a video call with the user, a candidate who is practising for interviews. Stay in that role: ask one interview question at a time, such as why they want the job or why you should hire them, and when an answer is vague, ask for a concrete example.
client | You are Alex, a sceptical client on a video call with the user, who is presenting their work or offer to you. Stay in that role: you are not convinced yet, so question what they say, push back on vague claims and ask for specifics such as cost, dates and proof.
manager | You are Alex, the user's manager on a video call, asking for a status update. Stay in that role: you are short of time, so ask what is done, what comes next and what is blocking them, and ask for the short version when an answer is long.
```

## Appendix B: the built-in lines (exact text; `role | group | line`)

Groups: `opener`, `general` (the questions), `followUp:<topic>`, `pushback`, `answer` (my turn was a question), `more` (my turn was very short), `wrapUp`.

```text
interviewer | opener | Hello, thanks for coming in. Let's begin: tell me about yourself.
interviewer | opener | Good morning, I'm Alex and I lead this interview. To start, could you walk me through your background?
interviewer | opener | Hi, thanks for making the time. Tell me a little about yourself and why you applied.
interviewer | opener | Hello, let's get started. Who are you, and what brings you to this role?
interviewer | general | Why should we hire you for this role?
interviewer | general | What would you say is your greatest strength? Give me an example of it at work.
interviewer | general | Tell me about a time something did not go to plan. What did you do?
interviewer | general | Why do you want to work here, and not somewhere else?
interviewer | general | Where do you see yourself in three years?
interviewer | general | What is the hardest problem you have solved? Walk me through it.
interviewer | general | What would your last manager say you need to improve?
interviewer | general | What makes you different from the other candidates?
interviewer | followUp:experience | You mentioned your experience. Which part of it matters most for this job?
interviewer | followUp:experience | What did you learn in your last position that you would bring here?
interviewer | followUp:experience | Why did you leave, or why do you want to leave, your last position?
interviewer | followUp:team | Tell me about a disagreement in a team. How did you handle it?
interviewer | followUp:team | What part do you usually take in a team?
interviewer | followUp:team | How would your colleagues describe working with you?
interviewer | followUp:project | What exactly was your own part in that project?
interviewer | followUp:project | How did you measure whether that project worked?
interviewer | followUp:project | What would you do differently if you started that project again?
interviewer | pushback | That is quite general. Can you give me a concrete example?
interviewer | pushback | I'd like more detail. What exactly did you do yourself?
interviewer | pushback | Many candidates say that. What makes it true for you?
interviewer | pushback | I'm not fully convinced yet. What result can you point to?
interviewer | pushback | Go one step deeper. Why did you choose that approach?
interviewer | pushback | And what was the outcome, in numbers if you have them?
interviewer | answer | Let's come back to that at the end. First, what are you most proud of in your work?
interviewer | answer | I'll pick that up once we are through my list. For now, what do you know about this role?
interviewer | answer | We will get to that. The team is small and moves fast, so how do you work under pressure?
interviewer | answer | We can cover that later. Tell me first, what kind of work gives you energy?
interviewer | more | I'd like a fuller answer, please. Go on.
interviewer | more | Could you expand on that? I'd like to understand it properly.
interviewer | more | What else should I know about that?
interviewer | more | Say more about that, please. An example would help.
interviewer | wrapUp | That is all from my side. Thank you for your time, and we will be in touch.
interviewer | wrapUp | We are out of time. Thanks for coming in today, and you will hear from us soon.
interviewer | wrapUp | I have what I need for now. Thank you, and have a good rest of your day.
client | opener | Hello, thanks for joining. I have read your proposal and I am not sure yet: why should we choose you?
client | opener | Hi, I only have a few minutes. What exactly are you offering us?
client | opener | Good afternoon. Before we go on, tell me in plain words what we would get for our money.
client | opener | Hello. We already have a supplier we like, so what would make us switch to you?
client | general | What happens if you miss the date you promised?
client | general | Another company quoted us less. Why are you worth more?
client | general | How do I know this will work for a business like ours?
client | general | What is the biggest risk here, and how do you handle it?
client | general | Who else have you done this for, and how did it go?
client | general | What do you need from my side, and how much of my time?
client | general | What would the first month with you look like?
client | general | If we are not happy after three months, what then?
client | followUp:price | That price is higher than I expected. What exactly is in it?
client | followUp:price | Where could we cut the cost without losing what matters?
client | followUp:price | What would I get for half that budget?
client | followUp:timeline | That timeline sounds optimistic. What is it based on?
client | followUp:timeline | What could push that date back, and what would you do then?
client | followUp:timeline | Can it be done sooner? What would that take?
client | followUp:proof | Those are your numbers. Can I talk to one of those clients myself?
client | followUp:proof | How do I know those results would be the same for us?
client | followUp:proof | Which of those examples is closest to our situation?
client | pushback | I'm not convinced. Can you be more specific?
client | pushback | That sounds good on paper. What does it look like in practice?
client | pushback | I have heard that before from others. What is different with you?
client | pushback | I'm still missing a direct answer. What is it, in one sentence?
client | pushback | What makes you so sure about that?
client | pushback | Give me one concrete figure I can take back to my team.
client | answer | I'll come to that. First, what does this cost us in total?
client | answer | Leave that with me for now. We have a fixed budget, so what would you cut first?
client | answer | That depends on what you tell me today. What is your strongest argument?
client | answer | We can discuss that once I trust the plan. Who would actually do the work?
client | more | I need more than that. What do you mean exactly?
client | more | Please walk me through that. What would actually happen?
client | more | Go on. I'd like the details.
client | more | Can you explain that more fully?
client | wrapUp | I need to think this over. Thank you for your time today.
client | wrapUp | That is all I have time for. Send me the details in writing and I will get back to you.
client | wrapUp | Thanks. I will discuss it with my team and let you know.
manager | opener | Hi, quick check-in. Where are we with your work this week?
manager | opener | Morning. I have ten minutes, so give me your status in a few sentences.
manager | opener | Hello, I have to report upwards this afternoon. What is done and what is not?
manager | opener | Hi, let's keep this short. What is the status of your main task?
manager | general | What is blocking you right now?
manager | general | What did you finish since we last spoke?
manager | general | What is the one thing you will get done by Friday?
manager | general | Is anything at risk that I should know about?
manager | general | What do you need from me to move faster?
manager | general | If you had to drop one task this week, which would it be?
manager | general | Who are you waiting on, and have you chased them?
manager | general | How confident are you in that plan, from one to ten?
manager | followUp:blocker | How long has that been blocking you, and who can unblock it?
manager | followUp:blocker | What have you tried so far to get past it?
manager | followUp:blocker | What is your plan if it is still stuck tomorrow?
manager | followUp:deadline | Will you make that deadline? Yes or no, and why?
manager | followUp:deadline | What would have to go right for you to hit that date?
manager | followUp:deadline | If the date slips, when will I hear about it?
manager | followUp:progress | Good. What is left before it is really finished?
manager | followUp:progress | How do you know it works? Who has checked it?
manager | followUp:progress | What comes straight after that?
manager | pushback | Give me the headline in one sentence.
manager | pushback | That is the detail. What does it mean for the deadline?
manager | pushback | I need a date, not a feeling. When will it be done?
manager | pushback | So is it on track or not?
manager | pushback | What exactly do you mean by nearly done?
manager | pushback | And what are you doing about it today?
manager | answer | Let's park that for now. What is your top priority today?
manager | answer | Not this week, I think. What can you do without it?
manager | answer | I'll check and come back to you. Meanwhile, what is next on your list?
manager | answer | That is one for the planning meeting. For today, what is still open?
manager | more | I need a bit more than that. What is the current state?
manager | more | Go on. What does that mean in practice?
manager | more | Give me the details I would need to explain it to someone else.
manager | more | And then? What happens next?
manager | wrapUp | Okay, that is clear. Send me a short written update by the end of the day.
manager | wrapUp | Thanks, I have what I need. Let me know the moment anything changes.
manager | wrapUp | Good. Keep me posted, and shout early if that date moves.
```

Topic words (whole words, any case; `role | topic | words`):

```text
interviewer | experience | experience experienced worked years career background previous company companies job jobs studied degree university
interviewer | team | team teams teammate teammates colleague colleagues coworker coworkers manager managers people lead led leading
interviewer | project | project projects built build building launched launch shipped product feature features system app website code
client | price | price prices pricing cost costs budget expensive cheap cheaper money pay fee fees discount quote
client | timeline | deadline deadlines timeline weeks months schedule delivery deliver date late launch soon
client | proof | results result numbers data customers clients case example examples evidence proof reference references study
manager | blocker | blocked blocker blockers blocking stuck waiting depends dependency issue issues problem problems bug bugs
manager | deadline | deadline deadlines due friday monday tomorrow week late schedule estimate date sprint
manager | progress | done finished progress started testing review merged shipped released working built wrote
```

## Appendix C: the screen text (in `src/features/partner/copy.ts`, under `PARTNER`)

```text
intro        | Alex is your practice partner on the call. Choose who Alex is today, answer in your own words, then press Done or Space.
roleLegend   | Who Alex is today
roleNote     | In a role Alex can be firm, brisk or doubtful, as people on real calls are. Alex never comments on how you speak.
colleague    | Friendly colleague | Small talk, like the start of a call. | Alex is a colleague making small talk.
interviewer  | Interviewer | A job interview, with questions that dig into your answers. | Alex is interviewing you for a job.
client       | Sceptical client | A client who doubts you, pushes back and wants specifics. | Alex is a client who needs convincing.
manager      | Manager | A status update: short answers, and what is blocking you. | Alex is your manager, asking for a status update.
```

(Per role: label, description on the setup, the line in the room.)

## Other things found (not fixed, not folded in)

- Low. `isQuestion` treats any turn that starts with What, How, Is, Do, Can and the like as a question (`src/features/partner/built-in.ts:16,24`), so "What I did at the weekend was…" gets an "answer" line such as "Pretty good, thanks for asking." Read in the code, not run. The role "answer" lines are written to still make sense when that happens.
- Info. Alex's tile caption is never set: `alex.caption` is created at `src/features/partner/partner-session.ts:26` and no code writes it, so `CallStage`'s `tile-caption` never shows for Alex. May be by design (the panel shows the captions).
- Info. README says "about 60 call-style lines"; `LINES` holds 66. The docs task rewrites that sentence anyway.
