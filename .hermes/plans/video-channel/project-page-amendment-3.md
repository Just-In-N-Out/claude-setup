# Project page, amendment 3: today's state, a check that follows the proof, and three kinds of details

Planner, 2026-12-23, updated the same evening after the first sign-in of the upload tool. Read at commit `600c4f8` of `/home/justin/video-channel/site`. Changes `project-page.md` and amendments 1 and 2; where they differ, this file wins.
It lists all fifteen criteria in full, so **this file alone is the plan to approve**. Nothing here is deployed, signed in to, uploaded or posted.

## Questions for Justin
1. **Keep the headline "We build it. It falls. We fix it. It falls again."?** It is the channel's line and fits the igloo, not every video. Recommended: keep. The build keeps it.
2. **May the page show four frames of the igloo version he has not said yes to?** Recommended: yes, the page says so plainly. The build keeps them.
3. **Was it he who chose the account and allowed access on his screen at 8:19 PM, and is it the account of the channel?** The record says that neither is confirmed. The page therefore says
   "a real account", not "the owner's account". If it was not he, access should be removed in that Google account and the record gets its line.
4. **May the homepage go online before the two legal pages are finished?** Recommended: no. `check` says NOT READY until they are.
5. **Which Vercel plan?** Vercel allows its free Hobby plan only for personal or non-commercial use, and the channel is meant to earn money. Whether this page counts is not settled (researcher's
   file, section 7). To decide before he imports the folder.

The privacy and terms details he has to settle come from the researcher's file (part C), not from here.

## What is wrong today
`node tools/site.mjs check` on 23 December names two reasons that no page text can clear, because the tool expects one fixed state (finding R3-2, `tools/site.mjs:246-249`):
"it says that the film still needs fixes, but review-5 no longer asks for changes" and "its code has reached the main folder". The homepage is also wrong: the owner has judged the film,
and the upload tool is no longer "being built".

## Part A: the homepage

### The state table
"Newest film" is the highest `videos/001-igloo/out/final-<n>.mp4`; "newest review" the highest `evidence/igloo-v2/review-<n>/` with a `report.md`.

| Proof | Label of "The first video: an igloo" | The one state sentence on the page |
|---|---|---|
| No word of the owner on this film; its newest review asks for changes | Being built | Its picture is still being changed, and it has not been posted. |
| No word of the owner on this film; its newest review says "Ready: nothing left to fix" | Being built | The picture work is done. The owner still has to say yes to it, and it has not been posted. |
| The owner's last word on this film is "not approved" (**true today**) | Not released | The owner has not said yes to this version, and it has not been posted. |
| The owner's last word on this film is "approved" | Finished | It is finished, and it has not been posted. |

The upload tool has its own record, `evidence/youtube-uploader/sign-in.md`. Its last line that starts with `State today: **` decides. The page carries one sentence on the connection and one on uploads:

| Words in the last `State today: **...**` | Label of "A YouTube upload tool" | On the connection | On uploads |
|---|---|---|---|
| connected to a real Google account, has uploaded nothing. (**true today**) | Built, nothing uploaded | It is built, and it has been signed in to a real account with one permission only, the one for uploading videos. | Uploads have only been tried against a made-up YouTube on the owner's computer, and nothing has been uploaded for real. |
| not connected, has uploaded nothing. | Built, not connected | It is built, but it is not connected to a real account. | the same |
| connected to a real Google account, has uploaded one private test clip, nothing public. (**may come this week**) | Built, nothing public | as in the first row | It has uploaded one private test clip, and nothing public. |
| not connected, has uploaded one private test clip, nothing public. | Built, not connected | as in the second row | as in the third row |

- **How the main session writes the record:** a dated line on what happened, then a new last line `State today: **<exactly the words of one row>**`. Undoing the sign-in is such an entry too, and leads back to
  "Built, not connected". A line added after the last `State today` line without a new one, other words, or a missing record is a fault: nobody can tell.
- **The test clip** is proved by an entry in the same record: the date, that `upload` ended with the visibility PRIVATE, and Justin's word that YouTube Studio shows the clip as private. Without his word the
  row does not change. No link, video id, channel name or address, in the record or anywhere else.
- "Has been signed in" is in the past on purpose: this sign-in ends by itself on 30 December (the Google project is in Testing), and the sentence stays true then.
- The homepage does not name Google: the test for AC3 forbids the word there. The record's account and channel are never on a page, in a test or in the tool.
- `tools/youtube.py` has to be in the main folder; without it nothing proves the row.

