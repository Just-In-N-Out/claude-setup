#!/usr/bin/env python3
"""Sprint 12 update videos: assemble one video (system python3 -I + the full ffmpeg in ~/.local/bin).

  build.py --video <n> --work ~/.cache/vs12/v<n> [--out-dir ~/.cache/vs12/out] [--beats <beats.json>]

<work> holds:
  voice/<id>.wav + voice/durations.json      (voice.py)
  cards/title.png end.png cap-<id>.png text-<id>.png   (cards.mjs)
  pieces.json, written by the video agent, one entry per beat of the video:
    {"beats": {
      "2.2": {"segments": [{"take": "/abs/take-2.2/take-2.2.webm", "in_mark": "start", "in_offset": -0.2}],
              "key_mark": "key:refused"},
      "1.2": {"segments": [{"still": "/abs/ac1-stopped.png@top", "dur": 3.0}, {"still": "/abs/ac1-stopped.png@0,520"}],
              "key": 4.2},
      "4.2": {"segments": [{"take": "/abs/take-4.2.webm", "in": 1.1, "dur": 4.5}, {"still": "/abs/ac2.png@0,0"}], "key": 2.0},
      "4.4": {"segments": [{"card": "text"}], "key": 2.0}
    }}
  A segment is a take (a recorded webm, or an mp4 made by frames2mp4.py; "in" seconds, or "in_mark" + "in_offset" read
  from the take.json beside it: marks_video_s for admin takes, marks_rel_s for installer takes), a still
  (<picture>@<where>, as still.py), or "card": "text" (the beat's text card, shown whole). Every segment but the last
  has "dur" (seconds on screen); the last fills the piece. Segments inside a piece are joined by the same 0.4 s fade.
  "key" (seconds into the piece) or "key_mark" (a take.json mark, for the first segment) is the beat's key moment.

Rules from the plan: piece = 0.4 s lead-in + the voice line + 0.6 s tail; the voice starts 0.4 s into its piece; the
caption shows from the voice start to 0.3 s after its end (a text-card beat shows its caption as the card itself);
pieces at 1x only, joined by 0.4 s xfade=fade (never fadewhite, never a dip to black); a 2.5 s title card (no voice);
the end card held until 2.5 s after the last voice line, picture and sound fading out together over the last 0.5 s.
Output H.264 (libx264 CRF 18, yuv420p, 25 fps), AAC 160k, +faststart: <out-dir>/<file> from beats.json.
Writes <work>/timeline.json and <work>/build/filters.txt (every ffmpeg command of the build; check.py reads both).
"""
import argparse
import hashlib
import json
import os
import shlex
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import still  # noqa: E402

FADE = 0.4
LEAD = 0.4
TAIL = 0.6
CAP_AFTER = 0.3
TITLE = 2.5
END_HOLD = 2.5
FADE_OUT = 0.5
FPS = 25
NORM = 'scale=1920:1080:force_original_aspect_ratio=decrease:flags=lanczos,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x070b14,fps=25,format=yuv420p'
ENC = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '12', '-pix_fmt', 'yuv420p', '-r', str(FPS), '-an']
LOG = []


def run(cmd):
    LOG.append(' '.join(shlex.quote(c) for c in cmd))
    subprocess.run(cmd, check=True)


def probe_dur(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                         check=True, capture_output=True, text=True).stdout.strip()
    return float(out)


def take_marks(take):
    tj = os.path.join(os.path.dirname(take), 'take.json')
    if not os.path.exists(tj):
        raise SystemExit(f'no take.json beside {take}')
    with open(tj, encoding='utf-8') as f:
        t = json.load(f)
    if t.get('bad') or t.get('thrown_away'):
        raise SystemExit(f'take {take} was thrown away (pre-check found something readable)')
    if t.get('precheck_total', 0) != 0:
        raise SystemExit(f'take {take} has a non-zero pre-check')
    return t.get('marks_video_s') or t.get('marks_rel_s') or {}, t


