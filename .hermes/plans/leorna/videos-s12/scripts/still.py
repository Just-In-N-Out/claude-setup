#!/usr/bin/env python3
"""Sprint 12 update videos: a still piece from an evidence picture (system python3 -I, stdlib + the full ffmpeg).

  still.py --out piece.mp4 --dur 5.6 --src a.png@top
  still.py --out piece.mp4 --dur 6.1 --src a.png@0,140 --src b.png@center --at 2.8

Each --src is <picture>@<where>: a 1280x720 window of the picture (where = top | center | bottom | x,y for its top-left
corner; x,y,w for a wider or narrower 16:9 window), scaled to 1920x1080 with lanczos and held still at 25 fps for the
piece. A picture smaller than the window is centred on the page's dark colour #070b14 first. With two --src the first
holds until --at seconds, then one 0.4 s crossfade (xfade=fade) to the second. No zoom, no pan.
Writes the piece (H.264, CRF 12, yuv420p, 25 fps, no sound) and <out>.json with the crops, for timeline.json.
Look at every crop before use (the agent opens <out>.png, the first frame of each window, which this script writes).
"""
import argparse
import json
import os
import subprocess
import sys

FADE = 0.4
W, H = 1280, 720
BG = '0x070b14'


def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height',
                          '-of', 'json', path], check=True, capture_output=True, text=True).stdout
    s = json.loads(out)['streams'][0]
    return int(s['width']), int(s['height'])


def window(spec, iw, ih):
    """Returns (x, y, w, h) inside the padded picture (pw, ph)."""
    pw, ph = max(iw, W), max(ih, H)
    w, h = W, H
    parts = spec.split(',')
    if len(parts) == 3:
        w = int(parts[2]); h = round(w * 9 / 16)
        if w > pw or h > ph:
            raise SystemExit(f'window {w}x{h} larger than the picture {pw}x{ph}')
    if spec == 'top':
        x, y = (pw - w) // 2, 0
    elif spec == 'center':
        x, y = (pw - w) // 2, (ph - h) // 2
    elif spec == 'bottom':
        x, y = (pw - w) // 2, ph - h
    else:
        x, y = int(parts[0]), int(parts[1])
    x = max(0, min(pw - w, x)); y = max(0, min(ph - h, y))
    return x, y, w, h, pw, ph


def make(out, dur, srcs, at=None):
    if not srcs or len(srcs) > 2:
        raise SystemExit('one or two --src')
    if len(srcs) == 2 and at is None:
        raise SystemExit('two --src need --at')
    crops = []
    inputs = []
    chains = []
    for i, s in enumerate(srcs):
        path, _, where = s.rpartition('@')
        if not path:
            path, where = s, 'top'
        if not os.path.exists(path):
            raise SystemExit(f'missing picture: {path}')
        iw, ih = probe(path)
        x, y, w, h, pw, ph = window(where, iw, ih)
        d = (at + FADE) if (len(srcs) == 2 and i == 0) else (dur - at if len(srcs) == 2 else dur)
        inputs += ['-loop', '1', '-framerate', '25', '-t', f'{d:.3f}', '-i', path]
        chains.append(f'[{i}:v]pad=w={pw}:h={ph}:x=({pw}-iw)/2:y=({ph}-ih)/2:color={BG},crop={w}:{h}:{x}:{y},'
                      f'scale=1920:1080:flags=lanczos,format=yuv420p,fps=25,settb=AVTB[s{i}]')
        crops.append({'src': os.path.abspath(path), 'picture': [iw, ih], 'window': [x, y, w, h], 'scale': round(1920 / w, 3),
                      'seconds': round(d, 3)})
    if len(srcs) == 2:
        if not (FADE < at < dur - FADE):
            raise SystemExit('--at must leave room for both pictures')
        graph = ';'.join(chains) + f';[s0][s1]xfade=transition=fade:duration={FADE}:offset={at:.3f}[v]'
    else:
        graph = chains[0].replace('[s0]', '[v]')
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *inputs, '-filter_complex', graph, '-map', '[v]',
           '-t', f'{dur:.3f}', '-r', '25', '-c:v', 'libx264', '-preset', 'medium', '-crf', '12', '-pix_fmt', 'yuv420p', '-an', out]
    subprocess.run(cmd, check=True)
    # first frame of each window, for the agent to look at before use
    for i, c in enumerate(crops):
        t = 0.1 if i == 0 else dur - 0.1
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-ss', f'{t:.2f}', '-i', out, '-frames:v', '1',
                        f'{out}.{i + 1}.png'], check=True)
    info = {'piece': os.path.abspath(out), 'kind': 'still', 'seconds': round(dur, 3), 'crossfade_at': at, 'crops': crops,
            'filter': graph}
    with open(out + '.json', 'w', encoding='utf-8') as f:
        json.dump(info, f, indent=1)
    return info


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', required=True)
    ap.add_argument('--dur', type=float, required=True)
    ap.add_argument('--src', action='append', required=True)
    ap.add_argument('--at', type=float)
    a = ap.parse_args()
    info = make(a.out, a.dur, a.src, a.at)
    print(json.dumps({'piece': info['piece'], 'seconds': info['seconds'], 'windows': [c['window'] for c in info['crops']]}))


if __name__ == '__main__':
    main()
