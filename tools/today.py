#!/usr/bin/env python3
"""Reads and changes public/data/today.json, the data of the page "Aaj Ka Bharat".

  python3 tools/today.py show projects              id, group, name, percent and date of every row of a table
  python3 tools/today.py show projects chip-jewar   one whole row
  python3 tools/today.py apply edits.json           makes the changes, or none if anything is wrong
  python3 tools/today.py split <folder>             one JSON file per table, for the copy in the Claude dashboard
  python3 tools/today.py join <folder>              the way back, if the copy is ever newer than this file

edits.json is a list:
  {"table": "projects", "id": "vindhya", "set": {"pct": 12, "as_of": "2027-01-03"}, "remove": ["tag"]}
  {"table": "projects", "id": "new-row", "new": true, "set": {…every field…}}
  {"table": "pending", "id": "neva", "to": "projects", "set": {…}}     moves a row once it has a source
  {"table": "changes", "id": "2026-10-01-x", "delete": true}
docs/weekly.md explains every field.
"""
import json, pathlib, re, sys

FILE = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'data' / 'today.json'
CATS = set('''up exp sxp ring city bro gan brh tun rail hsr rrts vb stn metro rope ind dam pow port air
umit park dcor natl
court land digi gsys bldg welf taxx griev cyber
schm mob plant pel chip aiq quan tel pharma chem mach nrg space jet mis matl'''.split())
KINDS = set('infra tech meter num fund bars phase'.split())
GROUPS = set('econ trade prod power health soc inv up digi welf cour tele tnrg tdef net'.split())


def load():
    return json.loads(FILE.read_text(encoding='utf-8'))


def save(data):
    dump = lambda r: json.dumps(r, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    FILE.write_text('{\n' + ',\n'.join(f'"{t}":[\n' + ',\n'.join(map(dump, rows)) + '\n]' for t, rows in data.items()) + '\n}\n', encoding='utf-8')


def wrong(data):
    seen = {}
    ids = {r['id'] for t in ('projects', 'pending') for r in data[t]}
    for table in ('projects', 'pending'):
        for r in data[table]:
            if r['id'] in seen:
                yield f'{r["id"]} is in {seen[r["id"]]} and in {table}'
            seen[r['id']] = table
            if r.get('cat') not in CATS:
                yield f'{r["id"]}: no group “{r.get("cat")}” on the page'
            if r.get('kind') not in KINDS:
                yield f'{r["id"]}: kind “{r.get("kind")}”'
            if r.get('phase') not in ('pre', 'on', 'done'):
                yield f'{r["id"]}: phase “{r.get("phase")}”'
            if table == 'projects' and not str(r.get('url', '')).startswith('http'):
                yield f'{r["id"]}: a row in projects needs a source link'
            if r.get('pct') is not None and not 0 <= float(r['pct']) <= 100:
                yield f'{r["id"]}: pct {r["pct"]}'
            if r.get('kind') == 'tech' and len(r.get('steps', '?????')) != 5:
                yield f'{r["id"]}: steps needs five signs'
            if r.get('kind') == 'meter' and not (r.get('pct') is not None or r.get('have') is not None and r.get('need')):
                yield f'{r["id"]}: a meter needs pct, or have and need'
    for r in data['lines']:
        if r.get('city') not in ids:
            yield f'line {r["id"]}: no city row “{r.get("city")}”'
    for r in data['changes']:
        if r.get('pid') not in ids:
            yield f'change {r["id"]}: no row “{r.get("pid")}”'
    for r in data['stats']:
        if r.get('g') not in GROUPS:
            yield f'figure {r["id"]}: no group “{r.get("g")}” on the page'
        points = [q.split('|') for q in str(r.get('s', '')).split(';')]
        if any(len(q) != 2 or not re.match(r'^\d{4}(-\d\d|M\d+)?(~.+)?$', q[0]) for q in points):
            yield f'figure {r["id"]}: s is not “year|value;…”'
        elif float(points[-1][1]) != float(r['v']):
            yield f'figure {r["id"]}: v is {r["v"]} but s ends with {points[-1][1]}'
    for table, rows in data.items():
        for r in rows:
            for key, v in r.items():
                if key.startswith('url') and 'claude.ai/' in str(v):
                    yield f'{table}/{r["id"]}: visitors cannot open {v}'


def apply(path):
    data = load()
    for e in json.loads(pathlib.Path(path).read_text(encoding='utf-8')):
        rows = data[e['table']]
        row = next((r for r in rows if r['id'] == e['id']), None)
        if e.get('new'):
            if row:
                sys.exit(f'{e["id"]} already exists in {e["table"]}')
            row = {'id': e['id']}
            rows.append(row)
        elif not row:
            sys.exit(f'no row {e["id"]} in {e["table"]}')
        if e.get('delete'):
            rows.remove(row)
            continue
        row.update(e.get('set', {}))
        for key in e.get('remove', []):
            row.pop(key, None)
        if e.get('to'):
            rows.remove(row)
            data[e['to']].append(row)
    for rows in data.values():
        rows.sort(key=lambda r: r['id'])
    problems = list(wrong(data))
    if problems:
        sys.exit('nothing written:\n' + '\n'.join(problems))
    save(data)
    print('rows', {t: len(rows) for t, rows in data.items()})


def split(folder):
    folder = pathlib.Path(folder)
    folder.mkdir(parents=True, exist_ok=True)
    for table, rows in load().items():
        (folder / f'{table}.json').write_text(json.dumps(rows, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        print((folder / f'{table}.json').resolve(), len(rows), 'rows')


def join(folder):
    data = {t: json.loads((pathlib.Path(folder) / f'{t}.json').read_text(encoding='utf-8')) for t in load()}
    problems = list(wrong(data))
    if problems:
        sys.exit('nothing written:\n' + '\n'.join(problems))
    save(data)


def show(table, row_id=None):
    for r in load()[table]:
        if row_id:
            if r['id'] == row_id:
                print(json.dumps(r, ensure_ascii=False, indent=1))
        else:
            print(' | '.join(str(r.get(k, '')) for k in ('id', 'cat', 'g', 'name', 'phase', 'kind', 'pct', 'v', 'as_of', 'seen')))


if __name__ == '__main__':
    if sys.argv[1:2] == ['apply'] and len(sys.argv) == 3:
        apply(sys.argv[2])
    elif sys.argv[1:2] in (['split'], ['join']) and len(sys.argv) == 3:
        {'split': split, 'join': join}[sys.argv[1]](sys.argv[2])
    elif sys.argv[1:2] == ['show'] and len(sys.argv) in (3, 4):
        show(*sys.argv[2:])
    else:
        sys.exit(__doc__)