- **One record of his word: `evidence/igloo-v2/owner-review.md`.** This replaces `owner-yes.md` of amendment 2. A block starts with a line `Film: ` that holds the path and the SHA-256, and ends
  with `Verdict: **approved.**` or `Verdict: **not approved.**`. The last block for the SHA-256 of the newest film counts. Only the main session writes it, only after he has spoken, by adding a
  block at the end. A verdict that cannot be read is a fault, never a yes.
- A later yes, a newer film or a newer review therefore gives NOT READY until the page carries the new row. Updating the page is enough; the tool stays as it is.
- The page carries exactly one state sentence. A second one from another row is a fault too.
- The row "code only in its own folder" of amendment 2 is dropped: the code is merged.
- The first public video is outside these rows and needs its own amendment. Its words in the record fit no row, so `check` says NOT READY.

### The second video
**The page does not mention it.** Nothing of it is finished, and any sentence about it would be wrong within days. Three general sentences change instead, so that they stay true whatever it becomes:
- "The idea for each one: ..." now speaks only about the first video, plus "Other videos can tell a different kind of story."
- "How it is made" becomes "How the igloo video was made", in the past, without a label. "No samples or loops from anyone" is proved for the igloo only; the sound tools for the next video may
  use licensed samples.
- The entry "The finished igloo video" goes: it said the state a second time.

Never on the page: the owner's remarks, the name or method of the private document `marcskill.md`, its author, a date or a result to come. "Approved" is a forbidden word in the test for AC3,
so the page says "said yes".

### The new text, ready to paste into `public/index.html`
Everything not listed stays. In the list at the end each line names the proof for `tests/claims.json`.

1. Intro, first paragraph:
```html
        <p>FallForge 3D is a project that makes short 3D animations. The first one builds something simple, lets it fail, fixes it, and names the real thing at the end. Other videos can tell a different kind of story.</p>
```
2. Igloo, label and first paragraph:
```html
        <h2>The first video: an igloo</h2>
        <p class="state">Not released</p>
      </div>
      <p>A complete version exists, about 70 seconds long and upright for phones, in a clean animated look. The owner has not said yes to this version, and it has not been posted. These four frames are from that version.</p>
```
3. The heading block of "How it is made" (heading and label) becomes one line, and the paragraph under the list changes. The four list entries stay word for word:
```html
      <h2>How the igloo video was made</h2>
```
```html
      <p>The voice, the pictures and the sound were made on one computer. AI agents made the script, the 3D scenes and the sound. The owner decides what gets made.</p>
```
4. The whole last section, instead of "What is not there yet":
```html
    <section>
      <h2>Posting</h2>
      <ul class="blocks" role="list">
        <li class="built">
          <div class="heading">
            <h3>A YouTube upload tool</h3>
            <p class="state">Built, nothing uploaded</p>
          </div>
          <p>It is meant to upload a finished video to the owner's own channel, and only after the owner says yes to that video.</p>
          <p>It is built, and it has been signed in to a real account with one permission only, the one for uploading videos. Uploads have only been tried against a made-up YouTube on the owner's computer, and nothing has been uploaded for real.</p>
        </li>
      </ul>
      <p>There is no TikTok connection, and nothing is posted automatically.</p>
    </section>
```
5. Date line, with the day on which the page is changed and read again:
```html
    <p>State of the project on 23 December 2026.</p>
```
In `style.css`, `.blocks li.built` gets the dark card of `.blocks li.being-built` and its bottom margin, without the tilt.

| New sentence | Proof (file, words found there today) |
|---|---|
| The first one builds something simple ... | `CLAUDE.md` "build something, it fails, fix it, the fix breaks something else, name the real thing at the end."; `videos/001-igloo/script-v2.md` "This is an igloo." |
| Other videos can tell a different kind of story. | `CLAUDE.md` "No two videos from the same template." |
| Not released; The owner has not said yes ... | `evidence/igloo-v2/owner-review.md` "Verdict: **not approved.**" and "It has not been posted." |
| The first one, about an igloo, has not been posted yet. (description, unchanged) | the same file, "It has not been posted." instead of the old brief |
| The voice, the pictures and the sound were made on one computer. | `CLAUDE.md` "Cycles runs on the RTX 3060 Ti"; `videos/001-igloo/BRIEF.md` "nothing sent anywhere except normal downloads" |
| AI agents made the script, ... | as today: `BRIEF.md` and `PARTS.md` of the igloo |
| Posting; Built, nothing uploaded | `tools/youtube.py` "Uploads a finished video to YouTube, each one only after"; `evidence/youtube-uploader/sign-in.md` "**connected to a real Google account, has uploaded nothing.**" |
| It is built, and it has been signed in ... | `evidence/youtube-uploader/follow-ups.md` "Merged into local main on 2026-12-22 at 3459b68."; `sign-in.md` "ended with "Signed in and saved"" and "Permission asked for and shown on Google's page: only" |
| Uploads have only been tried ... | `evidence/youtube-uploader/live-run-1/report.md` "Nothing went to Google"; `sign-in.md` "Uploaded: nothing." |
| It is meant to upload ... (unchanged) | `tools/youtube.py` instead of `../video-channel-youtube/tools/youtube.py` |
| State of the project on ... | this file: "with the day on which the page is changed and read again" |

