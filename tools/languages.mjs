// Keeps every language in step with the site's Hindi. docs/languages.md explains the whole of it.
//
//   npm run languages                       how complete each language is
//   npm run languages -- missing kn         the phrases Kannada still needs, each with its English
//   npm run languages -- missing kn to.json the same, as a file ready to be filled in
//   npm run languages -- add kn new.json    adds {"हिन्दी": "ಕನ್ನಡ", …} after checking numbers, signs and letters
//   npm run languages -- missing all to.json    what every language needs, in one file: {"हिन्दी": {"en": "…", "bn": "", …}}
//   npm run languages -- add all to.json        adds that file to every language
//   npm run languages -- new gu "ગુજરાતી" Gujarati gujarati    starts a language
//   npm run languages -- tidy               drops phrases the site no longer uses, in every language
import fs from 'node:fs';
import path from 'node:path';
import { inCode, inPage } from '../src/dashboard/literals.js';
import { finder, HINDI, key, pairs } from '../src/lib/phrases.js';

const site = path.resolve(import.meta.dirname, '..');
const read = (p) => JSON.parse(fs.readFileSync(path.join(site, p), 'utf8'));
const folder = 'src/languages';
const j = JSON.stringify;
const lines = (o) => Object.entries(o).map(([k, v]) => `${j(k)}: ${j(v)}`).join(',\n');
const save = (code, f) => {
  const sorted = Object.fromEntries(Object.entries(f.phrases).sort(([a], [b]) => (a < b ? -1 : 1)));
  const page = f.page ? `"page": {\n${lines(f.page)}\n},\n` : '';
  fs.writeFileSync(path.join(site, folder, `${code}.json`), `{\n"language": ${JSON.stringify(f.language, null, 1)},\n"places": {\n${lines(f.places)}\n},\n${page}"phrases": {\n${lines(sorted)}\n}\n}\n`);
};
const open = (code) => {
  try { return read(`${folder}/${code}.json`); } catch (e) { throw new Error(`cannot read ${folder}/${code}.json: ${e.message}`); }
};
const codes = fs.readdirSync(path.join(site, folder)).map((f) => f.replace('.json', '')).filter((c) => c !== 'hi');
const english = open('en');

/** Everything the site says: Hindi → English. `project` marks what only the dashboard's data says. */
const said = () => {
  const all = new Map();
  const put = (hi, en, project = false, inline = false) => {
    const t = hi.trim();
    if (HINDI.test(t) && !(all.has(t) && !all.get(t).project)) all.set(t, { en, project, inline });
  };
  const inEnglish = finder({ ...english, months: english.language.months });
  for (const dir of ['src/data', 'src/data/topics', 'src/data/before', 'src/data/play'])
    for (const f of fs.readdirSync(path.join(site, dir)).filter((f) => f.endsWith('.json'))) {
      const data = read(`${dir}/${f}`);
      pairs(data, ({ hi, en }) => put(hi, en, false, true));
      if (Array.isArray(data) && Array.isArray(data[0])) data.forEach(([, hi, en]) => put(hi, en, false, true));
    }
  const own = (t) => { put(t, english.page?.[t] ?? inEnglish(t)); return ''; };
  inPage(fs.readFileSync(path.join(site, 'src/dashboard/body.html'), 'utf8'), own);
  inCode(fs.readFileSync(path.join(site, 'src/dashboard/script.js'), 'utf8'), own, () => '', () => '');
  const today = read('public/data/today.json');
  const stats = new Set(['gdp-growth', 'fdi', 'jandhan', 'metro', 'mob-prod']);
  for (const [table, rows] of Object.entries(today))
    for (const row of rows)
      for (const [k, v] of Object.entries(row))
        if (typeof v === 'string' && HINDI.test(v)) put(v, inEnglish(v), !(table === 'stats' && stats.has(row.id) && (k === 'name' || k === 'unit')));
  return all;
};

