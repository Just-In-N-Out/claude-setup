#!/usr/bin/env python3
"""Architecture video: place the narration lines on one timeline and mix narration.wav.

  ~/.venvs/kokoro/bin/python -I timeline.py --work ~/.cache/vcs-arch

Reads <work>/beats.json and <work>/voice/{<id>.wav,durations.json} (voice.py). A scene is the beats sharing the
number before the dot. The first line starts LEAD s in; lines of one scene are GAP s apart; a new scene starts
SCENE_GAP s after the previous scene's last line ends, and its first line SCENE_LEAD s after the scene start.
The video ends END_HOLD s after the last line. Writes <work>/timeline.json ({total, scenes[{n,start,end}],
lines{id:[start,end,say]}}) and <work>/build/narration.wav (24 kHz mono, 16-bit).
"""
import argparse
import json
import os
import wave

import numpy as np

RATE = 24000
LEAD = 1.0
GAP = 0.25
SCENE_GAP = 0.35
SCENE_LEAD = 0.55
END_HOLD = 2.6


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--work', required=True)
    a = ap.parse_args()
    beats = json.load(open(os.path.join(a.work, 'beats.json'), encoding='utf-8'))['videos'][0]['beats']
    durs = json.load(open(os.path.join(a.work, 'voice', 'durations.json'), encoding='utf-8'))
    lines, scenes = {}, []
    t = LEAD - SCENE_LEAD
    prev_scene = None
    cur = None
    for b in beats:
        sc = int(b['id'].split('.')[0])
        d = durs[b['id']]['seconds']
        if durs[b['id']]['say'] != b['say']:
            raise SystemExit(f"{b['id']}: voice is stale (say differs)")
        if sc != prev_scene:
            if cur:
                cur['end'] = t + SCENE_GAP
                t = cur['end']
            cur = {'n': sc, 'start': round(t, 3)}
            scenes.append(cur)
            t += SCENE_LEAD
            prev_scene = sc
        else:
            t += GAP
        lines[b['id']] = [round(t, 3), round(t + d, 3), b['say']]
        t += d
    total = round(t + END_HOLD, 3)
    cur['end'] = total
    scenes[0]['start'] = 0.0
    tl = {'total': total, 'scenes': scenes, 'lines': lines}
    os.makedirs(os.path.join(a.work, 'build'), exist_ok=True)
    json.dump(tl, open(os.path.join(a.work, 'timeline.json'), 'w', encoding='utf-8'), indent=1)
    mix = np.zeros(int(total * RATE) + RATE, dtype=np.float32)
    for bid, (s, e, _) in lines.items():
        with wave.open(os.path.join(a.work, 'voice', f'{bid}.wav'), 'rb') as w:
            pcm = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').astype(np.float32) / 32767.0
        i = int(round(s * RATE))
        mix[i:i + len(pcm)] += pcm
    mix = mix[:int(total * RATE)]
    with wave.open(os.path.join(a.work, 'build', 'narration.wav'), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
    for s in scenes:
        print(f"scene {s['n']}: {s['start']:.2f}-{s['end']:.2f} ({s['end'] - s['start']:.1f} s)")
    print('total', total)


if __name__ == '__main__':
    main()