`evidence/` and `briefs/` lie in `../.hermes/plans/video-channel/`. In the claim list the states "not released", "finished", "built, nothing uploaded", "built, not connected" and "built, nothing public" are new, and claims that leave the page leave the list.

**Unchanged sentences, checked again:** the length, shape and look (`final-5.mp4`, same SHA-256 as in `tests/images.json`; review 5), all four frames, captions and alt texts (same film; the
captions are lines of its script), "with no samples or loops from anyone" (`licences.md`, true of the igloo, now under the igloo's heading), sources, thought experiment, Inuit builders, no
TikTok connection, nothing posted automatically, font credit. The page may still say that the frames are from that version. I compared texts and hashes and did not look at the pictures again.

## Part B: `check` follows the proof
Tried on a copy in a scratch folder against the real project: with the new text the state faults are gone, and another film, a missing tool or a second state sentence is named.
Tried with a made-up record: no; yes after no; no after yes; a yes for another film; an unreadable verdict; no record. All gave the right row. The site's own tests were not run.
Put this above `outOfDate()` in `tools/site.mjs`:
```js
// The one sentence and label that fit each state of the work. The homepage carries exactly one of each group.
export const FILM_STATES = {
  changes: { label: 'Being built', says: 'Its picture is still being changed, and it has not been posted.' },
  waiting: { label: 'Being built', says: 'The picture work is done. The owner still has to say yes to it, and it has not been posted.' },
  refused: { label: 'Not released', says: 'The owner has not said yes to this version, and it has not been posted.' },
  finished: { label: 'Finished', says: 'It is finished, and it has not been posted.' },
};
const SIGNED_IN = 'It is built, and it has been signed in to a real account with one permission only, the one for uploading videos.';
const NOT_CONNECTED = 'It is built, but it is not connected to a real account.';
const NO_UPLOAD = 'Uploads have only been tried against a made-up YouTube on the owner\'s computer, and nothing has been uploaded for real.';
const TEST_CLIP = 'It has uploaded one private test clip, and nothing public.';
// By the words in the last "State today: **...**" of the uploader's record.
export const UPLOADER_STATES = {
  'connected to a real Google account, has uploaded nothing.': { label: 'Built, nothing uploaded', says: `${SIGNED_IN} ${NO_UPLOAD}` },
  'not connected, has uploaded nothing.': { label: 'Built, not connected', says: `${NOT_CONNECTED} ${NO_UPLOAD}` },
  'connected to a real Google account, has uploaded one private test clip, nothing public.': { label: 'Built, nothing public', says: `${SIGNED_IN} ${TEST_CLIP}` },
  'not connected, has uploaded one private test clip, nothing public.': { label: 'Built, not connected', says: `${NOT_CONNECTED} ${TEST_CLIP}` },
};
const SIGN_IN = '../.hermes/plans/video-channel/evidence/youtube-uploader/sign-in.md';
const OWNER = `${REVIEWS}/owner-review.md`;

// The owner's last word on exactly this film: 'approved', 'not approved', null when he has not judged it, 'unreadable' when nobody can tell.
function ownerVerdict(sha) {
  if (!existsSync(join(PROJECT, OWNER))) return null;
  const block = readFileSync(join(PROJECT, OWNER), 'utf8').split(/^(?=Film: )/m).filter(part => part.startsWith('Film: ') && part.split('\n')[0].includes(sha)).at(-1);
  if (!block) return null;
  const last = block.match(/^Verdict:.*$/gm)?.at(-1) ?? '';
  return last.match(/^Verdict: \*\*(not approved|approved)\.\*\*/)?.[1] ?? 'unreadable';
}

// The row of UPLOADER_STATES that the record's last state line names; undefined when there is none, or when something was added below that line.
export function uploaderState() {
  if (!existsSync(join(PROJECT, 'tools/youtube.py')) || !existsSync(join(PROJECT, SIGN_IN))) return undefined;
  const last = readFileSync(join(PROJECT, SIGN_IN), 'utf8').trimEnd().split('\n').at(-1);
  return UPLOADER_STATES[last.match(/^State today: \*\*(.+?)\*\*/)?.[1]];
}

// Which row of FILM_STATES holds: his word on the newest film first, then its newest review. null when neither can be read.
export function filmState(sha, reportText) {
  const word = ownerVerdict(sha);
  if (word === 'approved') return 'finished';
  if (word === 'not approved') return 'refused';
  if (word === 'unreadable') return null;
  if (/\*\*Verdict: changes needed/.test(reportText)) return 'changes';
  return /^\*\*Ready: nothing left to fix\b/m.test(reportText) ? 'waiting' : null;
}

// What the homepage says about one thing: its label, and which of the given sentences are anywhere on the page.
function saidAbout(html, heading, rows) {
  const page = html.replace(/<!--[\s\S]*?-->/g, '');
  const [, label] = page.match(new RegExp(`<h[23]>${literal(heading)}</h[23]>\\s*<p class="state[^"]*">([^<]+)</p>`)) ?? [];
  const text = oneSpace(page.replace(/<[^>]+>/g, ' '));
  return { label, says: rows.filter(row => text.includes(row.says)) };
}
export function stateFaults(html, sha, reportText) {
  const found = [];
  const compare = (heading, rows, right, why) => {
    const { label, says } = saidAbout(html, heading, rows);
    if (label !== right.label) found.push(`"${heading}" is labelled "${label ?? 'nothing'}", but ${why}: the label is "${right.label}"`);
    if (says.length !== 1 || says[0] !== right) found.push(`"${heading}" does not say what the proof says. ${why}: "${right.says}"`);
  };
  const state = filmState(sha, reportText);
  if (!state) found.push(`nobody can tell the state of the newest film: look at the last "Verdict:" line in ${OWNER} and at the newest review`);
  else compare('The first video: an igloo', Object.values(FILM_STATES), FILM_STATES[state], { changes: 'the newest review asks for changes', waiting: 'the owner has not judged the newest film', refused: 'the owner did not say yes to the newest film', finished: 'the owner said yes to the newest film' }[state]);
  const uploader = uploaderState();
  if (!uploader) found.push(`nobody can tell the state of the upload tool: tools/youtube.py has to be there, and the last line of ${SIGN_IN} has to be a "State today: **...**" that the tool knows`);
  else {
    compare('A YouTube upload tool', Object.values(UPLOADER_STATES), uploader, 'its record says so');
    for (const old of [SIGNED_IN, NOT_CONNECTED, NO_UPLOAD, TEST_CLIP]) if (!uploader.says.includes(old) && saidAbout(html, '', [{ says: old }]).says.length) found.push(`the homepage still says "${old}"`);
  }
  return found;
}
```
In `outOfDate()` the lines from `const relied` to the check of `../video-channel-youtube` become:
```js
  const relied = new Set(claims.flatMap(c => c.proof.map(p => p.file)).filter(file => /\/review-\d+\/report\.md$/.test(file)));
  if (relied.size !== 1 || !relied.has(report)) add('state', `there is a newer review of the film, ${review}, than the one it was written from`);
  const page = existsSync(join(PUBLIC, 'index.html')) ? readFileSync(join(PUBLIC, 'index.html'), 'utf8') : '';
  const sha = newest ? createHash('sha256').update(readFileSync(join(PROJECT, newest))).digest('hex') : 'no film';
  for (const reason of stateFaults(page, sha, readFileSync(join(PROJECT, report), 'utf8'))) add('state', reason);
