// The three pictures that most chapters of the story pages are made of: a road that is walked, a map that moves with the years, and a ring of parts.
import type { Both } from '../i18n';
import { art, card, el, glide, later, push, say, slide, still, two } from '../dhara/kit';
import { atlas, label, light, pager, spotOf } from '../prachin/tools';
import own from './own.json';
import signs from './signs.json';
export type Spot = readonly [number, number];
export interface Stop { at: Spot; name: Both; when?: Both; what: Both }
/** One window of the map: x, y, width, height in the field of `spotOf`. */
export type View = readonly [number, number, number, number];
const seen = (v: View) => v.join(' ');
export const lines = (when: string, name: string, what: string, more?: Node | string) => [el('p', { class: 'where' }, when), el('h3', {}, name), el('p', {}, what), ...(more ? [more] : [])];

/** A road from place to place. Each step draws the next stretch, and "चलिए" walks all of it. */
export const journey = (host: HTMLElement, o: { label: string; view: View; size: number; stops: readonly Stop[]; go: string; bend?: number; mark?: string; under?: (top: SVGGElement) => void; note?: string }) => {
  const { pic, top } = atlas(o.label, seen(o.view)), told = card(), name = art('g'), W: [number, number] = [o.view[0], o.view[0] + o.view[2]], k = o.view[2] / 244; pic.style.setProperty('--w', String(Math.min(1, k * 1.4))); let at = 0, walk = 0;
  o.under?.(top);
  const legs = o.stops.slice(1).map((s, i) => { const [x, y] = spotOf(o.stops[i]!.at), [a, c] = spotOf(s.at), b = (o.bend ?? 0.12) * (i % 2 ? -1 : 1); return art('path', { class: 'leg', pathLength: 1, d: `M${x} ${y}Q${(x + a) / 2 - (c - y) * b} ${(y + c) / 2 + (a - x) * b} ${a} ${c}`, 'stroke-width': (2.6 * k).toFixed(2) }); });
  const dots = o.stops.map((s, i) => light(s.at, say(s.name), () => { rest(); go(i); }, 3.2 * k));
  const lamp = art('g', { class: 'walker' }, art('circle', { r: 9 * k, class: 'aura' }), art('path', { d: o.mark ?? 'M0 -8C4 -4 5.500 -1 5.500 2A5.500 5.500 0 0 1 -5.500 2C-5.500 -1 -4 -4 0 -8Z', transform: `scale(${k.toFixed(3)})` }));
  top.append(...legs, ...dots, name, lamp);
  const go = (i: number) => {
    at = (i + o.stops.length) % o.stops.length; const s = o.stops[at]!, [x, y] = spotOf(s.at);
    legs.forEach((l, n) => l.classList.toggle('on', n < at)); dots.forEach((d, n) => { d.classList.toggle('lit', n < at); d.classList.toggle('on', n === at); });
    lamp.style.transform = `translate(${x.toFixed(1)}px, ${(y - 7 * k).toFixed(1)}px)`; name.replaceChildren(label(s.at, say(s.name), W, o.size));
    told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / ${o.stops.length}`, ...(s.when ? [el('span', {}, say(s.when))] : [])), el('h3', {}, say(s.name)), el('p', {}, say(s.what)));
  };
  const step = () => { if (at >= o.stops.length - 1) { rest(); return; } go(at + 1); walk = later(still ? 1.2 : 3.2, step); };
  const rest = () => { clearTimeout(walk); walk = 0; start.textContent = o.go; };
  const start = push(o.go, () => { if (walk) { rest(); return; } if (at >= o.stops.length - 1) go(0); start.textContent = two('रुकिए', 'Pause'); walk = later(0.5, step); }, 'lead');
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, start, ...pager((d) => { rest(); go(at + d); })), ...(o.note ? [el('p', { class: 'soft' }, o.note)] : [])))); go(0);
};

export interface Event { at: Spot; name: Both; from: number; to?: number; when?: Both; what: Both; kind?: string }
/** A map that moves with the years: what has happened is lit. The slider, the arrows and the points all move the same year. */
export const ages = (host: HTMLElement, o: { label: string; view: View; size: number; list: readonly Event[]; min: number; max: number; step?: number; year: (y: number) => string; go: string; start?: number; kinds?: Record<string, Both>; under?: (top: SVGGElement) => ((y: number) => void) | void }) => {
  const { pic, top } = atlas(o.label, seen(o.view)), told = card(), name = art('g'), year = el('p', { class: 'huge num' }), W: [number, number] = [o.view[0], o.view[0] + o.view[2]], k = o.view[2] / 340, moved = o.under?.(top); let at = -1, stop = () => {};
  const dots = o.list.map((x, i) => { const d = light(x.at, say(x.name), () => { stop(); show(i); }, 4.4 * k); if (x.kind) d.classList.add(`k-${x.kind}`); return d; }); top.append(...dots, name);
  const paint = (y: number) => { year.textContent = o.year(y); dots.forEach((d, i) => { const x = o.list[i]!; d.classList.toggle('yet', x.from > y); d.classList.toggle('lit', x.from <= y && (x.to ?? y) >= y); d.classList.toggle('gone', x.to !== undefined && x.to < y); }); moved?.(y); };
  const read = (i: number) => { at = i; const x = o.list[i]!; dots.forEach((d, n) => d.classList.toggle('on', n === i)); name.replaceChildren(label(x.at, say(x.name), W, o.size)); told.replaceChildren(el('p', { class: 'where num' }, x.when ? say(x.when) : o.year(x.from), ...(x.kind && o.kinds ? [el('span', {}, say(o.kinds[x.kind]!))] : [])), el('h3', {}, say(x.name)), el('p', {}, say(x.what))); };
  /** A point that is touched brings its own year with it when the slider stands before it. */
  const show = (i: number) => { const x = o.list[i]!; if (+bar.value < x.from || (x.to !== undefined && +bar.value > x.to)) { bar.value = String(x.from); paint(+bar.value); } read(i); };
  /** The first of the latest happenings of a year. */
  const newest = (y: number) => { let best = -1; o.list.forEach((x, i) => { if (x.from <= y && (best < 0 || x.from > o.list[best]!.from)) best = i; }); return best; };
  const move = (y: number) => { paint(y); const i = newest(y); if (i >= 0 && o.list[i]!.from !== o.list[at]?.from) read(i); };
  const bar = slide(o.year(0).replace(/[\d० ]+/g, '') || two('वर्ष', 'Year'), o.max, o.min, (v) => { stop(); move(v); }, o.min, o.step ?? 1); bar.setAttribute('aria-label', two('वर्ष', 'Year'));
  const play = push(o.go, () => { stop(); const from = +bar.value >= o.max ? o.min : +bar.value; let last = NaN; stop = glide(from, o.max, Math.max(4, (18 * (o.max - from)) / (o.max - o.min)), (v) => { const y = Math.round(v / (o.step ?? 1)) * (o.step ?? 1); if (y !== last) { last = y; bar.value = String(y); move(y); } }); }, 'lead');
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, year, el('div', { class: 'steps' }, bar), told, el('div', { class: 'row' }, play, ...pager((d) => { stop(); show((at + d + o.list.length) % o.list.length); })), ...(o.kinds ? [el('p', { class: 'soft keys' }, ...Object.entries(o.kinds).map(([id, n]) => el('span', {}, el('i', { class: `k-${id}` }), say(n))))] : []))));
  const first = o.start ?? o.max; bar.value = String(first); paint(first); read(Math.max(0, newest(first)));
};

/** A ring cut into parts, each as long as its share. Returns the drawing; `set` lights one part. */
export const ring = (name: string, parts: readonly { size: number; name: string; tag?: string }[], pick: (i: number) => void, o: { inner?: number; outer?: number; gap?: number } = {}) => {
  const { inner = 96, outer = 150, gap = 0.012 } = o, sum = parts.reduce((a, p) => a + p.size, 0), pic = art('svg', { viewBox: '-160 -160 320 320', class: 'ringed', role: 'group', 'aria-label': name }), core = art('g', { class: 'core' }); let a = -Math.PI / 2;
  const p = (r: number, t: number) => `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
  const all = parts.map((q, i) => { const w = (q.size / sum) * Math.PI * 2, s = a + gap, z = a + w - gap, m = a + w / 2, big = z - s > Math.PI ? 1 : 0; a += w; return art('g', { class: 'part', role: 'button', tabindex: 0, 'aria-label': q.name, click: () => set(i), keydown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(i); } } }, art('path', { d: `M${p(inner, s)}L${p(outer, s)}A${outer} ${outer} 0 ${big} 1 ${p(outer, z)}L${p(inner, z)}A${inner} ${inner} 0 ${big} 0 ${p(inner, s)}Z` }), ...(q.tag ? [art('text', { x: ((inner + outer) / 2) * Math.cos(m), y: ((inner + outer) / 2) * Math.sin(m) + 5 }, q.tag)] : [])); });
  const set = (i: number) => { all.forEach((g, n) => g.classList.toggle('on', n === i)); all[i]!.classList.add('seen'); pick(i); }; pic.append(...all, core);
  return { pic, core, set, all };
};
/** Today's figures, put on the page when it was built (live.ts). */
export const live = () => JSON.parse(document.querySelector<HTMLElement>('[data-walk]')?.dataset.live ?? '{}') as Record<string, string>;
/** Places on a map that need no year: arrows and touches go from one to the next. */
export const places = (host: HTMLElement, o: { label: string; view: View; size: number; list: readonly { at: Spot; name: Both; when?: Both; what: Both; kind?: string }[]; kinds?: Record<string, Both>; under?: (top: SVGGElement) => void; extra?: (Node | string)[]; start?: number }) => {
  const { pic, top } = atlas(o.label, seen(o.view)), told = card(), name = art('g'), W: [number, number] = [o.view[0], o.view[0] + o.view[2]], k = o.view[2] / 340, n = o.list.length; let at = 0; o.under?.(top);
  const dots = o.list.map((x, i) => { const d = light(x.at, say(x.name), () => go(i), 4.4 * k); d.classList.add('lit'); if (x.kind) d.classList.add(`k-${x.kind}`); return d; }); top.append(...dots, name);
  const go = (i: number) => { at = (i + n) % n; const x = o.list[at]!; dots.forEach((d, m) => d.classList.toggle('on', m === at)); name.replaceChildren(label(x.at, say(x.name), W, o.size)); told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / ${n}`, ...(x.when ? [el('span', {}, say(x.when))] : x.kind && o.kinds ? [el('span', {}, say(o.kinds[x.kind]!))] : [])), el('h3', {}, say(x.name)), el('p', {}, say(x.what))); };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d))), ...(o.kinds ? [el('p', { class: 'soft keys' }, ...Object.entries(o.kinds).map(([id, m]) => el('span', {}, el('i', { class: `k-${id}` }), say(m))))] : []), ...(o.extra ?? [])))); go(o.start ?? 0);
};
/** A line icon by its name; tools/signs.mjs collects them. */
export const sign = (name: string, look = '') => { const s = art('svg', { viewBox: '0 0 24 24', class: `sign ${look}`.trim(), 'aria-hidden': 'true' }); s.innerHTML = (own as Record<string, string>)[name] ?? (signs as Record<string, string>)[name] ?? ''; return s; };
/** A grid of icons with names; the chosen one is lit. */
export const board = (group: string, list: readonly { sign: string; name: Both; top?: string }[], pick: (i: number) => void, look = '') => {
  const all = list.map((x, i) => el('button', { type: 'button', class: 'stampy', 'aria-pressed': 'false', click: () => set(i) }, sign(x.sign), ...(x.top ? [el('b', { class: 'num' }, x.top)] : []), el('span', {}, say(x.name))));
  const set = (i: number) => { all.forEach((q, n) => q.setAttribute('aria-pressed', String(n === i))); all[i]!.classList.add('seen'); pick(i); };
  return { grid: el('div', { class: `stamps ${look}`.trim(), role: 'group', 'aria-label': group }, ...all), set, all };
};
