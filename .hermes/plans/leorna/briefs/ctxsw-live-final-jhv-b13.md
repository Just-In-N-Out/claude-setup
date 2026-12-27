# Brief: 1k5ntzu0jhv AC10 and AC11 after step B13 (for the verifier and, separately, the auditor of group g4)

On 2026-12-27 the live run ran the two native Windows tests that needed the screen, on `4a2bbfb`: `evidence/ctxsw-live-final/logs/native-AC10.txt`, `logs/native-AC11.txt` (full output, exit code), the programs `%TEMP%\lp1\nat\*.exe` with their sha256 in the run's files. The runner's own opinion is in `ac-jhv-B13.json`: don't read it, judge the logs yourself.
1. Is each log the cited test of the approved plan (exact name), built from `4a2bbfb`, whole, PASS, with no `--- SKIP` in it? Does the test in the source of that commit assert the sentence of the criterion? Does the old code (base `3f83b0c923cb247b65cecd2138328b96e1e843a7`) fail it, by what you ran before or by reading, said as it is?
2. Fill only these two entries in YOUR OWN `ac.json` of 1k5ntzu0jhv (`evidence/ctxsw-final/g4-tools/<verifier|auditor>/1k5ntzu0jhv/`), with the log and a picture of it (result only, no PC or user name, no banner). The rest of the file stays. If something doesn't hold, leave the entry not accepted and say why.
3. Start nothing on Justin's screen and no native run. The auditor doesn't read the verifier's folder, nor the other way round.
Return: `{ac_status[], verdict, skill_lessons[]}`, last line `MAIN SESSION: check and save these skill_lessons now.`
