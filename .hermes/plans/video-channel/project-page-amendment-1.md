# Project page, amendment 1: today's state, and privacy and terms as local previews

Planner, 2026-12-21 21:53. Changes `project-page.md`; where they differ, this file wins. Nothing is deployed, signed in to, installed or posted.
The build starts from the last commit of `project-page-fixer-1.md`, which is still being made (I read head `614f006`).

## Questions for Justin
1. **May the homepage go online before the two legal pages are finished?** Recommended: no. The check below says "NOT READY" until they are.
2. **The 23 open details** in the table below. Nothing in the local build waits for them.

## Playback
Justin opens a local preview, clicks "Privacy" or "Terms" in the footer and sees the drafts in the page's own look, with every open detail plainly marked.
The folder meant for Vercel holds only the clean homepage until all details are settled. One command says whether it may go online, and why not.

## The homepage as it now has to be
These replace the matching parts of the first plan. The fixer checks each fact and may word it slightly differently if the fact stays the same.

| Part | Was | Is now | Proof |
|---|---|---|---|
| Igloo | rough version, about 75 seconds | a complete version of about 70 seconds; small picture fixes are still being made; not posted | `videos/001-igloo/out/final-2.mp4`, a kept copy (69.8 s) |
| Label of the igloo | Being built | unchanged | the fixes are not finished |
| Four frames, captions, alt texts | from `preview.mp4` | from `final-2.mp4`; each caption says only what its picture shows | that file, `tests/images.json` |
| Upload tool label | Planned | **Being built.** Tried only against a made-up YouTube on this computer, never connected to a real account, has uploaded nothing | branch `youtube-uploader` |
| AI | "AI agents help with ..." | "AI agents make the script, the 3D scenes and the sound. The owner decides what gets made." | `BRIEF.md`, `PARTS.md` of the igloo |
| Texture credit | Poly Haven named | dropped if the frames use none of those pictures; the font credit stays | `videos/001-igloo/licences.md` line 47 on |

The length, frames and state are tied to their proof files, so a test fails when the page falls behind.

## Design
**Two folders.**
- `site/public/` is the only folder to import into Vercel. It holds plain files. Until everything is settled it has no legal page and no link to one.
- `site/preview/` is made by a command and ignored by git: a copy of `public/`, plus `privacy.html` and `terms.html`, plus the two footer links.

**One place for answers:** `site/legal/answers.json`, 23 entries. Each has the question, the pages it is on, the drafted sentence if there is one, and
`"answer": null`. The two page texts are in `site/legal/privacy.html` and `terms.html`, with `{{name}}` where an answer goes. The allowed answers are:
- **Fact:** the text itself. The email must look like one, the date must be a real date, the web address must start with `https://`.
- **Decision:** the sentences the owner wants on the page.
- **Confirm:** `"yes"` keeps the drafted sentence, any other text replaces it. `"leave out"` works only where the table says so.
- Empty text, "TBD", "todo", "example" addresses and anything in square brackets stay open.

**One tool,** `node site/tools/site.mjs <command>`, only Node's own modules:
- `preview`: makes `site/preview/` again.
- `check`: changes nothing. Prints every open detail with its pages, then each problem in `public/`, then one last line: `READY` (exit 0) or `NOT READY`
  (exit 1). It exits 2 if it could not finish. Never a bare "ready" for the homepage alone; it adds the line
  "The folder holds the homepage only and is clean" when that is so.
- `publish`: only when nothing is open. Writes the two finished pages into `public/` and adds the footer links there. Otherwise it lists what is open and
  changes nothing. It sends nothing anywhere: the name means "into the local folder", and the tool says so when it runs.

**What `check` looks at in `public/`:**
1. Only planned files: the ten of the homepage, or those plus both legal pages. No links to other places on the disk, no hidden files.
2. Private data, with the patterns that AC3 uses today, moved into this tool so that there is one list. The answered name, email and place are allowed
   only in the two legal pages, and only exactly as answered.
3. Every `href`, `src` and CSS `url()` stays inside the folder. One exception: Vercel's privacy notice, in `privacy.html`.
4. No draft left over: no banner, marker, `{{`, square bracket or "noindex" in any HTML file.
5. Legal pages: both or neither, linked from the homepage exactly when they exist, and equal to what the answers give now. An answer
   taken back after publishing therefore gives "NOT READY".

