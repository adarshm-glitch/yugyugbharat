#!/usr/bin/env python3
"""The presenter's recordings, cut into chapters.

  python3 tools/vani.py <page> <recording> [--again <chapter>…] [--try]

One recording holds all the chapters of one page in the order of tools/vani/hi.txt, with about five seconds of silence
between them. A chapter that was spoken a second time is named after --again, once for every extra time, and the last one is kept.
Every chapter is freed of hum and hiss, brought to the same loudness (-16 LUFS), trimmed and saved as
src/audio/vani/hi/<page>/<chapter>.mp3. --try only shows where it would cut.
"""
import argparse, json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
RATE = 16000


def chapters(page):
    found, here = [], False
    for line in (ROOT / 'tools/vani/hi.txt').read_text(encoding='utf8').splitlines():
        if line.startswith('## '):
            here = line[3:].split('|')[0].strip() == page
        elif here and line.startswith('= '):
            found.append([line[2:].split('|')[0].strip(), 0])
        elif here and line and line[0] != '#':
            found[-1][1] = len(line.split())
    return found


def run(*args):
    done = subprocess.run(['ffmpeg', '-hide_banner', '-nostdin', *args], capture_output=True, text=True)
    if done.returncode:
        sys.exit(done.stderr[-800:])
    return done.stderr


def spoken(file):
    """[from, to] in seconds of every stretch of speech, and the pause before each. The limit lies between the room's own noise and the voice."""
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-i', file, '-ac', '1', '-ar', str(RATE), '-af', 'highpass=f=90', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    import array, math
    s = array.array('h'); s.frombytes(raw[:len(raw) // 2 * 2]); n = RATE // 50
    level = [20 * math.log10(max(1, (sum(x * x for x in s[i:i + n]) / n) ** 0.5) / 32768) for i in range(0, len(s) - n, n)]
    ordered = sorted(level); room, voice = ordered[len(ordered) // 20], ordered[len(ordered) * 9 // 10]
    limit, parts = room + (voice - room) * 0.27, []
    for i, v in enumerate(level):
        if v <= limit:
            continue
        if parts and i / 50 - parts[-1][1] < 0.5:
            parts[-1][1] = (i + 1) / 50
        else:
            parts.append([i / 50, (i + 1) / 50])
    # A lone click or breath shorter than a quarter of a second is not speech.
    parts = [q for q in parts if q[1] - q[0] >= 0.25]
    return parts, room, voice, len(s) / RATE


def main():
    a = argparse.ArgumentParser(); a.add_argument('page'); a.add_argument('recording'); a.add_argument('--again', nargs='*', default=[]); a.add_argument('--try', dest='only', action='store_true'); a = a.parse_args()
    page = a.page.strip('/'); wanted = chapters(page)
    if not wanted:
        sys.exit(f'no page {page} in tools/vani/hi.txt')
    order = [c for c in wanted for _ in range(1 + a.again.count(c[0]))]
    parts, room, voice, whole = spoken(a.recording)
    if len(parts) < len(order):
        sys.exit(f'{len(parts)} stretches of speech for {len(order)} chapters')
    gaps = sorted(((parts[i + 1][0] - parts[i][1], i) for i in range(len(parts) - 1)), reverse=True)
    cuts = sorted(i for _, i in gaps[:len(order) - 1]); kept = min((g for g, _ in gaps[:len(order) - 1]), default=99); next_one = gaps[len(order) - 1][0] if len(gaps) >= len(order) else 0
    print(f'{whole:.0f} s, room {room:.0f} dB, voice {voice:.0f} dB; shortest pause between chapters {kept:.1f} s, longest inside one {next_one:.1f} s')
    if voice - room < 20:
        print('CARE: the room is loud beside the voice')
    if kept < next_one + 0.8:
        print('CARE: a pause inside a chapter is nearly as long as one between chapters; look at the lengths below')
    edges = [0, *[i + 1 for i in cuts], len(parts)]
    takes = {}
    for (name, words), i, j in zip(order, edges, edges[1:]):
        start, stop = parts[i][0], parts[j - 1][1]; takes[name] = (start, stop)
        pace = words / (stop - start) * 60
        print(f'  {name:14} {start:7.1f}–{stop:7.1f}  {stop - start:5.1f} s  {pace:4.0f} words a minute{"" if 60 < pace < 190 else "  CARE: is this the whole chapter?"}')
    if a.only:
        return
    out = ROOT / 'src/audio/vani/hi' / page; out.mkdir(parents=True, exist_ok=True)
    clean = f'highpass=f=75,afftdn=nr=10:nf={max(-80, min(-20, room)):.0f},acompressor=threshold=-22dB:ratio=2.2:attack=12:release=220'
    for name, (start, stop) in takes.items():
        since, till = max(0, start - 0.4), min(whole, stop + 0.6)
        cut = ['-ss', f'{since:.2f}', '-to', f'{till:.2f}', '-i', a.recording]
        measured = json.loads(re.search(r'\{[^{}]*\}\s*$', run(*cut, '-af', f'{clean},loudnorm=print_format=json', '-ac', '1', '-f', 'null', '-'))[0])
        gain = f"volume={-16 - float(measured['input_i']):.2f}dB,alimiter=limit=0.84:attack=4:release=60:level=false"
        run('-y', *cut, '-af', f'{clean},{gain},afade=t=in:d=0.12,afade=t=out:st={till - since - 0.3:.2f}:d=0.3', '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '80k', '-map_metadata', '-1', str(out / f'{name}.mp3'))
    print(f'{len(takes)} chapters in {out.relative_to(ROOT)}, {sum(f.stat().st_size for f in out.glob("*.mp3")) // 1024} KB')


main()