```
The filter in the first line matters: `owner-review.md` lies in the same folder as the reviews and would otherwise count as a second review. The date line is also compared with `OWNER`,
`SIGN_IN` and `tools/youtube.py`.

**The small findings of review 3, fix now?**

| Finding | Now? | How |
|---|---|---|
| R3-3 script, form or swapped picture gives READY | yes | `problems()` names `<script`, `<form`, `<iframe`, `<object`, `<embed`, `on...=` and `javascript:` in any HTML file; `check` compares each picture with its `sha256` in `tests/images.json` |
| R3-4 fixed sentences about the upload tool | yes | new wording plus proof, part C |
| R3-5 a typing mistake does not name the file | yes | the message starts with `legal/answers.json cannot be read:` |
| R3-6 marker behind the sentence, tab title | yes | the box words now come before the text, and a draft's title starts with "Draft: " |
| R3-7 empty folder, or `public/` is a link | yes | `readFolder` reports an empty folder like an unplanned file; `check` and `publish` refuse when `public/` is a link |
| R3-8 no way back after an answer is taken back | yes, as words only | `check` says: "To take the pages out: delete public/privacy.html and public/terms.html, and the line with class="legal-links" in public/index.html." No new command |

## Part C: the privacy and terms details
**Content:** only from `evidence/project-page/details-2026-12-23.md`, copied word for word; the builder adds none. Its recommended rewordings are taken over, so **20 of the 23 keys stay**:

| What | Keys |
|---|---|
| Checked fact (4) | `place`, `host_vercel`, `host_cookies` (the security-check sentence, moved under "What the hosting company collects"), `ai_sentence` |
| Proposal (14) | `host_logs`, `sharing`, `message_keeping`, `see_or_delete`, `children`, `privacy_laws`, `privacy_changes`, `terms_changes`, `not_a_guide`, `reuse`, `responsibility`, `law`, `public_name`, `no_partnership` |
| Still open (2) | `published_date`, `contact_email` |
| Key goes (3) | `web_address`: both pages use the researcher's sentences without an address. `texture_credit` and `other_sites`: not needed, listed with their proof under `leftOut` in the claim list |

- `public_name`: recommended "the owner of FallForge 3D", which names nobody; or he gives a name. `no_partnership`: recommended to leave out; choice b is the researcher's sentence. The old draft is not used.
- An alternative that would remove a whole section is no letter. If he wants it, it is a small template change.
- Terms: "The first one, about an igloo, takes ..." becomes "One of them, about an igloo, takes ...", because another video may be posted first.
- That Vercel is the host becomes true when he puts the page there. With another host this text has to go.

### `legal/answers.json`
Each detail keeps `kind` (now only `fact` or `decision`), `pages`, `question`, `mayBeLeftOut` and `answer`. `draft` and the kind `confirm` go. New, at most one of the two:
```json
"filled":   { "text": "...", "proof": [ { "file": "CLAUDE.md", "quote": "..." }, { "link": "https://...", "quote": "...", "read": "2026-12-23" } ] },
"proposal": { "text": "...", "promise": "what he would be promising", "alternatives": [ { "text": "..." }, { "text": "..." } ] }
```
- `answer` is Justin's alone: `"yes"` takes the recommended text, `"b"` or `"c"` takes that alternative, `"leave out"` works where allowed, and own words replace everything. Agents write only what he said.
- An empty `proposal.text` means "recommended: leave it out", allowed only with `mayBeLeftOut`.
- If the text of a proposal changes after his yes, the same edit sets `answer` back to null.
- A checked fact counts only while its proof holds: a file is there and still says the quote; a link has `https://`, the quoted words and the day it was read. `check` never opens a link and says
  "read on ..." beside it. His own answer goes before a checked fact.