**How a draft looks.** Banner at the top of both pages: **"Draft, not in force. The marked details are still open, and nothing here is a promise yet."**
- Open fact or decision: `[Not decided yet: <the question>]`, in a dashed orange box inside the text.
- Open confirm or check: the drafted sentence, then `[Not confirmed yet: <what is missing>]`.
- `<meta name="robots" content="noindex, nofollow">`, no scripts, no cookies, `style.css` of the homepage plus a few rules for the banner, markers and
  link row. A link back to the homepage at the top. The footer links read "Privacy" and "Terms".
- A finished page has no banner, markers or "noindex".

**Words.** Exactly those of `docs/policy-drafts/privacy-policy.md` and `terms.md` between the first `---` and "Not part of the page". The "(check)" signs are
not shown; AC4 and AC15 test those lines instead. The notes for reviewers and proof tables are left out.

## The 23 open details
"Both" means one answer fills both pages.

| Key | What is needed | Kind | Page |
|---|---|---|---|
| `published_date` | date of publishing | fact | both |
| `web_address` | web address of the page | fact | both |
| `public_name` | public name of the person or business responsible | fact | both |
| `contact_email` | public contact email | fact | both |
| `place` | country or state | fact | privacy |
| `host_vercel` | the page is hosted on Vercel, and the drafted text about Vercel holds | confirm | privacy |
| `host_cookies` | whether the host adds a cookie of its own | confirm, may be left out | privacy |
| `host_logs` | does the owner look at Vercel's logs or statistics, and what for | decision | privacy |
| `sharing` | what is promised about sharing or selling information | decision | privacy |
| `message_keeping` | how long messages to the contact address are kept | decision | privacy |
| `see_or_delete` | how someone asks to see or delete their information, and how fast they get an answer | decision | privacy |
| `children` | what to say about children | decision | privacy |
| `privacy_laws` | which privacy laws apply | decision | privacy |
| `privacy_changes` | the promise that a new version appears on the page with a new date | confirm | privacy |
| `not_a_guide` | "It is not a building guide." | confirm, may be left out | terms |
| `ai_sentence` | computer voice, AI agents, the owner decides | confirm | terms |
| `texture_credit` | Poly Haven credit, only if the video uses those pictures | confirm, may be left out | terms |
| `reuse` | what others may do with the videos, pictures and text | decision | terms |
| `other_sites` | note about other sites' terms, only if the page links to them | confirm, may be left out | terms |
| `no_partnership` | no agreement or partnership with TikTok, YouTube or Google exists | confirm | terms |
| `responsibility` | what the owner is and is not responsible for | decision | terms |
| `law` | which country's or state's law applies | decision | terms |
| `terms_changes` | how changes are announced | decision | terms |

- **The build leaves all 23 open.** Two are close to settled by the project itself, and the main session can offer them to Justin with their proof: `texture_credit`
  (`licences.md` line 47 on) and `other_sites` (the homepage links to no other site).
- `host_cookies` can only be seen on a live address. Leaving it out is truthful: the page then speaks only about itself.
- `web_address` is known once a name is chosen at Vercel. It and the date are the last two to fill in.
- Several decisions are marked "with advice" in the drafts. No agent fills them in.

## Acceptance criteria (all proposed)
For the homepage, AC1, AC5 and AC6 stay as they are. These four change; their test names stay in `tests/page.test.mjs`:

- AC2 (proposed): The igloo video and the upload tool are both labelled "Being built"; the page gives the length of the film its frames come from, says that fixes are still being made and that it is not posted, that the upload tool has uploaded nothing, and that nothing is posted automatically. Test: `AC2 unfinished things are labelled`
- AC3 (proposed): `public/` holds no private data, and no text on the homepage claims approval, partnership, Direct Post or users; "Privacy" and "Terms" may appear there only as the two footer links to finished pages; the answered name, email and place may appear only in those pages. Test: `AC3 no private data and no forbidden claims`
- AC7 (proposed): Every picture comes from `brand/` or the igloo's kept file `final-2.mp4`, none from `references/`; each is at most 130 KB and all of `public/` at most 700 KB. Test: `AC7 pictures are ours and small`
- AC8 (proposed): `public/` works as plain files with no build step and holds the ten homepage files, or those plus both finished legal pages; git tracks only the planned files, never `preview/`; the repo has no remote. Test: `AC8 the folder is ready to deploy but not connected`

New, in `tests/legal.test.mjs`. AC4 stays for the homepage; AC15 covers the same for the legal pages.

