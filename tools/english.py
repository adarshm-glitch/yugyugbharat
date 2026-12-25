#!/usr/bin/env python3
"""Keeps the dashboard's English in step with its Hindi data.

  python3 tools/english.py                 lists every phrase in public/data/today.json that has no English yet
  python3 tools/english.py add new.json    adds {"हिंदी": "English", ...} to src/dashboard/english.json

A phrase is left out of the list when the site can translate it by itself: places, months and simple units.
"add" refuses an English phrase whose numbers differ from the Hindi.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BOOK = ROOT / 'src' / 'dashboard' / 'english.json'
DATA = ROOT / 'public' / 'data' / 'today.json'
HINDI = re.compile('[\u0900-\u097f]')
# Same lists as MONTHS and UNITS in src/dashboard/index.ts
SIMPLE = set('जनवरी फ़रवरी फरवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर करोड़ लाख एकड़ हेक्टेयर स्टेशन'.split())


def missing(book, data):
    out = []
    for rows in data.values():
        for row in rows:
            for key, v in row.items():
                if not isinstance(v, str) or not HINDI.search(v) or v in book['phrases'] or v in out:
                    continue
                if all(x.strip() in book['places'] for x in v.split(',')):
                    continue
                if all(w in SIMPLE for w in re.findall('[\u0900-\u097f]+', v)):
                    continue
                out.append(v)
    return out


def numbers(s):
    return sorted(re.findall(r'\d+(?:[.,]\d+)*', s))


def main(args):
    book = json.loads(BOOK.read_text(encoding='utf-8'))
    data = json.loads(DATA.read_text(encoding='utf-8'))
    if args[:1] == ['add']:
        new = json.loads(pathlib.Path(args[1]).read_text(encoding='utf-8'))
        for hi, en in new.items():
            if HINDI.search(en) or not en.strip():
                sys.exit(f'not English: {en}')
            if numbers(hi) != numbers(en):
                sys.exit(f'numbers differ: {hi} | {en}')
        book['phrases'].update(new)
        used = {v for rows in data.values() for row in rows for v in row.values() if isinstance(v, str)}
        book['phrases'] = {k: v for k, v in book['phrases'].items() if k in used or k in new}
        j = lambda o: json.dumps(o, ensure_ascii=False)
        part = lambda d: ',\n'.join(f'{j(k)}: {j(v)}' for k, v in d)
        BOOK.write_text('{\n"places": {\n' + part(book['places'].items()) + '\n},\n"phrases": {\n' + part(sorted(book['phrases'].items())) + '\n}\n}\n', encoding='utf-8')
        print('phrases', len(book['phrases']))
    left = missing(book, data)
    print('without English:', len(left))
    for v in left:
        print(' ', v)


if __name__ == '__main__':
    main(sys.argv[1:])
