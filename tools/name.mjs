// The site's name as drawings, and the letters of the names of the eras.
// "npm run fonts" runs it at its end. Run it after changing the site's name, the name of an era or a section of "प्राचीन भारत", or after adding a language.
// It takes the faces from a clone of github.com/google/fonts, its own or the one in GOOGLE_FONTS.
// Rozha One for Devanagari and Latin, Noto Serif at its heaviest for the other scripts, all under the SIL Open Font Licence.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
const site = path.resolve(import.meta.dirname, '..'), out = `${site}/src/fonts`, work = process.env.FONT_FOLDER ?? path.join(os.tmpdir(), 'yugyugbharat-fonts');
const subset = (await import(createRequire(path.join(work, 'package.json')).resolve('subset-font'))).default;
const hb = await import(path.join(work, 'node_modules/harfbuzzjs/dist/index.mjs'));
const FACE = { devanagari: ['rozhaone'], latin: ['rozhaone'], bangla: ['notoserifbengali', 900], tamil: ['notoseriftamil', 900], telugu: ['notoseriftelugu', 900], kannada: ['notoserifkannada', 900], malayalam: ['notoserifmalayalam', 900], odia: ['notoseriforiya', 700], gujarati: ['notoserifgujarati', 900], gurmukhi: ['notoserifgurmukhi', 900] };
const google = process.env.GOOGLE_FONTS ?? path.join(work, 'google-fonts');
if (!fs.existsSync(google)) {
  execFileSync('git', ['clone', '-q', '--depth', '1', '--filter=blob:none', '--sparse', 'https://github.com/google/fonts', google], { stdio: 'inherit' });
  execFileSync('git', ['-C', google, 'sparse-checkout', 'set', ...new Set(Object.values(FACE).map(([f]) => `ofl/${f}`))], { stdio: 'inherit' });
}
/** Top and bottom of the line that the letters hang from, in thousandths of the letter height, read off the two faces. */
const LINE = { devanagari: [-560, -540], bangla: [-622, -536] };
const open = (script) => {
  const [folder, weight] = FACE[script] ?? (() => { throw new Error(`no face for ${script} in tools/name.mjs`); })();
  const dir = path.join(google, 'ofl', folder), file = fs.readdirSync(dir).find((f) => f.endsWith('.ttf') && !/Italic/.test(f));
  return { data: fs.readFileSync(path.join(dir, file)), weight };
};
const words = JSON.parse(fs.readFileSync(`${site}/src/data/words.json`, 'utf8'));
const files = fs.readdirSync(`${site}/src/languages`).map((f) => ({ code: f.replace('.json', ''), ...JSON.parse(fs.readFileSync(`${site}/src/languages/${f}`, 'utf8')) }));
const say = (l, both) => (l.code === 'hi' ? both.hi : l.code === 'en' ? both.en : l.phrases[both.hi] ?? both[l.language.fallback ?? 'en']);

const kept = `${site}/src/data/prachin/names.json`, extra = fs.existsSync(kept) ? JSON.parse(fs.readFileSync(kept, 'utf8')) : [];
const names = {};
for (const l of files) {
  const { script } = l.language, { data, weight } = open(script), face = new hb.Face(new hb.Blob(new Uint8Array(data))), font = new hb.Font(face), em = face.upem;
  if (weight) font.setVariations([new hb.Variation('wght', weight)]);
  let bar = null;
  const drawn = say(l, words.site).split(' ').map((word) => {
    const buffer = new hb.Buffer(); buffer.addText(word); buffer.guessSegmentProperties(); hb.shape(font, buffer);
    const infos = buffer.getGlyphInfos(), at = buffer.getGlyphPositions(); let x = 0, d = '', left = 1e9, right = -1e9, top = 1e9, bottom = -1e9;
    infos.forEach((g, i) => {
      const p = at[i], q = font.glyphToPath(g.codepoint); let k = 0;
      // Font units grow upwards; the drawing's grow downwards, a thousand to the letter height.
      d += q.replace(/-?\d+(\.\d+)?/g, (n) => { const v = k++ % 2 ? -(+n + p.yOffset) : +n + p.xOffset + x, r = Math.round((v * 1000) / em); if (k % 2) { left = Math.min(left, r); right = Math.max(right, r); } else { top = Math.min(top, r); bottom = Math.max(bottom, r); } return `${r} `; }).replace(/ (?=[A-Z])/g, '').trim();
      x += p.xAdvance;
    });
    return { d, left, right, top, bottom };
  });
  if (script in LINE) bar = LINE[script];
  // The widest single word among the names of the eras, in letter heights: tools and pages set the size by it.
  const wide = (text) => Math.max(...text.split(' ').map((word) => { const b = new hb.Buffer(); b.addText(word); b.guessSegmentProperties(); hb.shape(font, b); return b.getGlyphPositions().reduce((sum, q) => sum + q.xAdvance, 0) / em; }));
  names[l.code] = { bar, eras: +Math.max(...Object.values(words.eras).map((e) => wide(say(l, e.name)))).toFixed(2), words: drawn, ...(['hi', 'en'].includes(l.code) && { wide: Object.fromEntries(extra.map((x) => [x[l.code], +wide(x[l.code]).toFixed(2)])) }) };
  console.log(l.code, drawn.map((w) => `${w.right - w.left}×${w.bottom - w.top}`).join(' '), 'line', bar, `${Math.round(JSON.stringify(drawn).length / 1024)} KB`);
}
fs.writeFileSync(`${out}/names.json`, `${JSON.stringify(names)}\n`);

