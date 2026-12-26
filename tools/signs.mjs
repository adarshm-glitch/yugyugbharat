// Puts the line icons that the story pages name ("sign: 'sprout'") into src/lib/yatra/signs.json.
//   node tools/signs.mjs <the icons folder of the package lucide-static, ISC licence>
import fs from 'node:fs';
import path from 'node:path';
const site = path.resolve(import.meta.dirname, '..'), from = process.argv[2]; if (!from) throw new Error('see the first lines of this file');
const names = new Set(), have = new Set(fs.readdirSync(from).map((f) => f.replace('.svg', '')));
for (const f of [...fs.globSync('src/data/yatra/*.ts', { cwd: site }), ...fs.globSync('src/lib/yatra/**/*.ts', { cwd: site }), 'src/data/play/samay.ts'].filter((f) => fs.existsSync(path.join(site, f)))) for (const [, q] of fs.readFileSync(path.join(site, f), 'utf8').matchAll(/'([a-z][a-z0-9]*(?:-[a-z0-9]+)*)'/g)) if (have.has(q)) names.add(q);
const out = Object.fromEntries([...names].sort().map((n) => [n, fs.readFileSync(path.join(from, `${n}.svg`), 'utf8').replace(/<!--.*?-->/gs, '').replace(/^[\s\S]*?<svg[\s\S]*?>|<\/svg>\s*$/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim()]));
fs.writeFileSync(`${site}/src/lib/yatra/signs.json`, `${JSON.stringify(out, null, 1)}\n`); console.log(names.size, 'signs');