/** The parts one language cannot say yet, as language files list them: Hindi → English of the same part. */
const missing = (file, all) => {
  const find = finder({ ...file, months: file.language.months });
  const toEnglish = finder({ ...english, months: english.language.months });
  const out = new Map();
  for (const [hi, { en, project, inline }] of all) {
    if (inline && file === english) continue;
    if (project && file.language.details) continue;
    if (english.places[hi] && file.language.details) continue;
    find(hi, (part) => { const k = key(part); if (!out.has(k)) out.set(k, part === hi ? en : toEnglish(part) ?? ''); });
  }
  return out;
};
const wrong = (hi, text, script) => {
  const count = (s) => (s.match(/#/g)?.length ?? 0) + (s.match(/\{\d\}/g)?.length ?? 0);
  if (!text.trim()) return 'empty';
  if (count(hi) !== count(text)) return 'numbers differ';
  if ((hi.match(/@/g)?.length ?? 0) !== (text.match(/@/g)?.length ?? 0)) return 'months differ';
  if (/\d/.test(text.replace(/\{\d\}/g, ''))) return 'write # for a number';
  const names = (s) => (s.match(/\{[a-z]+\}/g) ?? []).sort().join();
  if (names(hi) !== names(text)) return `these must stay as they are: ${names(hi)}`;
  if (/^[%₹✓◐✗]/.test(hi) && text[0] !== hi[0] && !/^[%₹]/.test(hi)) return `must begin with ${hi[0]}`;
  if (/^%/.test(hi) && !/^%/.test(text)) return 'must begin with %';
  if (/[|;]/.test(hi) !== /[|;]/.test(text)) return '| and ; must match';
  const range = read('src/fonts/scripts.json')[script]?.range;
  const letters = range?.split(',').map((r) => r.replace('U+', '').split('-').map((x) => parseInt(x, 16)));
  const bad = [...text].find((c) => /[\u0900-\u0dff]/.test(c) && !(letters ?? []).some(([a, b = a]) => c.codePointAt(0) >= a && c.codePointAt(0) <= b));
  return bad ? `“${bad}” is not a letter of this script` : '';
};

const [what, code, ...rest] = process.argv.slice(2);
const fail = (m) => { console.error(m); process.exit(1); };
if (!what) {
  const all = said();
  for (const c of ['en', ...codes.filter((c) => c !== 'en')]) {
    const f = c === 'en' ? english : open(c);
    const left = missing(f, all).size;
    const n = Object.keys(f.phrases).length + Object.keys(f.places).length;
    console.log(`${c.padEnd(4)}${f.language.english.padEnd(12)}${String(Math.floor((100 * n) / (n + left || 1))).padStart(4)}%  ${left ? `${left} phrases to add` : 'complete'}${f.language.review ? ', waiting for a reader' : ''}`);
  }
} else if (what === 'missing' && code === 'all') {
  const all = said();
  const need = {};
  for (const c of ['en', ...codes.filter((c) => c !== 'en')])
    for (const [hi, en] of missing(c === 'en' ? english : open(c), all)) {
      need[hi] ??= { en: c === 'en' ? '' : en };
      if (c !== 'en') need[hi][c] = '';
    }
  const count = Object.keys(need).length;
  if (rest[0] && count) fs.writeFileSync(rest[0], `{\n${Object.entries(need).map(([k, v]) => `${j(k)}: ${j(v)}`).join(',\n')}\n}\n`);
  else Object.entries(need).forEach(([hi, v]) => console.log(`${hi}  →  ${v.en}  (${Object.keys(v).filter((c) => c !== 'en' || !v.en).join(' ')})`));
  console.log(`${count} phrases to add`);
} else if (what === 'missing') {
  const left = Object.fromEntries(missing(code === 'en' ? english : open(code), said()));
  if (rest[0]) fs.writeFileSync(rest[0], `{\n${lines(left)}\n}\n`);
  else Object.entries(left).forEach(([hi, en]) => console.log(`${hi}  →  ${en}`));
  console.log(`${code}: ${Object.keys(left).length} phrases to add`);
} else if (what === 'add') {
  const given = JSON.parse(fs.readFileSync(rest[0], 'utf8'));
  const all = said();
  // For "all", each language takes its own column; an English text that exists already is only shown there as a help.
  const parts = code !== 'all' ? [[code, given]] : [...new Set(Object.values(given).flatMap(Object.keys))].map((c) => [c, Object.fromEntries(Object.entries(given).filter(([hi, t]) => c in t && !(c === 'en' && finder({ ...english, months: english.language.months })(hi) !== undefined)).map(([hi, t]) => [hi, t[c]]))]);
  const faults = [];
  const ready = parts.map(([c, add]) => {
    const file = c === 'en' ? english : open(c);
    for (const [hi, t] of Object.entries(add)) {
      const plain = c === 'en' && !/#/.test(t);
      const w = wrong(plain ? hi : key(hi), t, file.language.script);
      if (w && !(c === 'en' && w === 'write # for a number')) faults.push(`  ${c}  ${hi} | ${t}: ${w}`);
      else (english.places[hi] && c !== 'en' ? file.places : file.phrases)[plain ? hi : key(hi)] = t;
    }
    return [c, file, Object.keys(add).length];
  });
  if (faults.length) fail(`nothing added:\n${faults.join('\n')}`);
  for (const [c, file, n] of ready) {
    save(c, file);
    console.log(`${c}: added ${n}, ${missing(file, all).size} still to add`);
  }
} else if (what === 'new') {
  const [name, name2, script] = rest;
  if (!/^[a-z]{2,3}$/.test(code ?? '') || !script) fail('npm run languages -- new <code> "<its own name>" <English name> <script>');
  if (!read('src/fonts/scripts.json')[script]) fail(`add “${script}” to src/fonts/scripts.json first`);
  if (codes.includes(code)) fail(`${code} exists already`);
  const order = Math.max(...codes.map((c) => open(c).language.order)) + 1;
  const names = (o) => Array.from({ length: o.length }, (_, i) => new Intl.DateTimeFormat(code, o.of(i)).format(o.day(i)));
  const months = names({ length: 12, of: () => ({ month: 'long', timeZone: 'UTC' }), day: (i) => new Date(Date.UTC(2023, i, 1)) });
  const weekdays = names({ length: 7, of: () => ({ weekday: 'long', timeZone: 'UTC' }), day: (i) => new Date(Date.UTC(2023, 0, 1 + i)) });
  save(code, { language: { name, english: name2, order, script, locale: `${code}-IN`, review: true, months, weekdays }, places: {}, phrases: {} });
  console.log(`src/languages/${code}.json is ready. Next, as docs/languages.md says:
  1. check its months and weekdays
  2. npm run fonts                                 its letters; the site then builds with ${name}, in English until phrases are added
  3. npm run languages -- missing ${code} ${code}.json   fill the file in, then
     npm run languages -- add ${code} ${code}.json
  4. npm run fonts && npm run build && npm run pictures -- ${code}`);
} else if (what === 'tidy') {
  const all = said();
  for (const c of codes) {
    const f = open(c);
    const used = new Set();
    // A phrase is used if finding every text of the site touches it.
    const spy = new Proxy(f.phrases, { get: (o, k) => { if (o[k] !== undefined) used.add(k); return o[k]; } });
    const find = finder({ phrases: spy, places: f.places, months: f.language.months });
    for (const hi of all.keys()) find(hi);
    const n = Object.keys(f.phrases).length;
    f.phrases = Object.fromEntries(Object.entries(f.phrases).filter(([k]) => used.has(k)));
    save(c, f);
    console.log(`${c}: ${n - Object.keys(f.phrases).length} dropped`);
  }
} else fail('unknown command, see the top of tools/languages.mjs');
