// Makes the letters of every script that a language in src/languages uses. Run it after adding a language:
//   npm run fonts
// It fetches the open fonts (Noto Sans for reading, Anek for titles) into a folder outside the site and writes two small files per script.
// At the end it runs tools/name.mjs, which draws the site's name and the names of the eras.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

const site = path.resolve(import.meta.dirname, '..');
const out = path.join(site, 'src/fonts');
const scripts = JSON.parse(fs.readFileSync(`${out}/scripts.json`, 'utf8'));
const folder = `${site}/src/languages`;
const languages = fs.readdirSync(folder).map((f) => ({ code: f.replace('.json', ''), ...JSON.parse(fs.readFileSync(`${folder}/${f}`, 'utf8')) }));
const used = [...new Set(languages.map((l) => l.language.script))].filter((s) => s !== 'latin');
const only = process.argv.slice(2);

const work = process.env.FONT_FOLDER ?? path.join(os.tmpdir(), 'yugyugbharat-fonts');
fs.mkdirSync(work, { recursive: true });
const need = ['subset-font', ...used.flatMap((s) => [scripts[s].text, scripts[s].title].map((f) => `@fontsource-variable/${f}`)), '@fontsource-variable/anek-devanagari'];
if (!need.every((n) => fs.existsSync(path.join(work, 'node_modules', n)))) {
  if (!fs.existsSync(path.join(work, 'package.json'))) fs.writeFileSync(path.join(work, 'package.json'), '{"private":true}');
  execFileSync('npm', ['install', '--silent', ...need], { cwd: work, stdio: 'inherit' });
}
const subset = (await import(createRequire(path.join(work, 'package.json')).resolve('subset-font'))).default;
const open = (font, part, axis) => fs.readFileSync(path.join(work, `node_modules/@fontsource-variable/${font}/files/${font}-${part}-${axis}-normal.woff2`));
const letters = (range) =>
  range.split(',').flatMap((r) => {
    const [a, b = a] = r.trim().replace('U+', '').split('-').map((x) => parseInt(x, 16));
    return Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i));
  }).join('');
const growing = { wght: { min: 300, max: 800 }, wdth: { min: 75, max: 125 } };
const write = async (name, font, text, variationAxes) => {
  const data = await subset(font, text, { targetFormat: 'woff2', ...(variationAxes && { variationAxes }) });
  fs.writeFileSync(`${out}/${name}.woff2`, data);
  console.log(`${name}.woff2`.padEnd(28), `${Math.round(data.length / 1024)} KB`);
};

for (const script of used.filter((s) => !only.length || only.includes(s))) {
  const { text, title, part, range } = scripts[script] ?? {};
  if (!text) throw new Error(`add “${script}” to src/fonts/scripts.json first`);
  const all = letters(range);
  await write(`text-${script}`, open(text, part, 'wght'), all, { wght: { min: 400, max: 760 } });
  await write(`title-${script}`, open(title, part, 'wdth'), all, { wght: 700, wdth: 100 });
}
const abc = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i, 97 + i)).join('') + ' ';
if (!only.length) await write('display-latin', open('anek-devanagari', 'latin', 'wdth'), abc, growing);
process.env.FONT_FOLDER = work;
await import('./name.mjs');