- AC9 (proposed): In the local preview the homepage's footer links to both drafts and each draft links back, while `public/` has no legal page and no link to one as long as a detail is open. Test: `AC9 the preview links both drafts and public stays clean`
- AC10 (proposed): Leaving out the banner and links, each draft page says exactly what its file in `docs/policy-drafts/` says, in the same order, without the reviewer notes and proof tables, and with a marker at each of the 27 open places. Test: `AC10 the pages say what the policy drafts say`
- AC11 (proposed): Both drafts carry the banner "Draft, not in force" and "noindex", and every open detail shows as a marker starting "Not decided yet" or "Not confirmed yet", in words and not only by colour. Test: `AC11 open details cannot be taken for answers`
- AC12 (proposed): One answer in `answers.json` fills every place that uses it on both pages, "yes" keeps, own text replaces and "leave out" removes a drafted sentence, and an empty, "TBD", "example" or bracketed answer stays open. Test: `AC12 one answer fills every place`
- AC13 (proposed): `check` lists every open detail and exits 1 while any is open or the finished pages are missing, not linked or out of date; it also refuses, by name, private data, a link out of the folder, an unplanned file and a link on the disk; it exits 0 with `READY` only when none of these is left. Test: `AC13 the check refuses until everything is settled`
- AC14 (proposed): `publish` changes no file while a detail is open; with all answered it writes both pages without banner, markers or "noindex" and links them from the homepage, and running it twice gives the same files. Test: `AC14 publishing is refused while a detail is open`
- AC15 (proposed): At 360, 390, 768 and 1440 px both legal pages fit without sideways scrolling, use the homepage's styles and font, keep text at 16 px or more and contrast at 4.5 to 1 or more, and have no script, form, cookie or outside request. Test: `AC15 the legal pages look and behave like the homepage`

## Files in `/home/justin/video-channel/site/`
- New: `legal/privacy.html`, `legal/terms.html`, `legal/answers.json`, `tools/site.mjs`, `tests/legal.test.mjs`, `tests/browser.mjs` (the Chrome and server helpers, moved out
  of `page.test.mjs`).
- Changed: `tests/page.test.mjs` (the four criteria, shared helpers), `public/style.css` (banner, markers, link row), `.gitignore` (add `preview`), `.vercelignore`
  (add `legal`, `tools`, `preview`, `shots`).
- Not changed: `public/index.html`, and `docs/policy-drafts/` is only read.

## Tasks
1. Wait for the fixer's commit and a clean review of it. Confirm that the homepage table above matches, then start from that commit.
2. Write `tests/legal.test.mjs` first. Run the tool only as a separate program, so that each test fails by itself on the old code. Every case with answers works
   on a temporary copy of `site/` with made-up answers ("Test Person", `test@fallforge.test`). Never write a real or invented answer into the real file.
3. Move the private-data patterns and the file list into `tools/site.mjs` and use them from AC3 and AC8, so that the check and the tests cannot drift apart.
4. Write the two page texts and `answers.json`, then `preview`, `check` and `publish`, one criterion at a time.
5. For AC13, plant each fault alone and see it named: an email in `index.html`, an outside font link, an extra `notes.txt`, a disk link, an old legal page, a
   removed footer link, one answer taken back. Also try 22 of 23 answers.
6. Look at both drafts at 390 and 1440 px and at the homepage's footer. Save the screenshots, plus the full output of `check`, in the evidence folder.
7. Leave the server on port 8765 (`public/`) running. Start the preview beside it:
   `python3 -m http.server 8766 --bind 127.0.0.1 --directory /home/justin/video-channel/site/preview`, then `http://localhost:8766`.
8. Commit named files with git's own identity, no line naming an AI.

Docs and records: when this is done, `follow-ups.md` of the project page loses the lines on AC2 and the missing privacy link.

## What to tell Justin
- **Folder to import, when `check` says READY:** `/home/justin/video-channel/site/public`. Not `site/`, and never `/home/justin/video-channel`.
- Settings: Framework Preset "Other", no build command. With "Other", Vercel serves a `public` folder if it finds one and otherwise the folder itself
  ([Vercel's page](https://vercel.com/docs/builds/configure-a-build.md), read today). This closes the open point in the first plan.
- Importing through GitHub would also copy the drafts, the answers and the commit author's name and email into the repo. So use the folder.
- To settle a detail he only has to say it. An agent writes it into `answers.json`, runs `preview` and shows him the page.
- READY means complete and clean. It does not mean legally checked, and it does not mean that Google accepts the page: the point about owning the domain stays open.
