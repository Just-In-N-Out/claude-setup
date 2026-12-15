# LIVE brief A: drive the installer window for umy AC7 (project-list look), Sprint 12 batch 4

**Role:** live operator. **Model:** Opus 5.5, effort high. Fresh.
**Justin's words (2026-12-15), the authority for this run:** "They can click inside the installer window. They can sign in but they can never delete". So for these batch-4 live checks you may click in the installer window and sign in to Scaleway. You never delete anything, anywhere.

## State now
- The batch-4 installer is already running on the Windows desktop (started 2026-12-15 10:32Z by `start-installer-b4-look.ps1`, pid 27356, exe `%LOCALAPPDATA%\Leorna-S12-20261209\bin-b4\leorna-installer.exe`, SHA-256 `b0103d3e365c7517cf38b1de681a3d5bc5281e64bf61adf293e4d33d6a21d091`). Its window is open on the welcome page. A waiter (`~/.cache/b4-live/watch-look.sh`, pid 506219) watches it; leave it alone.
- Read `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumy/plan-approved.md` AC7 and "The live check (AC7, Justin only)" (now agent-driven by Justin's word), and the `leorna` skill.

## How to drive the window
Load `anthropic-skills:computer-use` and use screen control on the Windows desktop if it is available to you. If it is not, say so and stop: do not invent another route (no CDP into the installer's Chrome, no reading its profile, no `.dpapi`, no driving the installer's HTTP routes from another browser). If Scaleway asks for a sign-in you cannot complete (you have no credentials and must never look for them), stop and report: Justin signs in.

## Steps (AC7)
1. In the installer window: **Access Leorna** → **Scaleway**; sign in only if asked and only if it completes without credentials you would have to find. The window moves to "Where should Leorna live?".
2. Record, before opening anything: the Project box text, whether Install Leorna is dimmed, the line under the box, and whether any line starts "Could not check".
3. Open the Project box: record every entry as shown (project NAMES only; never write a project id), which entries carry "· Leorna installed".
4. Choose the project marked installed: record whether a small "Project ID: …" line appears (do not write the id), whether "Leorna is already installed in this project. The installer will not install a second copy." appears, whether Install lights up. Then choose another project and record whether the "already installed" line goes away.
5. **Never press Install.** Close the installer window with its X.
6. Write `/home/justin/.hermes/plans/leorna/evidence/1k5ntztyumy/live/ac7.json`: `{time, installer_sha256, driven_by: "agent (Justin's permission 2026-12-15)", steps: [{step, expected, seen, pass}], verdict}`. Pictures are optional: only of steps 2 or 3 (names only), saved to that `live/` folder, with any project id, email or address blacked out before saving (look at each); never a picture of step 4.
7. If "Could not check…" appears: AC7 fails. Read only the `ERROR  projects` line of `logs\deployment.log` in the installer folder (ids cut to 4 characters in anything you write) and report it.

## Never
Delete anything (cloud, installer page "Delete instance", files). Press Install. Write or print a project id, tenant id, server address, token or email. Read the Chrome profile or `.dpapi` files. Touch the Leorna desktop client window. Touch any server. Push, PR, ClickUp.
Earlyoom: SIGTERM/143/137/"Killed" may be a kill: `journalctl -u earlyoom --since "-30 min" -o short-iso | grep -E 'sending SIG[A-Z]* to process'`. You cannot start other agents.

## Report
`{verdict, steps[], project_names_unmarked[] (names only, for Justin to pick the empty project for the next check), sign_in: "not asked|done|needs Justin", window_closed: bool, skill_lessons[]}`. Skill lessons: list only; `enforce` none or a check proposal. End with `MAIN SESSION: check and save these skill_lessons now.`
