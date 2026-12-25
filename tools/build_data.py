#!/usr/bin/env python3
"""Builds public/data/today.json from the dashboard's saved tables.

Usage: python3 tools/build_data.py projects=<file> pending=<file> lines=<file> changes=<file> stats=<file> trade=<file> swadeshi=<file> board=<file>

Each file is one table of the Claude dashboard saved as text: one JSON object per line with "id" and "data"
(for board, one line whose data has checked_on). Tables that are not named keep the rows already in it.
One row per line, so every commit shows exactly which project changed.
"""
import json, pathlib, sys

OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'data' / 'today.json'
TABLES = ['board', 'projects', 'pending', 'lines', 'changes', 'stats', 'trade', 'swadeshi']


def read(path):
    rows = []
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if not line.startswith('{'):
            continue
        doc = json.loads(line)
        if isinstance(doc.get('data'), dict):
            rows.append({'id': doc.get('id', 'now'), **doc['data']})
    return sorted(rows, key=lambda r: r['id'])


def clean(row):
    """Visitors cannot open private Claude pages, so those source links are left out."""
    for key in [k for k in row if k.startswith('url') and 'claude.ai/' in str(row[k])]:
        row.pop(key)
        row.pop('src' + key[3:], None)
    return row


def main(args):
    old = json.loads(OUT.read_text(encoding='utf-8')) if OUT.exists() else {}
    new = dict(old)
    for arg in args:
        name, _, path = arg.partition('=')
        if name not in TABLES:
            sys.exit(f'unknown table: {name}')
        new[name] = [clean(r) for r in read(path)]
    for name in TABLES:
        was, now = len(old.get(name, [])), len(new.get(name, []))
        if not now:
            sys.exit(f'{name} is empty: nothing written')
        if name not in ('changes', 'pending') and now < was * 0.9:
            sys.exit(f'{name} fell from {was} to {now} rows: nothing written, check the saved file')
    both = {r['id'] for r in new['projects']} & {r['id'] for r in new['pending']}
    if both:
        sys.exit(f'in projects and pending at once: {sorted(both)}')
    dump = lambda r: json.dumps(r, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    text = '{\n' + ',\n'.join(f'"{n}":[\n' + ',\n'.join(map(dump, new[n])) + '\n]' for n in TABLES) + '\n}\n'
    json.loads(text)
    OUT.write_text(text, encoding='utf-8')
    changed = {n: sum(r not in old.get(n, []) for r in new[n]) for n in TABLES}
    print('rows', {n: len(new[n]) for n in TABLES}, 'changed', changed)


if __name__ == '__main__':
    main(sys.argv[1:])