### The rule for answers (closes R3-1)
Tried: every example of R3-1 stays open, and "You can ask us to delete your message at the address below." is accepted. Amendment 2 wanted the word "ask" refused anywhere, which would refuse that
sentence; now it counts only at the start. A wrong refusal is safe: it is shown with its reason, and he says it differently. `SHAPES` stays and gets a fault for each fact as today.
```js
const FULL_SENTENCES = /^\p{Lu}.*[.!?]$/su;
const UNDECIDED = /\b(tbd|tbc|todo|fixme|undecided|to be (decided|confirmed|done)|not (sure|decided|certain)|(do not|don'?t|dunno) know|no idea|let me think|have to think|think about it)\b|^(ask|check|maybe|perhaps|pending|not yet|later|soon|unknown|dunno|probably|i think|i guess)\b/i;
const answered = text => ({ state: 'answered', text });
const open = why => ({ state: 'open', why });

// What stands in a detail: { state, text } once it is settled ('answered' by the owner, 'checked' by a proof), else { state: 'proposed' | 'open', why }.
// `proofFault` looks a proof up and says what is wrong with it, or gives nothing.
export function settle(key, { answer, kind, filled, proposal, mayBeLeftOut }, proofFault) {
  if (filled && proposal) return open('it has both a checked fact and a proposal');
  const unsettled = why => proposal ? { state: 'proposed', why } : open(why);
  if (answer === null || answer === undefined) {
    if (!filled) return unsettled('no answer yet');
    const faults = filled.proof?.length ? filled.proof.map(proofFault).filter(Boolean) : ['it names no proof'];
    return faults.length ? open(`not a checked fact: ${faults[0]}`) : { state: 'checked', text: oneSpace(filled.text) };
  }
  if (typeof answer !== 'string') return unsettled('the answer is not text');
  const text = oneSpace(answer);
  const bare = text.toLowerCase().replace(/\.$/, '');
  if (!text) return unsettled('the answer is empty');
  if (bare === 'yes') return proposal ? answered(oneSpace(proposal.text)) : unsettled('"yes" needs a proposal to say yes to');
  if (/^[a-z]$/.test(bare)) {
    const choice = proposal?.alternatives?.[bare.charCodeAt(0) - 98]; // b is the first alternative
    return choice ? answered(oneSpace(choice.text)) : unsettled(`there is no choice "${text}"`);
  }
  if (bare === 'leave out') return mayBeLeftOut ? answered('') : unsettled('this one cannot be left out');
  if (/[[\]]|\{\{|\}\}/.test(text)) return unsettled('an answer with brackets counts as not decided');
  if (UNDECIDED.test(text)) return unsettled('the answer sounds undecided');
  if (/^(example|none|n\/a|no|ok|okay|x+|[^\p{L}\p{N}]+)$/iu.test(bare)) return unsettled('the answer is only a placeholder');
  if (/[@.]example\b|\bexample\.(com|org|net|edu)\b/i.test(text)) return unsettled('the answer is an example address');
  if (kind === 'decision' && !(FULL_SENTENCES.test(text) && text.split(' ').length >= 4)) return unsettled('own words must be full sentences: a capital, at least four words, a full stop');
  const [fits, fault] = SHAPES[key] ?? [() => true];
  return fits(text) ? answered(text) : unsettled(`the answer ${fault}`);
}
```
`readLegal()` takes `answered` and `checked` as settled; `open` in the rest of the tool means "not settled", so a proposal keeps `check` at NOT READY and makes `publish` refuse.

