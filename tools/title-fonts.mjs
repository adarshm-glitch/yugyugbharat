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

const files = [
  ['mark-devanagari', 'devanagari', 'युग भारत', growing],
  ['display-devanagari', 'devanagari', 'लोग अर्थव्यवस्था खेती बिजली रेल लोकतंत्र आज का भारत स्रोत', { wght: 700, wdth: 100 }],
  ['display-latin', 'latin', 'Yug Yug Bharat People Economy Farming Power Railways Democracy India today Topics Sources Page not found', growing],
];
for (const [name, script, text, variationAxes] of files) {
  const font = await subset(fs.readFileSync(`${from}${script}-wdth-normal.woff2`), text, { targetFormat: 'woff2', variationAxes });
  fs.writeFileSync(path.join(out, `${name}.woff2`), font);
  console.log(name, font.length, 'bytes');
}
