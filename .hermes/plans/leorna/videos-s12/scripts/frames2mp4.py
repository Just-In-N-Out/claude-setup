#!/usr/bin/env python3
"""Sprint 12 update videos: CDP screencast frames -> a 25 fps piece at real time (system python3 -I + the full ffmpeg).

  frames2mp4.py --frames <dir> --out take.mp4 [--from <s>] [--to <s>]

<dir> holds the JPEG frames and frames.json ([{"f": "f00001.jpg", "t": <epoch seconds>}, ...]) written by
rec-installer.mjs. At each 1/25 s tick from the first frame (or --from seconds after it) to the last frame (or --to),
the latest frame at or before the tick is shown: real time, no gap shortening, no speed change. Without --to the piece
runs to the take's end mark in ../take.json (a page that stops changing sends no more frames; its last one is held).
Frames are fitted into 1920x1080 on #070b14 (they are 1920x1080 already: viewport 1920x1080 with the body zoomed 1.5x).
Writes the piece (H.264, CRF 12, yuv420p) and <out>.json: t0 (epoch seconds of the piece's first frame), ticks, the
longest gap between two received frames, and the gaps over 120 ms (a stutter during movement means a retake).
"""
import argparse
import bisect
import json
import os
import subprocess

FPS = 25


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--frames', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--from', dest='start', type=float, default=0.0)
    ap.add_argument('--to', dest='end', type=float)
    a = ap.parse_args()
    with open(os.path.join(a.frames, 'frames.json'), encoding='utf-8') as f:
        frames = json.load(f)
    frames = sorted(frames, key=lambda r: r['t'])
    if not frames:
        raise SystemExit('no frames')
    ts = [r['t'] for r in frames]
    t_first = ts[0]
    t0 = t_first + a.start
    take_end = None
    tj = os.path.join(os.path.dirname(os.path.abspath(a.frames)), 'take.json')
    if os.path.exists(tj):
        with open(tj, encoding='utf-8') as f:
            take_end = (json.load(f).get('marks_epoch_ms') or {}).get('end')
    # the piece ends at --to, else at the take's end mark (the last frame held until then), else at the last frame
    t_end = (t_first + a.end) if a.end is not None else (take_end / 1000.0 if take_end else ts[-1] + 1.0 / FPS)
    n = int(round((t_end - t0) * FPS))
    if n <= 0:
        raise SystemExit('empty range')
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', str(FPS),
           '-i', 'pipe:0', '-vf', 'scale=1920:1080:force_original_aspect_ratio=decrease:flags=lanczos,'
           'pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x070b14,format=yuv420p',
           '-r', str(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '12', '-pix_fmt', 'yuv420p', '-an', a.out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    cache = {}
    used = set()
    for k in range(n):
        tick = t0 + k / FPS
        i = max(0, bisect.bisect_right(ts, tick) - 1)
        name = frames[i]['f']
        if name not in cache:
            cache.clear()
            with open(os.path.join(a.frames, name), 'rb') as f:
                cache[name] = f.read()
        used.add(name)
        p.stdin.write(cache[name])
    p.stdin.close()
    if p.wait() != 0:
        raise SystemExit('ffmpeg failed')
    inside = [t for t in ts if t0 <= t <= t_end]
    gaps = [round((b - a2) * 1000) for a2, b in zip(inside, inside[1:])]
    info = {'piece': os.path.abspath(a.out), 'kind': 'take-frames', 't0': t0, 'seconds': round(n / FPS, 3), 'ticks': n,
            'frames_received': len(inside), 'frames_used': len(used), 'max_gap_ms': max(gaps) if gaps else None,
            'gaps_over_120ms': [{'at_s': round(inside[i] - t0, 2), 'ms': g} for i, g in enumerate(gaps) if g > 120][:50]}
    with open(a.out + '.json', 'w', encoding='utf-8') as f:
        json.dump(info, f, indent=1)
    print(json.dumps({k: info[k] for k in ('seconds', 'ticks', 'frames_received', 'max_gap_ms')}))


if __name__ == '__main__':
    main()