### What a draft page shows
The words stand **before** the text, inside the box, so that a phone reader and a screen reader meet them first. Colour is never the only sign.

| State | Text in the box | Border |
|---|---|---|
| Checked fact | `[Checked fact]` then the text | solid, thin |
| His own answer, while other details are open | `[Answered by the owner]` then the text | solid, thin |
| Proposal | `[Proposed, not decided: <question>]` then the recommended text, then a link "Other choices" to the list below | dotted |
| Still open | `[Still open: <question>]` and no text at all | dashed, orange |

- Classes `filled`, `proposed`, `open`. A recommendation to leave something out reads "Recommended: leave this sentence out."
- At the end of each draft page, in the preview only: **"Choices for the owner"**. For each proposal of that page: its key, the question, "A (recommended)", "B", "C", and what he would be
  promising. Above it: "Say the name and a letter, for example: sharing, A." The agent writes A as `"yes"`.
- Banner: "Draft, not in force. Nothing here is a promise yet. Each box says whether its text is a checked fact, a proposal or still open."
- "noindex" stays, the title starts with "Draft: ". A finished page has no banner, boxes, choices or bracketed words; `DRAFT_MARKS` knows the new classes.
- **No sentence is stated and doubted at once.** Fixed text in a template carries no marker and needs a proof; text without proof is a proposal or is not shown. So "The hosting company adds no cookie
  of its own." goes. What the page says about the host's cookies is what the researcher's file proves, or nothing.

### Fixed sentences get proofs too
`tests/claims.json` gets a list `legal`: every fixed sentence of both templates with its proof, in the form of the homepage's list. `check` compares those quotes as well.
The files in `docs/policy-drafts/` stay as they are and are no longer compared: their top line gets "Replaced on 2026-12-23 by site/legal/". Two sources for one text would drift apart.

**The upload tool on both pages.** The researcher's sentences are true in all four rows of the uploader's table, so they are the matching ones for each:
- Privacy: "The project has a separate tool for uploading videos to the owner's own YouTube channel. It runs on the owner's computer. It is not part of this page, and visitors cannot use it."
- Terms: "This page has no TikTok connection. The project has a tool for uploading videos to the owner's own YouTube channel. It is for the owner only, and visitors cannot use it."

They leave out the connection on purpose. A sentence on it would change with every sign-in, and each change of a finished policy needs a new date (`privacy_changes`). The proof is `tools/youtube.py` and
`docs/YOUTUBE-UPLOAD.md`. The test for AC10 also refuses "being built", "not finished", "not connected" and "never been connected" on both pages. This closes R3-4.

