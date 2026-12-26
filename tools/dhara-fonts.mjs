// Letters for /dhara/ and /prachin/: Tiro Devanagari Sanskrit for verses and names, and the few letters each saint's line needs.
//   FONT_FOLDER=<as in tools/fonts.mjs> node tools/dhara-fonts.mjs <a clone of github.com/google/fonts>
// Run it after changing a verse in src/data/dhara/ or src/data/prachin/.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
const site = path.resolve(import.meta.dirname, '..'), out = `${site}/src/fonts/dhara`, google = process.argv[2], work = process.env.FONT_FOLDER;
if (!google || !work) throw new Error('see the first lines of this file');
const subset = (await import(createRequire(path.join(work, 'package.json')).resolve('subset-font'))).default;
fs.mkdirSync(out, { recursive: true });
const read = (p) => fs.readFileSync(path.join(site, p), 'utf8');
const files = [...fs.globSync('src/data/dhara/*.ts', { cwd: site }), ...fs.globSync('src/lib/dhara/**/*.ts', { cwd: site }), ...fs.globSync('src/components/dhara/*', { cwd: site }), ...fs.globSync('src/data/prachin/*.ts', { cwd: site }), ...fs.globSync('src/lib/prachin/**/*.ts', { cwd: site }), ...fs.globSync('src/components/prachin/*', { cwd: site }), ...fs.globSync('src/data/yatra/*.ts', { cwd: site }), ...fs.globSync('src/lib/yatra/**/*.ts', { cwd: site }), 'src/lib/khoj.ts', 'src/data/play/rajya.json', 'src/lib/yatra/lipi.json', 'src/pages/[...lang]/dhara.astro', 'public/dhara/rigveda.json'];
const used = new Set(files.map(read).join(''));
const between = (from, a, b) => [...from].filter((c) => c.codePointAt(0) >= a && c.codePointAt(0) <= b).join('');
const write = async (name, font, text, variationAxes) => {
  const data = await subset(fs.readFileSync(font), text, { targetFormat: 'woff2', ...(variationAxes && { variationAxes }) });
  fs.writeFileSync(`${out}/${name}.woff2`, data);
  console.log(name.padEnd(12), `${Math.round(data.length / 1024)} KB`, new Set(text).size, 'letters');
};
const latin = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('') + '’‘“”–—…×−āīūṛṝḷṃṁḥṅñṭḍṇśṣĀĪŪṚṂṄÑṬḌṆŚṢ';
// Tiro has over a thousand joined letters. Every word of the page is shaped once, and only the glyphs that came up on the way are kept.
const hb = await import(path.join(work, 'node_modules/harfbuzzjs/dist/index.mjs'));
const { convert } = (await import(path.join(work, 'node_modules/fontverter/index.js'))).default;
const tiro = await convert(fs.readFileSync(path.join(google, 'ofl/tirodevanagarisanskrit/TiroDevanagariSanskrit-Regular.ttf')), 'truetype');
const shaper = new hb.Font(new hb.Face(new hb.Blob(new Uint8Array(tiro))));
const glyphs = new Set();
for (const word of new Set(files.map(read).join(' ').match(/[\u0900-\u097f\u1cd0-\u1cff\u200c\u200d]+/g))) {
  const buffer = new hb.Buffer(); buffer.addText(word); buffer.guessSegmentProperties();
  for (const step of hb.shapeWithTrace(shaper, buffer, [], 0, hb.TracePhase.DONT_STOP)) if (step.glyphs) for (const g of step.t) glyphs.add(g.g);
  for (const g of buffer.getGlyphInfos()) glyphs.add(g.codepoint);
}
{
  const { instance: { exports: w } } = await WebAssembly.instantiate(fs.readFileSync(path.join(work, 'node_modules/harfbuzzjs/dist/harfbuzz-subset.wasm')));
  w._initialize();
  const input = w.hb_subset_input_create_or_fail(), at = w.malloc(tiro.byteLength);
  new Uint8Array(w.memory.buffer).set(new Uint8Array(tiro), at);
  const face = w.hb_face_create(w.hb_blob_create(at, tiro.byteLength, 2, 0, 0), 0);
  const features = w.hb_subset_input_set(input, 6); w.hb_set_clear(features); w.hb_set_invert(features);
  w.hb_subset_input_set_flags(input, w.hb_subset_input_get_flags(input) | 0x200 | 0x1);
  const letters = `${between(used, 0x900, 0x97f)}${between(used, 0x1cd0, 0x1cff)}\u200c\u200d₹०१२३४५६७८९${latin}`;
  for (const c of letters) w.hb_set_add(w.hb_subset_input_unicode_set(input), c.codePointAt(0));
  for (const g of glyphs) w.hb_set_add(w.hb_subset_input_glyph_set(input), g);
  const blob = w.hb_face_reference_blob(w.hb_subset_or_fail(face, input)), from = w.hb_blob_get_data(blob, 0);
  const data = await convert(Buffer.from(new Uint8Array(w.memory.buffer).slice(from, from + w.hb_blob_get_length(blob))), 'woff2');
  fs.writeFileSync(`${out}/tiro.woff2`, data);
  console.log('tiro'.padEnd(12), `${Math.round(data.length / 1024)} KB`, glyphs.size, 'glyphs');
}
const places = new Set(read('src/data/dhara/places.ts'));
for (const [name, a, b, noto] of [['tamil', 0xb80, 0xbff, 'tamil'], ['kannada', 0xc80, 0xcff, 'kannada'], ['telugu', 0xc00, 0xc7f, 'telugu'], ['malayalam', 0xd00, 0xd7f, 'malayalam'], ['odia', 0xb00, 0xb7f, 'oriya'], ['bangla', 0x980, 0x9ff, 'bengali'], ['gujarati', 0xa80, 0xaff]]) {
  const own = noto && path.join(work, `node_modules/@fontsource-variable/noto-sans-${noto}/files/noto-sans-${noto}-${noto}-wght-normal.woff2`), folder = path.join(google, `ofl/notosans${name}`);
  await write(name, own || path.join(folder, fs.readdirSync(folder).find((f) => f.endsWith('.ttf'))), `${between(places, a, b)} \u200c\u200d`, own ? { wght: 500 } : { wght: 500, wdth: 100 });
}
