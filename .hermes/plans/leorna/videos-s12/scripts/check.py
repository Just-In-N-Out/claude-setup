#!/usr/bin/env python3
"""Sprint 12 update videos: the checks of the plan's acceptance criteria (system python3 -I + the full ffmpeg).

  check.py --video <n> --file <mp4> --timeline <timeline.json> --out <check dir>
           [--copy <second copy>] [--servers] [--beats <beats.json>] [--plan <plan.md>] [--only check_format,...]

Runs, for one video: check_format (AC1), check_length (AC2), check_beats (AC3), check_voice_and_captions (AC4),
check_frame_scan (AC5), check_private (AC6), check_cards (AC7), check_speed_and_joins (AC8), check_servers_left (AC9,
only with --servers: it signs in with the demo button to read the workspace name and company sign-in, then signs
out) and check_coverage (AC11). Writes <out>/check.json and the pictures a person must open:
  <out>/keys/key-<id>.png      the full-size frame at each beat's key moment (AC3: read the "must show" words, AC4: the caption)
  <out>/cards/at-1s.png, before-end-1s.png   (AC7)
  <out>/seconds/s<NNN>.png     one full-size frame per second, and <out>/sheets/sheet-<k>.png contact sheets (AC6)
A check the script can decide fully says pass/fail; where a person must read a picture it says "look" and lists the
files and the words. Nothing private is printed: leak checks report pattern names and file names only.
"""
import argparse
import glob
import hashlib
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PLAN_DIR = os.path.dirname(HERE)
HOME = os.path.expanduser('~')
ADDRESS_FILES = [f'{HOME}/.hermes/plans/leorna/live/default-test-server-address.txt',
                 f'{HOME}/.hermes/plans/leorna/live/sprint12-server-address.txt']
W, H = 480, 270            # frame scan size (gray)
BRIGHT, BRIGHT_MAX = 215, 0.12
BLANK_LEVEL, BLANK_MIN = 40, 0.001
WPS_MIN, WPS_MAX = 2.0, 4.2  # words per second bounds of AC4 (trimmed length between words/4.2 and words/2.0; amended 2026-12-15)

# "Must show" words per beat (the plan's shot list), for the person reading the key frames.
MUST_SHOW = {
    '1.1': ['Choose a project…', 'entries by name only', '· Leorna installed', 'Leorna is already installed in this project.'],
    '1.2': ['Installation stopped', 'Managed PostgreSQL failed: Could not provision the database.', 'Try again'],
    '1.3': ['Finishing it now.', 'All steps complete'],
    '1.4': ['six resource tiles incl. Managed MongoDB and ClickHouse', 'a status in words (No custom domain yet)', 'the Leorna access keys of this project'],
    '2.1': ['Sign in to Leorna', 'Demo install.', 'You are signed out.'],
    '2.2': ['A team named "Platform Engineering" already exists. Choose another name.', 'the name still in the field'],
    '2.3': ['Leorna Demo', 'the "not saved" sentence', 'Save name anyway'],
    '2.4': ['the click on Company sign-in', 'two different sentences, each under its own field'],
    '3.1': ['Admin console', 'the greeting sentence', 'Pages', 'Teams and projects', 'What engineers receive', 'Usage and costs', 'Sign-in and security', 'Server and updates'],
    '3.2': ['Finish setting up your workspace', 'Continue setup', 'Create a new database'],
    '3.3': ['Leorna base pack', 'a role starter pack line'],
    '4.1': ['Person', 'What happened', 'a rename or team row as a sentence', 'an open Details fold'],
    '4.2': ['LEORNA_UPDATE_FEED_TOKEN', 'no access token', 'Approve v…', 'Approved'],
    '4.3': ['Connected (Scaleway)', 'its region', 'no Connect link'],
    '4.4': ['CI is green again', 'Scaleway provider pinned to 2.94.1 · PR #197'],
}


