import { LETTERS, TREE } from '../../../data/yatra/kala';
import { art, card, choose, el, say, two } from '../../dhara/kit';
import { pager, press } from '../../prachin/tools';
import shapes from '../lipi.json';
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '0 0 360 476', class: 'scripts', role: 'group', 'aria-label': two('लिपियों का वृक्ष', 'The tree of scripts') }), told = card(), where = Object.fromEntries(TREE.map((t) => [t.id, t])); let letter = 0, at = 0;
  const S = shapes as Record<string, Record<string, string>>;
  const branches = TREE.filter((t) => t.up).map((t) => { const p = where[t.up]!, h = t.y - p.y; return { t, e: art('path', { class: 'branch', d: `M${p.x} ${p.y}C${p.x} ${p.y + h * 0.7} ${t.x} ${t.y - h * 0.45} ${t.x} ${t.y}` }) }; });
  const nodes = TREE.map((t, i) => { const glyph = art('path', { class: 'glyph', transform: 'scale(0.3)' }), g = art('g', { class: 'node', transform: `translate(${t.x} ${t.y})`, ...press(say(t.name), () => go(i)) }, art('circle', { r: 25 }), glyph, art('text', { y: 39 }, say(t.name))); return { g, glyph }; });
  pic.append(...branches.map((x) => x.e), ...nodes.map((n) => n.g));
  const big = art('svg', { viewBox: '-60 -60 120 120', class: 'one-letter', 'aria-hidden': 'true' }, art('path'));
  const go = (i: number) => {
    at = (i + TREE.length) % TREE.length; const t = TREE[at]!, line = new Set<string>(); let q: string = t.id; while (q) { line.add(q); q = where[q]!.up; }
    nodes.forEach((n, k) => { n.g.classList.toggle('on', k === at); n.g.classList.toggle('kin', line.has(TREE[k]!.id)); }); branches.forEach((b) => b.e.classList.toggle('kin', line.has(b.t.id)));
    big.firstElementChild!.setAttribute('d', S[t.id]![LETTERS[letter]![0]]!); told.replaceChildren(el('div', { class: 'letter-card' }, big, el('div', {}, el('h3', {}, say(t.name)), el('p', {}, say(t.what)))));
  };
  const dress = (i: number) => { letter = i; nodes.forEach((n, k) => n.glyph.setAttribute('d', S[TREE[k]!.id]![LETTERS[i]![0]]!)); go(at); };
  const row = choose(two('अक्षर', 'Letter'), LETTERS.map((l) => el('span', { class: 'verse-type' }, two(l[1], `${l[1]} ${l[2]}`))), dress); host.append(el('div', { class: 'pair' }, el('div', {}, row.row, pic), el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); dress(0);
};
