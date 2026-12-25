#!/usr/bin/env python3
"""Keeps the copy of today.json that lives in the Claude dashboard the same as the site.

  python3 tools/mirror.py compare projects=<file> pending=<file> …   what differs, one line per row
  python3 tools/mirror.py take projects=<file> …                     brings the copy's rows into today.json
  python3 tools/mirror.py give <folder> projects=<file> …            writes one file per row to change, and plan.json

Each <file> is one saved table of the copy: one JSON object per line with id, data and version.
All eight tables: board projects pending lines changes stats trade swadeshi.
"take" is only for a week in which the copy was updated and the push to this repository failed.
plan.json holds groups of up to 40 writes {op, path, file_path, ifVersion}, and the rows to delete.
"""
import json, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import today

HOME = {'board': 'data/infra/board', 'projects': 'data/infra/projects', 'pending': 'data/infra/pending', 'lines': 'data/infra/lines',
        'changes': 'data/infra/changes', 'stats': 'data/bharat/stats', 'trade': 'data/bharat/trade', 'swadeshi': 'data/bharat/swadeshi'}


def private(row):
    """Links only the owner can open stay in the copy and never reach the site."""
    n = [k[3:] for k in row if k.startswith('url') and 'claude.ai/' in str(row[k])]
    return {k: row[k] for i in n for k in ('url' + i, 'src' + i) if k in row}


def read(args):
    out = {}
    for arg in args:
        table, _, path = arg.partition('=')
        if table not in HOME:
            sys.exit(f'unknown table: {table}')
        rows = {}
        for line in open(path, encoding='utf-8'):
            if line.lstrip().startswith('{'):
                doc = json.loads(line)
                if isinstance(doc.get('data'), dict):
                    hidden = private(doc['data'])
                    data = {k: v for k, v in doc['data'].items() if k not in hidden}
                    rows[doc.get('id', 'now')] = (data, hidden, doc['version'])
        if not rows:
            sys.exit(f'{path} holds no rows')
        out[table] = rows
    return out


def differ(copy):
    site = today.load()
    for table, rows in copy.items():
        mine = {r['id']: {k: v for k, v in r.items() if k != 'id'} for r in site[table]}
        for row_id in sorted(set(mine) | set(rows)):
            a, b = mine.get(row_id), rows.get(row_id)
            if a is None or b is None or a != {k: v for k, v in b[0].items() if k != 'id'}:
                yield table, row_id, a, b


def main(argv):
    if argv[:1] == ['compare']:
        n = 0
        for table, row_id, a, b in differ(read(argv[1:])):
            n += 1
            print(table, row_id, 'only on the site' if b is None else 'only in the copy' if a is None else sorted(k for k in set(a) | set(b[0]) if a.get(k) != b[0].get(k)))
        print('rows that differ:', n)
    elif argv[:1] == ['take']:
        copy, site = read(argv[1:]), today.load()
        for table, rows in copy.items():
            site[table] = [{**data, 'id': i} for i, (data, _, _) in sorted(rows.items())]
        problems = list(today.wrong(site))
        if problems:
            sys.exit('nothing written:\n' + '\n'.join(problems))
        today.save(site)
    elif argv[:1] == ['give'] and len(argv) > 2:
        folder = pathlib.Path(argv[1]).resolve()
        folder.mkdir(parents=True, exist_ok=True)
        writes, deletes = [], []
        for table, row_id, a, b in differ(read(argv[2:])):
            path = f'{HOME[table]}/{row_id}'
            if a is None:
                deletes.append({'op': 'delete', 'path': path, 'ifVersion': b[2]})
                continue
            file = folder / f'{table}-{row_id}.json'
            file.write_text(json.dumps({**a, **(b[1] if b else {})}, ensure_ascii=False), encoding='utf-8')
            writes.append({'op': 'set', 'path': path, 'file_path': str(file), **({'ifVersion': b[2]} if b else {})})
        plan = {'writes': [writes[i:i + 40] for i in range(0, len(writes), 40)], 'deletes': deletes}
        (folder / 'plan.json').write_text(json.dumps(plan, ensure_ascii=False, indent=0), encoding='utf-8')
        print('writes', len(writes), 'in', len(plan['writes']), 'groups; deletes', len(deletes))
    else:
        sys.exit(__doc__)


if __name__ == '__main__':
    main(sys.argv[1:])
