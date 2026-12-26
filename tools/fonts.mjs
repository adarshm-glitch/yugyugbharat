// Makes the letters of every script that a language in src/languages uses. Run it after adding a language:
//   npm run fonts
// It fetches the open fonts (Noto Sans for reading, Anek for titles) into a folder outside the site and writes three small files per script.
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
const { hi: hindiName, en: englishName } = JSON.parse(fs.readFileSync(`${site}/src/data/words.json`, 'utf8')).site;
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
const hb = await import(path.join(work, 'node_modules/harfbuzzjs/dist/index.mjs'));
const { convert } = (await import(path.join(work, 'node_modules/fontverter/index.js'))).default;
/** How wide the site's name is, in letter heights, with each word as narrow or wide as Mark.astro sets it. */
const STYLE = [[300, 75], [520, 96], [800, 125]];
const wide = async (font, name) => {
  const face = new hb.Face(new hb.Blob(new Uint8Array(await convert(font, 'truetype'))));
  return name.split(' ').reduce((sum, word, i) => {
    const f = new hb.Font(face);
    f.setVariations([['wght', STYLE[i]?.[0] ?? 800], ['wdth', STYLE[i]?.[1] ?? 125]].map(([tag, value]) => new hb.Variation(tag, value)));
    const b = new hb.Buffer();
    b.addText(word);
    b.guessSegmentProperties();
    hb.shape(f, b);
    return sum + b.getGlyphPositions().reduce((w, p) => w + p.xAdvance, 0) / face.upem + (i ? 0.25 : 0);
  }, 0);
};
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
  const names = languages.filter((l) => l.language.script === script).map((l) => (l.code === 'hi' ? hindiName : l.phrases[hindiName] ?? '')).join(' ');
  await write(`text-${script}`, open(text, part, 'wght'), all, { wght: { min: 400, max: 760 } });
  await write(`title-${script}`, open(title, part, 'wdth'), all, { wght: 700, wdth: 100 });
  await write(`mark-${script}`, open(title, part, 'wdth'), names || hindiName, growing);
}
const abc = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i, 97 + i)).join('') + ' ';
const widths = {};
for (const l of languages) {
  const { title = 'anek-devanagari', part = 'latin' } = scripts[l.language.script] ?? {};
  const name = { hi: hindiName, en: englishName }[l.code] ?? l.phrases[hindiName];
  if (name) widths[l.code] = +(await wide(open(title, part, 'wdth'), name)).toFixed(2);
}
fs.writeFileSync(`${out}/names.json`, `${JSON.stringify(widths, null, 1)}\n`);
if (!only.length) await write('display-latin', open('anek-devanagari', 'latin', 'wdth'), abc, growing);