def card_clip(png, dur, out):
    run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-t', f'{dur:.3f}',
         '-i', png, '-vf', NORM, '-t', f'{dur:.3f}', *ENC, out])


def make_piece(bid, spec, length, work, cards):
    bdir = os.path.join(work, 'build')
    segs = spec['segments']
    if not segs:
        raise SystemExit(f'{bid}: no segments')
    durs = [s.get('dur') for s in segs]
    if any(d is None for d in durs[:-1]):
        raise SystemExit(f'{bid}: every segment but the last needs dur')
    last = length - sum(durs[:-1]) + FADE * (len(segs) - 1)
    if segs[-1].get('dur') is not None and abs(segs[-1]['dur'] - last) > 0.01:
        raise SystemExit(f'{bid}: the last segment fills the piece ({last:.2f} s); leave its dur out')
    durs[-1] = last
    if min(durs) < FADE + 0.2:
        raise SystemExit(f'{bid}: a segment is too short ({min(durs):.2f} s)')
    clips, info = [], []
    key = spec.get('key')
    for k, (s, d) in enumerate(zip(segs, durs)):
        out = os.path.join(bdir, f'seg-{bid}-{k + 1}.mp4')
        start_in_piece = sum(durs[:k]) - FADE * k
        if 'take' in s:
            take = s['take']
            marks, _ = take_marks(take)
            if 'in' in s:
                t_in = float(s['in'])
            else:
                if s.get('in_mark') not in marks:
                    raise SystemExit(f'{bid}: mark {s.get("in_mark")} not in {take}')
                t_in = marks[s['in_mark']] + float(s.get('in_offset', 0))
            t_in = max(0.0, t_in)
            avail = probe_dur(take)
            if t_in + d > avail + 0.02:
                raise SystemExit(f'{bid}: take {os.path.basename(take)} has {avail - t_in:.2f} s after in={t_in:.2f}, needs {d:.2f}')
            run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-ss', f'{t_in:.3f}', '-i', take, '-t', f'{d:.3f}',
                 '-vf', NORM, *ENC, out])
            if k == 0 and key is None and spec.get('key_mark'):
                if spec['key_mark'] not in marks:
                    raise SystemExit(f'{bid}: key mark {spec["key_mark"]} not in {take}')
                key = marks[spec['key_mark']] - t_in
            info.append({'kind': 'take', 'source': os.path.abspath(take), 'in': round(t_in, 3), 'out': round(t_in + d, 3),
                         'speed': 1, 'piece_from': round(start_in_piece, 3), 'piece_to': round(start_in_piece + d, 3)})
        elif 'still' in s:
            r = still.make(out, d, [s['still']])
            LOG.append(f'# still.py {s["still"]} {d:.3f}s filter: {r["filter"]}')
            info.append({'kind': 'still', 'source': r['crops'][0]['src'], 'window': r['crops'][0]['window'], 'in': 0.0,
                         'out': round(d, 3), 'speed': 1, 'piece_from': round(start_in_piece, 3), 'piece_to': round(start_in_piece + d, 3)})
        elif 'card' in s:
            png = os.path.join(cards, f'text-{bid}.png')
            if not os.path.exists(png):
                raise SystemExit(f'{bid}: missing {png} (cards.mjs)')
            card_clip(png, d, out)
            info.append({'kind': 'card', 'source': os.path.abspath(png), 'in': 0.0, 'out': round(d, 3), 'speed': 1,
                         'piece_from': round(start_in_piece, 3), 'piece_to': round(start_in_piece + d, 3)})
        else:
            raise SystemExit(f'{bid}: segment {k + 1} is not take/still/card')
        clips.append(out)
    piece = os.path.join(bdir, f'piece-{bid}.mp4')
    if len(clips) == 1:
        os.replace(clips[0], piece)
    else:
        ins, graph, prev, acc = [], [], '0:v', durs[0]
        for c in clips:
            ins += ['-i', c]
        for k in range(1, len(clips)):
            off = acc - FADE
            graph.append(f'[{prev}]settb=AVTB[a{k}];[{k}:v]settb=AVTB[b{k}];[a{k}][b{k}]xfade=transition=fade:duration={FADE}:offset={off:.3f}[x{k}]')
            prev = f'x{k}'
            acc = off + durs[k]
        run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(graph), '-map', f'[{prev}]',
             '-t', f'{length:.3f}', *ENC, piece])
    if key is None:
        raise SystemExit(f'{bid}: no key moment (key or key_mark)')
    if not (0 <= key <= length):
        raise SystemExit(f'{bid}: key moment {key:.2f} s is outside the piece ({length:.2f} s)')
    return piece, info, key


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--video', type=int, required=True)
    ap.add_argument('--work', required=True)
    ap.add_argument('--out-dir', default=os.path.expanduser('~/.cache/vs12/out'))
    ap.add_argument('--beats', default=os.path.join(os.path.dirname(HERE), 'beats.json'))
    a = ap.parse_args()
    with open(a.beats, encoding='utf-8') as f:
        data = json.load(f)
    video = next((v for v in data['videos'] if v['n'] == a.video), None)
    if not video:
        raise SystemExit(f'no video {a.video}')
    work = os.path.abspath(os.path.expanduser(a.work))
    cards = os.path.join(work, 'cards')
    os.makedirs(os.path.join(work, 'build'), exist_ok=True)
    with open(os.path.join(work, 'voice', 'durations.json'), encoding='utf-8') as f:
        durations = json.load(f)
    with open(os.path.join(work, 'pieces.json'), encoding='utf-8') as f:
        pieces = json.load(f)['beats']

    # check inputs first
    for b in video['beats']:
        if b['id'] not in durations:
            raise SystemExit(f'no voice for {b["id"]}')
        if durations[b['id']]['say'] != b['say']:
            raise SystemExit(f'voice {b["id"]} was made from other words than beats.json')
        if b['id'] not in pieces:
            raise SystemExit(f'no piece spec for {b["id"]}')
        if b['src'] != 'card' and not os.path.exists(os.path.join(cards, f'cap-{b["id"]}.png')):
            raise SystemExit(f'no caption cap-{b["id"]}.png')
    for c in ('title.png', 'end.png'):
        if not os.path.exists(os.path.join(cards, c)):
            raise SystemExit(f'missing card {c}')

    bdir = os.path.join(work, 'build')
    title = os.path.join(bdir, 'piece-title.mp4')
    card_clip(os.path.join(cards, 'title.png'), TITLE + FADE, title)
    items = [{'kind': 'title', 'file': title, 'length': TITLE + FADE,
              'segments': [{'kind': 'card', 'source': os.path.join(cards, 'title.png'), 'in': 0.0, 'out': TITLE + FADE, 'speed': 1}]}]
    for b in video['beats']:
        v = durations[b['id']]['seconds']
        length = round(LEAD + v + TAIL, 3)
        piece, segs, key = make_piece(b['id'], pieces[b['id']], length, work, cards)
        items.append({'kind': 'beat', 'id': b['id'], 'src': b['src'], 'changes': b['changes'], 'file': piece, 'length': length,
                      'segments': segs, 'key_in_piece': round(key, 3), 'voice_seconds': v, 'cap': b['cap'], 'say': b['say']})
    end_len = END_HOLD - (TAIL - FADE)  # the end card starts crossfading 0.2 s after the last line ends
    endp = os.path.join(bdir, 'piece-end.mp4')
    card_clip(os.path.join(cards, 'end.png'), end_len, endp)
    items.append({'kind': 'end', 'file': endp, 'length': end_len,
                  'segments': [{'kind': 'card', 'source': os.path.join(cards, 'end.png'), 'in': 0.0, 'out': end_len, 'speed': 1}]})

    # timeline
    t = 0.0
    for i, it in enumerate(items):
        it['start'] = round(t, 3)
        it['end'] = round(t + it['length'], 3)
        t = t + it['length'] - FADE
    total = round(items[-1]['end'], 3)
    for it in items:
        if it['kind'] != 'beat':
            continue
        vs = it['start'] + LEAD
        it['voice'] = {'file': os.path.join(work, 'voice', f'{it["id"]}.wav'), 'start': round(vs, 3), 'end': round(vs + it['voice_seconds'], 3)}
        if it['src'] == 'card':
            it['caption'] = {'on': round(vs, 3), 'off': round(vs + it['voice_seconds'] + CAP_AFTER, 3), 'as': 'text card'}
        else:
            it['caption'] = {'on': round(vs, 3), 'off': round(vs + it['voice_seconds'] + CAP_AFTER, 3), 'png': os.path.join(cards, f'cap-{it["id"]}.png')}
        it['key'] = round(it['start'] + it['key_in_piece'], 3)
        for s in it['segments']:
            s['video_from'] = round(it['start'] + s['piece_from'], 3)
            s['video_to'] = round(it['start'] + s['piece_to'], 3)

    # final assembly
    ins, graph = [], []
    for it in items:
        ins += ['-i', it['file']]
    nv = len(items)
    for i in range(nv):
        graph.append(f'[{i}:v]settb=AVTB,fps=25,format=yuv420p[p{i}]')
    prev = 'p0'
    for i in range(1, nv):
        graph.append(f'[{prev}][p{i}]xfade=transition=fade:duration={FADE}:offset={items[i]["start"]:.3f}[x{i}]')
        prev = f'x{i}'
    idx = nv
    for it in items:
        if it['kind'] == 'beat' and 'png' in it['caption']:
            ins += ['-i', it['caption']['png']]
            c = it['caption']
            graph.append(f"[{prev}][{idx}:v]overlay=0:0:enable='between(t,{c['on']:.3f},{c['off']:.3f})'[c{idx}]")
            prev = f'c{idx}'
            idx += 1
    graph.append(f'[{prev}]fade=t=out:st={total - FADE_OUT:.3f}:d={FADE_OUT}[vout]')
    alabels = []
    for it in items:
        if it['kind'] != 'beat':
            continue
        ins += ['-i', it['voice']['file']]
        ms = int(round(it['voice']['start'] * 1000))
        graph.append(f'[{idx}:a]aresample=48000,adelay={ms}:all=1[a{idx}]')
        alabels.append(f'[a{idx}]')
        idx += 1
    graph.append(f'{"".join(alabels)}amix=inputs={len(alabels)}:normalize=0:duration=longest,apad=whole_dur={total:.3f},'
                 f'afade=t=out:st={total - FADE_OUT:.3f}:d={FADE_OUT}[aout]')
    os.makedirs(a.out_dir, exist_ok=True)
    out = os.path.join(a.out_dir, video['file'])
    run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(graph), '-map', '[vout]',
         '-map', '[aout]', '-t', f'{total:.3f}', '-r', str(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
         '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', out])
    sha = hashlib.sha256(open(out, 'rb').read()).hexdigest()
    timeline = {'video': a.video, 'file': out, 'title': video['title'], 'seconds': total, 'sha256': sha, 'fps': FPS,
                'crossfade': FADE, 'lead_in': LEAD, 'tail': TAIL, 'caption_after': CAP_AFTER, 'fade_out': FADE_OUT,
                'filters': os.path.join(bdir, 'filters.txt'), 'pieces': [{k: v for k, v in it.items() if k != 'say'} for it in items]}
    with open(os.path.join(work, 'timeline.json'), 'w', encoding='utf-8') as f:
        json.dump(timeline, f, indent=1)
    with open(os.path.join(bdir, 'filters.txt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(LOG) + '\n')
    print(json.dumps({'file': out, 'seconds': total, 'beats': [it['id'] for it in items if it['kind'] == 'beat'], 'sha256': sha[:16]}))


if __name__ == '__main__':
    main()
