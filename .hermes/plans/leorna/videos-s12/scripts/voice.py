#!/usr/bin/env python3
"""Sprint 12 update videos: one voice WAV per beat with Kokoro (af_heart, speed 1.05, 24 kHz mono).

Run with the Kokoro venv, under a memory cap:
  systemd-run --user --scope -q -p MemoryMax=6G -p MemorySwapMax=0 \
    ~/.venvs/kokoro/bin/python -I voice.py --video 1 --out ~/.cache/vs12/v1/voice
  ... voice.py --ids 1.1,1.4 --out <dir>            (only these beats)
  ... voice.py --text "Some line." --id smoke --out <dir>   (a one-off line, for the smoke run)

Reads the `say` text of each beat from beats.json unchanged (never rewrites it). Each WAV is trimmed to the speech:
leading and trailing silence cut to 100 ms, and any pause inside the line longer than MAX_PAUSE shortened to MAX_PAUSE,
so the 0.6 s gap between beats is always the longest silence in a video (check.py counts spoken stretches with it).
Writes <out>/<id>.wav and <out>/durations.json: {id: {"seconds": s, "words": n, "say": text, "sha256": ...}}.
"""
import argparse
import hashlib
import json
import os
import sys
import wave

HERE = os.path.dirname(os.path.abspath(__file__))
BEATS = os.path.join(os.path.dirname(HERE), 'beats.json')
RATE = 24000
EDGE = 0.10          # seconds of silence kept at each end (the line as placed; check.py measures this length)
MAX_PAUSE = 0.35     # longest pause kept inside a line
THRESH = 0.012       # |sample| below this (about -38 dBFS) counts as silence
WIN = 0.01           # analysis window (seconds)


def load_beats(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def words(s):
    return len([w for w in s.replace('·', ' ').split() if any(c.isalnum() for c in w)])


def tighten(samples):
    """samples: list/array of floats. Returns trimmed samples (edges and long inner pauses)."""
    import numpy as np
    a = np.asarray(samples, dtype=np.float32)
    w = int(RATE * WIN)
    n = len(a) // w
    if n == 0:
        return a
    loud = np.abs(a[: n * w]).reshape(n, w).max(axis=1) >= THRESH
    idx = np.nonzero(loud)[0]
    if len(idx) == 0:
        return a[:0]
    first, last = idx[0], idx[-1]
    keep_edge = int(EDGE / WIN)
    start = max(0, first - keep_edge) * w
    end = min(n, last + 1 + keep_edge) * w
    out = []
    pos = start
    # walk silent runs inside [first, last]
    i = first
    max_run = int(MAX_PAUSE / WIN)
    while i <= last:
        if loud[i]:
            i += 1
            continue
        j = i
        while j <= last and not loud[j]:
            j += 1
        run = j - i
        if run > max_run:
            cut_from = (i + max_run // 2) * w
            cut_to = (j - (max_run - max_run // 2)) * w
            out.append(a[pos:cut_from])
            pos = cut_to
        i = j
    out.append(a[pos:end])
    return np.concatenate(out) if out else a[start:end]


def write_wav(path, a):
    import numpy as np
    pcm = (np.clip(a, -1.0, 1.0) * 32767.0).astype('<i2').tobytes()
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(pcm)
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--beats', default=BEATS)
    ap.add_argument('--video', type=int)
    ap.add_argument('--ids')
    ap.add_argument('--text')
    ap.add_argument('--id')
    ap.add_argument('--out', required=True)
    args = ap.parse_args()

    data = load_beats(args.beats)
    vcfg = data['voice']
    lines = []
    if args.text:
        if not args.id:
            sys.exit('--text needs --id')
        lines.append((args.id, args.text))
    else:
        want = set(args.ids.split(',')) if args.ids else None
        for v in data['videos']:
            if args.video and v['n'] != args.video:
                continue
            for b in v['beats']:
                if want and b['id'] not in want:
                    continue
                lines.append((b['id'], b['say']))
        if want and len(lines) != len(want):
            sys.exit(f'unknown beat ids: {sorted(want - {i for i, _ in lines})}')
    if not lines:
        sys.exit('no lines selected')

    os.makedirs(args.out, exist_ok=True)
    import numpy as np
    from kokoro import KPipeline
    pipe = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M')
    dur_path = os.path.join(args.out, 'durations.json')
    durations = {}
    if os.path.exists(dur_path):
        with open(dur_path, encoding='utf-8') as f:
            durations = json.load(f)
    for bid, say in lines:
        parts = []
        for res in pipe(say, voice=vcfg['voice'], speed=vcfg['speed']):
            audio = res.audio if hasattr(res, 'audio') else res[2]
            if audio is None:
                continue
            parts.append(np.asarray(audio.detach().cpu().numpy() if hasattr(audio, 'detach') else audio, dtype=np.float32))
        if not parts:
            sys.exit(f'{bid}: Kokoro returned no audio')
        raw = np.concatenate(parts)
        a = tighten(raw)
        path = os.path.join(args.out, f'{bid}.wav')
        digest = write_wav(path, a)
        secs = round(len(a) / RATE, 3)
        durations[bid] = {'seconds': secs, 'raw_seconds': round(len(raw) / RATE, 3), 'words': words(say),
                          'say': say, 'voice': vcfg['voice'], 'speed': vcfg['speed'], 'engine': vcfg['engine'],
                          'sha256': digest}
        print(f'{bid}: {secs:.2f} s, {words(say)} words ({words(say) / secs:.2f} w/s)')
    with open(dur_path, 'w', encoding='utf-8') as f:
        json.dump(durations, f, indent=1)
    print(f'wrote {dur_path}')


if __name__ == '__main__':
    main()