**What the tool keeps on the owner's computer: no sentence on the privacy page.** By `docs/YOUTUBE-UPLOAD.md` ("Private files") it keeps Google's app file, the owner's own login, and a list of his uploads. Nothing
in it comes from or is about a visitor. Not checked: if he ever enters this page at Google as the privacy policy of the app itself, Google may ask for more. That needs its own look first.

### What `check` prints, in this order
```
Settled: <n> of <all>
  <key>  <pages>  checked fact | owner's answer   "<the text as the reader will see it>"   <proof>
Proposed, waiting for the owner's yes: <n>
  <key>  <pages>  <question>
      yes: "<recommended>"
      b: "<alternative>"
Still open: <n>
  <key>  <pages>  <question>   (<why, when an answer was refused>)

The import folder: /home/justin/video-channel/site/public
  Clean: yes, only planned files, no private data, no draft text.        (or: Clean: no, <n> problems, then each)
  Legal pages: not in it yet, <n> details are not settled.               (or: not in it yet, run publish / in it and up to date / in it although details are not settled)
  Homepage: fits the proof.                                              (or: out of date, then each reason)

NOT READY
```
READY only with nothing proposed or open, "Clean: yes", "in it and up to date" and "fits the proof". Exit codes as today. The import folder stays `site/public/`: the homepage alone until all is settled,
then both pages through `publish`. "Clean: yes" with "NOT READY" below it is the expected result of this build.

### Notes for Justin, not changes
- The texture credit is gone because the last igloo version uses none of the Poly Haven pictures (`videos/001-igloo/licences.md`, last section). If a later video uses them, look again.
- `ai_sentence` and `not_a_guide` were written for the igloo alone. The terms cover all videos, so read them with the next video in mind.
- `children`: the next video is not made for children. The old question only says "the videos are animated".

## Acceptance criteria (all proposed)
- AC1 (proposed): Every visible sentence, label, caption, alt text, the title and the description of the homepage is in the claim list, and every proof file exists and still says what is quoted from it. Tests: `AC1 every sentence on the page has a proof` and `up to date: every proof still says what the claim list quotes from it`
- AC2 (proposed): The igloo video and the upload tool carry exactly the label and the one state sentence of the state table for the newest film, the owner's last word on that very film, its newest review, and for the last state in the uploader's record, a sign-in that was undone and a private test clip included; the page gives the film's length and says that the igloo is not posted, what the tool has uploaded so far and that nothing is posted automatically; it names no account or channel; how the igloo was made is told as past and claims nothing about other videos. Tests: `AC2 unfinished things are labelled` and `up to date: the labels and the date fit the state of the work`
- AC3 (proposed): `public/` holds no private data, and no text on the homepage claims approval, partnership, Direct Post or users; "Privacy" and "Terms" may appear there only as the two footer links to finished pages; the settled name, email and place may appear only in those pages. Test: `AC3 no private data and no forbidden claims`
- AC4 (proposed): Loading the homepage asks only its own address for files, every link and file answers 200, and there is no script, form, cookie or tracker. Test: `AC4 the page needs nothing from outside`
- AC5 (proposed): At 360, 390, 768 and 1440 px wide nothing on the homepage scrolls sideways, all pictures load and reading text is at least 16 px; a screenshot of each is saved. Test: `AC5 the page fits phones and computers`
- AC6 (proposed): The homepage has one h1, headings in order, language set, alt text on every picture, text contrast at least 4.5 to 1, a visible focus ring on each link, and no lost text at 200% text size. Test: `AC6 the page is readable and accessible`
- AC7 (proposed): Every picture comes from `brand/` or a kept film of the igloo, none from `references/`; all four frames come from the newest kept film, and a newer or changed film makes a test fail; each picture is at most 130 KB and all of `public/` at most 700 KB. Tests: `AC7 pictures are ours and small` and `up to date: the length, the shape and the frames are those of the newest film` and `up to date: no newer film is waiting`
- AC8 (proposed): `public/` works as plain files with no build step and holds the ten homepage files, or those plus both finished legal pages; git tracks only the planned files, never `preview/`; the repo has no remote. Test: `AC8 the folder is ready to deploy but not connected`
- AC9 (proposed): In the local preview the homepage's footer links to both legal pages and each links back, while `public/` has no legal page and no link to one as long as a detail is proposed or open. Test: `AC9 the preview links both drafts and public stays clean`
- AC10 (proposed): Every fixed sentence of both legal pages is in the claim list with a proof that still holds, the sentences about the upload tool are true in every state of its record, and no sentence on either page is stated outside a box and doubted inside one. Test: `AC10 every fixed sentence on the legal pages has a proof`
- AC11 (proposed): On a draft each detail shows as exactly one of checked fact, owner's answer, proposal or still open, named in words before its text and with its own border at 390 and 1440 px; an open one shows no text; every proposal's alternatives and promise are listed on the same page; both drafts carry the banner, "noindex" and a title that starts with "Draft: ". Test: `AC11 nobody can mix up fact, proposal and open`
- AC12 (proposed): One entry fills every place that uses it on both pages; "yes" takes the recommended text, "b" or "c" that alternative, "leave out" removes where allowed, own words count only as full sentences; empty, placeholder, example, bracketed, undecided or half answers settle nothing, among them every example of finding R3-1; a proposal without an answer and a checked fact without a proof that holds settle nothing. Test: `AC12 only an answer or a proven fact settles a detail`
- AC13 (proposed): `check` lists settled details with text and proof, proposals with their choices and open ones; says on separate lines whether the import folder is clean, whether the legal pages are in it and whether the homepage fits the proof; names each planted fault, a script, a swapped picture and an empty folder included; and says `READY` with exit 0 only when nothing is left, which every row of both state tables can reach by changing only the page. Tests: `AC13 the check refuses until everything is settled` and `AC13 every state of the work can become ready, and only with its own page`
- AC14 (proposed): `publish` changes no file while a detail is proposed or open; with all settled it writes both pages without banner, boxes, choices or "noindex" and links them from the homepage, and running it twice gives the same files. Test: `AC14 publishing is refused while a detail is open`
- AC15 (proposed): At 360, 390, 768 and 1440 px both legal pages, as drafts with all four kinds of boxes and as finished pages, fit without sideways scrolling, use the homepage's styles and font, keep text at 16 px or more and contrast at 4.5 to 1 or more, and have no script, form, cookie or outside request. Test: `AC15 the legal pages look and behave like the homepage`