def sh(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def ffprobe_json(path):
    r = sh(['ffprobe', '-v', 'error', '-show_entries', 'stream=index,codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,'
            'sample_rate,channels:format=duration,size', '-of', 'json', path])
    if r.returncode:
        raise SystemExit(f'ffprobe failed on {path}')
    return json.loads(r.stdout)


def sha256(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def frame_at(path, t, out):
    os.makedirs(os.path.dirname(out), exist_ok=True)
    sh(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-ss', f'{max(0, t):.3f}', '-i', path, '-frames:v', '1', out])
    return out if os.path.exists(out) else None


def plan_block(plan):
    t = open(plan, encoding='utf-8').read()
    sec = t.split('### Script (the one source', 1)[1]
    return json.loads(re.search(r'```json\n(.*?)\n```', sec, re.S).group(1))


def words(s):
    return len([w for w in s.replace('·', ' ').split() if any(c.isalnum() for c in w)])


# ---------------------------------------------------------------- AC1
def check_format(a, tl, beats, ctx):
    p = ffprobe_json(a.file)
    v = [s for s in p['streams'] if s['codec_type'] == 'video']
    au = [s for s in p['streams'] if s['codec_type'] == 'audio']
    problems = []
    if len(v) != 1 or v[0]['codec_name'] != 'h264' or (v[0]['width'], v[0]['height']) != (1920, 1080) or v[0]['r_frame_rate'] != '25/1':
        problems.append(f'video stream: {[(s["codec_name"], s.get("width"), s.get("height"), s.get("r_frame_rate")) for s in v]}')
    if len(au) != 1 or au[0]['codec_name'] != 'aac':
        problems.append(f'audio streams: {[(s["codec_name"]) for s in au]}')
    dec = sh(['ffmpeg', '-v', 'error', '-i', a.file, '-f', 'null', '-'])
    if dec.returncode or dec.stderr.strip():
        problems.append(f'decode errors: {dec.stderr.strip()[:200]}')
    copies = {}
    if a.copy:
        if not os.path.exists(a.copy):
            problems.append('second copy missing')
        else:
            s1, s2 = os.path.getsize(a.file), os.path.getsize(a.copy)
            h1, h2 = sha256(a.file), sha256(a.copy)
            copies = {'size_equal': s1 == s2, 'sha256_equal': h1 == h2}
            if s1 != s2 or h1 != h2:
                problems.append('second copy differs')
    else:
        copies = {'note': 'no --copy given: second copy not compared'}
    return {'result': 'pass' if not problems else 'fail', 'problems': problems,
            'video': {k: v[0].get(k) for k in ('codec_name', 'width', 'height', 'r_frame_rate')} if v else None,
            'audio': {k: au[0].get(k) for k in ('codec_name', 'sample_rate', 'channels')} if au else None,
            'full_decode': 'clean' if not dec.returncode and not dec.stderr.strip() else 'errors', 'copies': copies,
            'sha256': sha256(a.file)}


# ---------------------------------------------------------------- AC2
def check_length(a, tl, beats, ctx):
    d = float(ffprobe_json(a.file)['format']['duration'])
    ctx['duration'] = d
    return {'result': 'pass' if 25 <= d <= 60 else 'fail', 'seconds': round(d, 2), 'bounds': [25, 60]}


# ---------------------------------------------------------------- AC3
def check_beats(a, tl, beats, ctx):
    want = [b['id'] for b in beats['beats']]
    got = [p['id'] for p in tl['pieces'] if p['kind'] == 'beat']
    problems = [] if got == want else [f'beats in timeline {got} != beats.json {want}']
    files = []
    for p in tl['pieces']:
        if p['kind'] != 'beat':
            continue
        f = frame_at(a.file, p['key'], os.path.join(a.out, 'keys', f'key-{p["id"]}.png'))
        if not f:
            problems.append(f'no frame at key {p["id"]}')
        inside_caption = p['caption']['on'] <= p['key'] <= p['caption']['off']
        files.append({'beat': p['id'], 'frame': f, 'key_s': p['key'], 'must_show': MUST_SHOW.get(p['id'], []),
                      'key_inside_piece': p['start'] <= p['key'] <= p['end'], 'caption_on_key_frame': inside_caption})
        if not (p['start'] <= p['key'] <= p['end']):
            problems.append(f'key of {p["id"]} outside its piece')
    return {'result': 'fail' if problems else 'look', 'problems': problems,
            'look': 'open each key frame and read its must_show words (and the caption when caption_on_key_frame)', 'frames': files}


# ---------------------------------------------------------------- AC4
def speech_stretches(path, total):
    r = sh(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-vn', '-af', 'silencedetect=noise=-38dB:d=0.5', '-f', 'null', '-'])
    starts = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', r.stderr)]
    ends = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', r.stderr)]
    sil = []
    for i, s in enumerate(starts):
        e = ends[i] if i < len(ends) else total
        sil.append((s, e))
    speech, t = [], 0.0
    for s, e in sil:
        if s - t > 0.05:
            speech.append((round(t, 3), round(s, 3)))
        t = e
    if total - t > 0.05:
        speech.append((round(t, 3), round(total, 3)))
    return speech


def check_voice_and_captions(a, tl, beats, ctx):
    problems = []
    block = plan_block(a.plan)
    with open(a.beats, encoding='utf-8') as f:
        bj = json.load(f)
    if bj != block:
        problems.append("beats.json differs from the plan's script block")
    pieces = [p for p in tl['pieces'] if p['kind'] == 'beat']
    vdir = os.path.dirname(pieces[0]['voice']['file']) if pieces else None
    durs = json.load(open(os.path.join(vdir, 'durations.json'), encoding='utf-8')) if vdir else {}
    lines = []
    for b, p in zip(beats['beats'], pieces):
        d = durs.get(b['id'], {})
        if d.get('say') != b['say']:
            problems.append(f'{b["id"]}: voice not made from the say text unchanged')
        n = words(b['say'])
        length = round(float(d.get('seconds', 0)), 3)  # the trimmed length, `seconds` in durations.json (AC4)
        lo, hi = n / WPS_MAX, n / WPS_MIN
        ok_len = lo <= length <= hi
        cap_ok = abs(p['caption']['on'] - p['voice']['start']) <= 0.35 and p['caption']['off'] >= p['voice']['end']
        if not ok_len:
            problems.append(f'{b["id"]}: line {length:.2f} s for {n} words, outside [{lo:.2f}, {hi:.2f}]')
        if not cap_ok:
            problems.append(f'{b["id"]}: caption times do not cover the line')
        lines.append({'beat': b['id'], 'words': n, 'seconds': length, 'bounds': [round(lo, 2), round(hi, 2)], 'length_ok': ok_len,
                      'voice': [p['voice']['start'], p['voice']['end']], 'caption': [p['caption']['on'], p['caption']['off']], 'caption_ok': cap_ok})
    total = ctx.get('duration') or tl['seconds']
    speech = speech_stretches(a.file, total)
    if len(speech) != len(pieces):
        problems.append(f'{len(speech)} spoken stretches for {len(pieces)} beats')
    else:
        for (s, e), p in zip(speech, pieces):
            if abs(s - p['voice']['start']) > 0.35 + 0.12:  # the line keeps 0.1 s of silence before its first word
                problems.append(f'{p["id"]}: speech starts at {s:.2f}, timeline says {p["voice"]["start"]:.2f}')
    # caption frames (mid-line), for the person to read
    capf = []
    for p in pieces:
        mid = (p['voice']['start'] + p['voice']['end']) / 2
        capf.append({'beat': p['id'], 'frame': frame_at(a.file, mid, os.path.join(a.out, 'captions', f'cap-{p["id"]}.png')), 'cap': p['cap']})
    return {'result': 'fail' if problems else 'look', 'problems': problems, 'lines': lines, 'speech_stretches': speech,
            'look': 'open captions/cap-<id>.png and read each beat\'s caption', 'caption_frames': capf}


# ---------------------------------------------------------------- AC5
def scan_frames(path):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'],
                         stdout=subprocess.PIPE)
    n = W * H
    bright_tbl = bytes(1 if v > BRIGHT else 0 for v in range(256))
    lit_tbl = bytes(1 if v > BLANK_LEVEL else 0 for v in range(256))
    out = []
    i = 0
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        bright = b.translate(bright_tbl).count(1) / n
        lit = b.translate(lit_tbl).count(1) / n
        out.append((i / 25.0, bright, lit))
        i += 1
    p.wait()
    return out


def check_frame_scan(a, tl, beats, ctx):
    fr = scan_frames(a.file)
    ctx['scan'] = fr
    total = len(fr) / 25.0
    bright_hits = [(round(t, 2), round(b, 3)) for t, b, _ in fr if b > BRIGHT_MAX]
    blank_hits = [round(t, 2) for t, _, l in fr if 0.5 <= t <= total - 0.5 and l < BLANK_MIN]
    return {'result': 'pass' if not bright_hits and not blank_hits and fr else 'fail', 'frames': len(fr),
            'max_bright_share': round(max((b for _, b, _ in fr), default=0), 4), 'bright_hits': bright_hits[:40],
            'blank_hits': blank_hits[:40], 'rule': f'>{BRIGHT_MAX:.0%} of pixels above {BRIGHT} is a hit; under {BLANK_MIN:.1%} above {BLANK_LEVEL} is blank'}


# ---------------------------------------------------------------- AC6
def patterns():
    r = sh(['node', os.path.join(HERE, 'vmask.mjs')])
    pats = json.loads(r.stdout)
    hosts = []
    for f in ADDRESS_FILES:
        try:
            a = open(f, encoding='utf-8').read().strip().rstrip('/')
        except OSError:
            continue
        if a:
            hosts.append(a)
            m = re.match(r'https?://([^/]+)', a)
            if m:
                hosts.append(m.group(1))
    js2py = lambda s: s.replace('(?<!', '(?<!')  # same syntax for the patterns used
    out = [('server', re.escape(h), re.I) for h in hosts]
    for name, src, fl in pats:
        out.append((name, js2py(src), re.I if 'i' in fl else 0))
    return out


def leak_grep(folders):
    pats = [(n, re.compile(s, f)) for n, s, f in patterns()]
    hits = []
    scanned = 0
    for folder in folders:
        for root, _, files in os.walk(folder):
            for fn in files:
                if not re.search(r'\.(json|jsonl|txt|log|md|mjs|py|sh|ps1|csv|html)$', fn, re.I):
                    continue
                path = os.path.join(root, fn)
                try:
                    if os.path.getsize(path) > 20 * 1024 * 1024:
                        continue
                    text = open(path, encoding='utf-8', errors='replace').read()
                except OSError:
                    continue
                scanned += 1
                names = sorted({n for n, r in pats if r.search(text)})
                if names:
                    hits.append({'file': path, 'patterns': names})
    return scanned, hits


def check_private(a, tl, beats, ctx):
    problems = []
    total = ctx.get('duration') or tl['seconds']
    sdir = os.path.join(a.out, 'seconds')
    os.makedirs(sdir, exist_ok=True)
    for f in glob.glob(os.path.join(sdir, 's*.png')):
        os.remove(f)
    sh(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', a.file, '-vf', 'fps=1', os.path.join(sdir, 's%03d.png')])
    secs = sorted(glob.glob(os.path.join(sdir, 's*.png')))
    shdir = os.path.join(a.out, 'sheets')
    os.makedirs(shdir, exist_ok=True)
    for f in glob.glob(os.path.join(shdir, 'sheet-*.png')):
        os.remove(f)
    sh(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', a.file, '-vf', 'fps=1,scale=640:-1,tile=3x3:padding=6:color=0x334155',
        os.path.join(shdir, 'sheet-%02d.png')])
    takes = []
    for p in tl['pieces']:
        for s in p.get('segments', []):
            if s['kind'] != 'take':
                continue
            tj = os.path.join(os.path.dirname(s['source']), 'take.json')
            try:
                t = json.load(open(tj, encoding='utf-8'))
                takes.append({'beat': p.get('id'), 'take': os.path.basename(s['source']), 'precheck_total': t.get('precheck_total'),
                              'prechecks': len(t.get('prechecks', []))})
                if t.get('precheck_total') != 0:
                    problems.append(f'take for {p.get("id")} has pre-check count {t.get("precheck_total")}')
            except OSError:
                problems.append(f'no take.json for the take of {p.get("id")}')
    folders = [PLAN_DIR, os.path.dirname(os.path.abspath(a.timeline))]
    scanned, hits = leak_grep(folders)
    if scanned == 0:
        problems.append('leak grep scanned no files')
    if hits:
        problems.append(f'{len(hits)} text files hold a private-looking value')
    return {'result': 'fail' if problems else 'look', 'problems': problems, 'seconds_frames': len(secs), 'seconds_dir': sdir,
            'sheets': sorted(glob.glob(os.path.join(shdir, 'sheet-*.png'))), 'takes': takes,
            'leak_grep': {'folders': folders, 'files_scanned': scanned, 'hits': hits},
            'look': 'open every sheet (and any frame that looks busy at full size from seconds/) plus the key frames: nothing readable may be an address, host, id, handle, key, token or email'}


# ---------------------------------------------------------------- AC7
def check_cards(a, tl, beats, ctx):
    problems = []
    title = tl['pieces'][0]
    end = tl['pieces'][-1]
    beatsp = [p for p in tl['pieces'] if p['kind'] == 'beat']
    title_full = title['end'] - tl['crossfade']
    if title['kind'] != 'title' or not (2.0 <= title_full <= 3.0):
        problems.append(f'title card shown {title_full:.2f} s')
    last_voice = max(p['voice']['end'] for p in beatsp)
    total = ctx.get('duration') or tl['seconds']
    hold = total - last_voice
    if end['kind'] != 'end' or hold < 2.0:
        problems.append(f'end card held {hold:.2f} s after the last line')
    if 'fade=t=out' not in open(tl['filters'], encoding='utf-8').read() or 'afade=t=out' not in open(tl['filters'], encoding='utf-8').read():
        problems.append('no picture and sound fade-out in the build')
    f1 = frame_at(a.file, 1.0, os.path.join(a.out, 'cards', 'at-1s.png'))
    f2 = frame_at(a.file, total - 1.0, os.path.join(a.out, 'cards', 'before-end-1s.png'))
    return {'result': 'fail' if problems else 'look', 'problems': problems, 'title_seconds': round(title_full, 2),
            'end_hold_after_last_line': round(hold, 2), 'frames': [f1, f2],
            'look': 'at-1s.png shows the title card (logo square, kicker, title); before-end-1s.png shows the end card (logo square, gradient "Leorna.")'}


# ---------------------------------------------------------------- AC8
def check_speed_and_joins(a, tl, beats, ctx):
    problems = []
    for p in tl['pieces']:
        for s in p.get('segments', []):
            if s.get('speed') != 1:
                problems.append(f'{p.get("id", p["kind"])}: speed {s.get("speed")}')
            span = s['out'] - s['in']
            on = (s['piece_to'] - s['piece_from']) if 'piece_to' in s else span
            if abs(span - on) > 0.011:
                problems.append(f'{p.get("id", p["kind"])}: source span {span:.3f} != on screen {on:.3f}')
    text = open(tl['filters'], encoding='utf-8').read()
    for bad in ('setpts', 'atempo', 'zoompan', 'fadewhite', 'fadeblack'):
        if bad in text:
            problems.append(f'filter text holds {bad}')
    transitions = set(re.findall(r'xfade=transition=(\w+)', text))
    if transitions - {'fade'}:
        problems.append(f'other transitions: {sorted(transitions - {"fade"})}')
    scan = ctx.get('scan') or scan_frames(a.file)
    joins = [p['start'] for p in tl['pieces'][1:]]
    at_join = []
    for j in joins:
        for t, _, lit in scan:
            if j - 0.05 <= t <= j + tl['crossfade'] + 0.05 and lit < BLANK_MIN:
                at_join.append(round(t, 2))
    if at_join:
        problems.append(f'blank frames at joins: {at_join[:10]}')
    return {'result': 'pass' if not problems else 'fail', 'problems': problems, 'joins': [round(j, 3) for j in joins],
            'transitions': sorted(transitions)}


# ---------------------------------------------------------------- AC9
def check_servers_left(a, tl, beats, ctx):
    problems = []
    setup = json.load(open(os.path.join(PLAN_DIR, 'setup.json'), encoding='utf-8'))
    orig = (setup.get('demo_data') or {}).get('workspace_original_name')
    out = os.path.join(a.out, 'servers-state.json')
    r = sh(['node', os.path.join(HERE, 'rec-admin.mjs'), 'state', out], timeout=150)
    state = json.load(open(out, encoding='utf-8')) if os.path.exists(out) and r.returncode == 0 else None
    if not state:
        problems.append('could not read the server state')
    else:
        if state.get('workspace_name') != orig:
            problems.append('workspace name is not the original one')
        if state.get('company_sign_in_saved'):
            problems.append('company sign-in is saved')
        if not (state.get('sign_out') or {}).get('signed_out'):
            problems.append('the check did not sign out')
    guard_hits = []
    logs = glob.glob(os.path.join(HOME, '.cache/vs12/**/guard.log'), recursive=True) + \
        glob.glob('/mnt/c/Users/Admin/AppData/Local/Temp/vs12-v1/**/guard.log', recursive=True)
    for g in logs:
        for line in open(g, encoding='utf-8', errors='replace'):
            m = re.search(r'allowed=(\[.*?\])', line)
            if m and re.search(r'/install/(delete|retry|domain)', m.group(1)):
                guard_hits.append(os.path.basename(os.path.dirname(g)))
    if guard_hits:
        problems.append(f'a guard log allowed a forbidden request: {guard_hits}')
    ps = sh(['/mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe', '-NoProfile', '-Command',
             "$p=Join-Path $env:LOCALAPPDATA 'Leorna-S12-20261209\\installer\\chrome-profile'; "
             "'installers=' + @(Get-Process -Name 'leorna-installer' -ErrorAction SilentlyContinue).Count; "
             "'chrome_on_profile=' + @(Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | Where-Object { $_.CommandLine -like ('*' + $p + '*') }).Count"],
            timeout=90)
    procs = dict(re.findall(r'(\w+)=(\d+)', ps.stdout))
    return {'result': 'fail' if problems else 'pass', 'problems': problems, 'workspace_name_is_original': state and state.get('workspace_name') == orig,
            'company_sign_in_saved': state and state.get('company_sign_in_saved'), 'guard_logs': len(logs), 'processes': procs,
            'note': 'installers/chrome_on_profile are reported, not judged: the umj installer left on 2026-12-15 may still run until video 1 closes it'}


# ---------------------------------------------------------------- AC11
def check_coverage(a, tl, beats, ctx):
    t = open(a.plan, encoding='utf-8').read()
    main = t.split('## Every Sprint 12 change', 1)[1].split('**Left out', 1)[0]
    left = t.split('**Left out', 1)[1].split('**Folded into', 1)[0]
    rows = re.findall(r'^\| (1k[0-9a-z]+) \|.*\| (\d), beat', main, re.M)
    out_cards = re.findall(r'^\| (1k[0-9a-z]+) \|', left, re.M)
    with open(a.beats, encoding='utf-8') as f:
        bj = json.load(f)
    named = {v['n']: {c for b in v['beats'] for c in b['changes']} for v in bj['videos']}
    problems = []
    mine = [c for c, v in rows if int(v) == a.video]
    for c in mine:
        if c not in named.get(a.video, set()):
            problems.append(f'{c} not named in video {a.video}')
    for c in out_cards:
        for n, s in named.items():
            if c in s:
                problems.append(f'left-out card {c} named in video {n}')
    return {'result': 'pass' if not problems and mine else 'fail', 'problems': problems, 'cards_for_this_video': mine,
            'left_out_cards': out_cards, 'table_rows_read': len(rows)}


CHECKS = [('AC1', check_format), ('AC2', check_length), ('AC3', check_beats), ('AC4', check_voice_and_captions),
          ('AC5', check_frame_scan), ('AC6', check_private), ('AC7', check_cards), ('AC8', check_speed_and_joins),
          ('AC9', check_servers_left), ('AC11', check_coverage)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--video', type=int, required=True)
    ap.add_argument('--file', required=True)
    ap.add_argument('--timeline', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--copy')
    ap.add_argument('--servers', action='store_true')
    ap.add_argument('--beats', default=os.path.join(PLAN_DIR, 'beats.json'))
    ap.add_argument('--plan', default=os.path.join(PLAN_DIR, 'plan.md'))
    ap.add_argument('--only')
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    tl = json.load(open(a.timeline, encoding='utf-8'))
    bj = json.load(open(a.beats, encoding='utf-8'))
    beats = next(v for v in bj['videos'] if v['n'] == a.video)
    only = set(a.only.split(',')) if a.only else None
    ctx, res = {}, {'video': a.video, 'file': a.file, 'timeline': a.timeline}
    for ac, fn in CHECKS:
        if only and fn.__name__ not in only and ac not in only:
            continue
        if fn is check_servers_left and not a.servers:
            res[ac] = {'check': fn.__name__, 'result': 'not run', 'why': 'needs --servers (signs in to read the server)'}
            continue
        try:
            r = fn(a, tl, beats, ctx)
        except Exception as e:  # report, never hide
            r = {'result': 'error', 'error': f'{type(e).__name__}: {str(e)[:200]}'}
        r['check'] = fn.__name__
        res[ac] = r
        print(f'{ac} {fn.__name__}: {r["result"]}' + (f' - {"; ".join(r.get("problems", [])[:3])}' if r.get('problems') else ''))
    with open(os.path.join(a.out, 'check.json'), 'w', encoding='utf-8') as f:
        json.dump(res, f, indent=1)
    print(f'wrote {os.path.join(a.out, "check.json")}')
    bad = [ac for ac in res if isinstance(res[ac], dict) and res[ac].get('result') in ('fail', 'error')]
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
