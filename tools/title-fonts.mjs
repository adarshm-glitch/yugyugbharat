// Makes the small title fonts. Run from an empty folder:
//   npm i subset-font @fontsource-variable/anek-devanagari && node <this file> <site folder>/src/fonts
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const load = createRequire(path.resolve('package.json'));
const subset = (await import(load.resolve('subset-font'))).default;
const from = path.resolve('node_modules/@fontsource-variable/anek-devanagari/files/anek-devanagari-');
const out = process.argv[2] ?? '.';
const growing = { wght: { min: 300, max: 800 }, wdth: { min: 75, max: 125 } };

// Every heading set in the display face: the names in src/data/topics, the chapters, and the fixed titles.
const site = path.resolve(out, '..', '..');
const topics = fs.readdirSync(`${site}/src/data/topics`).map((f) => JSON.parse(fs.readFileSync(`${site}/src/data/topics/${f}`, 'utf8')).name);
const chapters = fs.readFileSync(`${site}/src/lib/chapters.ts`, 'utf8');
const hindi = [...topics.map((n) => n.hi), chapters.replace(/[^\u0900-\u097f ]/g, ''), 'युग युग भारत आज का भारत मेरे समय से बूझो तो जानें राज्यों की दौड़ प्रमाण तब और अब इस बीच देश में स्मरणीय दिन'].join(' ');
const letters = (text) => [...new Set(text)].join('');
const english = [...Array(26).keys()].map((i) => String.fromCharCode(65 + i, 97 + i)).join('') + ' ';

const files = [
  ['mark-devanagari', 'devanagari', 'युग भारत', growing],
  ['display-devanagari', 'devanagari', letters(hindi), { wght: 700, wdth: 100 }],
  ['display-latin', 'latin', english, growing],
];
for (const [name, script, text, variationAxes] of files) {
  const font = await subset(fs.readFileSync(`${from}${script}-wdth-normal.woff2`), text, { targetFormat: 'woff2', variationAxes });
  fs.writeFileSync(path.join(out, `${name}.woff2`), font);
  console.log(name, font.length, 'bytes');
}