## Tasks, test first, in this order
1. Files: `tools/site.mjs`, `public/index.html`, `public/style.css`, `legal/*`, `tests/claims.json`, `tests/legal.test.mjs`, `tests/page.test.mjs`; in the main folder only the
   top line of the two policy drafts. Nothing in `videos/002-no-reply/` or `kit/`, not even reading. No picture changes.
2. **Test project:** in `copySite` the made-up project gets a `tools/youtube.py`, an `owner-review.md` with the SHA-256 of the made-up film, a `sign-in.md` that ends with a state line, and every file that a checked fact quotes. The line that adds
   "Verdict: changes needed" to each review goes, and so does the exception `R3_2` in `page.test.mjs`.
3. **State of the work:** the second test for AC13 goes through the four rows of each table. For each: its own page gives READY, the page of every other row gives NOT READY. Also: a yes for another film, a yes added after a no,
   a no added after a yes, an unreadable verdict, a second state sentence, no `tools/youtube.py`, no `sign-in.md`,
   a line below the last state line, a state with other words (a public video). The old events for a newer film, review and date stay.
   Then part B, then the homepage text of part A. The two page tests use `FILM_STATES` and `UPLOADER_STATES` from the tool.
4. **Answers:** the test for AC12 with every example of R3-1 as answer to a decision, a fact and a proposal, plus "yes", "Yes.", "B", a letter that does not exist, a proof whose quote is gone, a proof list that is
   empty, both `filled` and `proposal`. Then `settle` and the new `answers.json`.
5. **Pages:** tests for AC10, AC11 and AC15, then boxes, choices, banner and title. Look at both drafts yourself at 390 and 1440 px.
6. **The small findings:** plant each one in the test for AC13 first.
7. Run all tests once with low priority (`nice`), under the memory cap, when no render is running: they start a headless Chrome. Then `preview` and `check`. Expected: "Clean: yes", "Homepage: fits the
   proof", NOT READY. Save that output and the screenshots as evidence. Commit named files; nothing is pushed.
8. A fresh review of the commits since `600c4f8`, then verifier and auditor. The base for `ac-check.sh` is the one of the whole
   page story, not `600c4f8`: several criteria are unchanged and already hold there. `follow-ups.md` loses R3-1 to R3-8.

## Risks
- What the page says about the upload tool is as good as its record. If somebody signs in, out or uploads and nobody adds the entry, `check` cannot notice. Read the record again before the page goes online.
- `CLAUDE.md` still says "Owed to Justin: sign-in". No proof here rests on that line any more; the main session corrects it.
- A checked fact that rests on a web page can change without `check` noticing. The date it was read is printed for that reason.
- READY means complete and clean. It does not mean legally checked.