// These letters appear in a few words only, so each word is shaped once and only the glyphs that came up are kept.
const { convert } = (await import(path.join(work, 'node_modules/fontverter/index.js'))).default;
const { instance: { exports: w } } = await WebAssembly.instantiate(fs.readFileSync(path.join(work, 'node_modules/harfbuzzjs/dist/harfbuzz-subset.wasm')));
w._initialize();
const exact = async (font, texts, letters) => {
  const shaper = new hb.Font(new hb.Face(new hb.Blob(new Uint8Array(font)))), glyphs = new Set();
  for (const text of texts) for (const word of text.split(' ')) {
    const buffer = new hb.Buffer(); buffer.addText(word); buffer.guessSegmentProperties();
    for (const step of hb.shapeWithTrace(shaper, buffer, [], 0, hb.TracePhase.DONT_STOP)) if (step.glyphs) for (const g of step.t) glyphs.add(g.g);
    for (const g of buffer.getGlyphInfos()) glyphs.add(g.codepoint);
  }
  const input = w.hb_subset_input_create_or_fail(), at = w.malloc(font.byteLength);
  new Uint8Array(w.memory.buffer).set(new Uint8Array(font), at);
  const face = w.hb_face_create(w.hb_blob_create(at, font.byteLength, 2, 0, 0), 0), features = w.hb_subset_input_set(input, 6);
  w.hb_set_clear(features); w.hb_set_invert(features); w.hb_subset_input_set_flags(input, w.hb_subset_input_get_flags(input) | 0x200 | 0x1);
  for (const c of letters) w.hb_set_add(w.hb_subset_input_unicode_set(input), c.codePointAt(0));
  for (const g of glyphs) w.hb_set_add(w.hb_subset_input_glyph_set(input), g);
  const blob = w.hb_face_reference_blob(w.hb_subset_or_fail(face, input)), from = w.hb_blob_get_data(blob, 0);
  return convert(Buffer.from(new Uint8Array(w.memory.buffer).slice(from, from + w.hb_blob_get_length(blob))), 'woff2');
};
for (const script of new Set(files.map((l) => l.language.script))) {
  const { data, weight } = open(script), mine = files.filter((l) => l.language.script === script);
  const texts = mine.flatMap((l) => [say(l, words.site), ...Object.values(words.eras).map((e) => say(l, e.name)), ...(['hi', 'en'].includes(l.code) ? extra.map((x) => x[l.code]) : [])]);
  const all = `${texts.join('')}${script === 'latin' ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz’-, ' : '\u200c\u200d'}`;
  const font = await convert(weight ? await subset(data, all, { targetFormat: 'truetype', variationAxes: { wght: weight } }) : data, 'truetype');
  const small = script === 'latin' ? await subset(data, all, { targetFormat: 'woff2' }) : await exact(font, texts, all);
  fs.writeFileSync(`${out}/name-${script}.woff2`, small);
  console.log(`name-${script}.woff2`.padEnd(26), `${Math.round(small.length / 1024)} KB`);
}
