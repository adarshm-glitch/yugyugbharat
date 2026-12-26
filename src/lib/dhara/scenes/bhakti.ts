import { STREAMS, VOICES } from '../../../data/dhara/places';
import { art, card, choose, count, el, push, say, slide, two } from '../kit';
import { india, spotOf } from '../map';
import { sound } from '../sound';

type Stream = keyof typeof STREAMS;
const KEYS = Object.keys(STREAMS) as Stream[];
const TONGUE: Record<string, string> = { deva: 'sa', tamil: 'ta', kannada: 'kn', telugu: 'te', malayalam: 'ml', gujarati: 'gu', odia: 'or', bangla: 'bn' };
/** The sampradaya alone, without what stands after the colon. */
const sect = (v: (typeof VOICES)[number]) => say(v.way).split(':')[0]!;
/** The true places, eased apart until no two lamps touch: many of them lived in the same town. */
const SEATS = (() => {
  const true_ = VOICES.map((v) => spotOf(v.at)), p = true_.map(([x, y], i) => [x + Math.cos(i * 2.4) * 0.4, y + Math.sin(i * 2.4) * 0.4] as [number, number]);
  for (let round = 0; round < 160; round++) for (let i = 0; i < p.length; i++) {
    for (let j = 0; j < i; j++) { const dx = p[i]![0] - p[j]![0], dy = p[i]![1] - p[j]![1], d = Math.hypot(dx, dy) || 0.01, push = (9.4 - d) / 2; if (push > 0) { p[i]![0] += (dx / d) * push; p[i]![1] += (dy / d) * push; p[j]![0] -= (dx / d) * push; p[j]![1] -= (dy / d) * push; } }
    p[i]![0] += (true_[i]![0] - p[i]![0]) * 0.02; p[i]![1] += (true_[i]![1] - p[i]![1]) * 0.02;
  }
  return p;
})();

export default (host: HTMLElement) => {
  const { pic, top } = india(two('आचार्यों और भक्तों का मानचित्र', 'A map of acharyas and devotees')), told = card(), web = art('g', { class: 'web' }), ways = el('div', { class: 'ways' });
  pic.insertBefore(web, top); pic.classList.add('dark');
  let shown = VOICES.map((_, i) => i), at = 0, timer = 0;

  const label = (s: Stream | undefined) => el('span', {}, s ? el('i', { class: s }) : '', `${s ? say(STREAMS[s]) : two('सब', 'All')} `, el('small', { class: 'num' }, count(s ? VOICES.filter((v) => v.stream === s).length : VOICES.length)));
  const streams = choose(two('परंपरा चुनें', 'Choose a path'), [label(undefined), ...KEYS.map(label)], (i) => { halt(); only(KEYS[i - 1]); sound.note([0, 0, 4, 7, 9, 11, 12][i]!); }, 0, 'chips');

  const name = art('g');
  const lamps = VOICES.map((v, i) => { const [x, y] = SEATS[i]!, g = art('g', { class: `voice ${v.stream}`, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, role: 'button', tabindex: 0, 'aria-label': say(v.name), click: () => { halt(); go(shown.indexOf(i)); }, keydown: (e: KeyboardEvent) => { if (e.key === 'Enter') { halt(); go(shown.indexOf(i)); } } }, art('circle', { r: 7, class: 'touch' }), art('circle', { r: 10, class: 'glow' }), art('circle', { r: 3.4 })); top.append(g); return g; });
  top.append(name);

  let threads: [number, SVGPathElement][] = [], groups = new Map<string, number[]>();
  const only = (s?: Stream) => {
    shown = VOICES.flatMap((v, i) => (!s || v.stream === s ? [i] : [])); lamps.forEach((g, i) => { const out = !shown.includes(i); g.classList.toggle('out', out); g.setAttribute('tabindex', out ? '-1' : '0'); });
    // A thread joins each teacher to the one before in the same sampradaya.
    threads = []; web.replaceChildren(); if (s) shown.forEach((i, k) => { let j = k - 1; while (j >= 0 && sect(VOICES[shown[j]!]!) !== sect(VOICES[i]!)) j--; if (j < 0) return; const [x1, y1] = SEATS[shown[j]!]!, [x2, y2] = SEATS[i]!, q = art('path', { class: VOICES[i]!.stream, pathLength: 1, d: `M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * 0.16} ${(y1 + y2) / 2 - (x2 - x1) * 0.16} ${x2} ${y2}` }); threads.push([k, q]); web.append(q); });
    bar.max = String(shown.length - 1);
    groups = s ? shown.reduce((m, i) => m.set(sect(VOICES[i]!), [...(m.get(sect(VOICES[i]!)) ?? []), i]), new Map<string, number[]>()) : new Map();
    ways.replaceChildren(...(s ? [el('p', { class: 'soft' }, two('इस परंपरा के संप्रदाय और मार्ग', 'Its sampradayas and paths')), el('div', { class: 'row chips' }, ...[...groups].map(([w, all]) => el('button', { type: 'button', class: 'brick', 'aria-pressed': 'false', click: () => { halt(); go(shown.indexOf(all[(all.indexOf(shown[at]!) + 1) % all.length]!)); } }, `${w} `, all.length > 1 ? el('small', { class: 'num' }, count(all.length)) : ''))) ] : []));
    go(0, true);
  };

  /** The name goes to whichever side of the lamp covers the fewest other lamps. */
  const seatName = (i: number) => {
    const [x, y] = SEATS[i]!, t = art('text', { class: 'tag', x: 0, y: 0 }, say(VOICES[i]!.name)); name.replaceChildren(t); const w = t.getComputedTextLength() || 60;
    const best = ([[x + 13, y + 4.5], [x - 13 - w, y + 4.5], [x - w / 2, y - 13], [x - w / 2, y + 22], [x + 8, y - 9], [x + 8, y + 18], [x - 8 - w, y - 9], [x - 8 - w, y + 18]] as const).map(([l, b], n) => ({ l, b, cost: n * 0.3 + (l < 0 || l + w > 352 || b < 14 ? 99 : 0) + shown.filter((j) => { const [a, c] = SEATS[j]!; return j !== i && a > l - 4 && a < l + w + 4 && c > b - 14 && c < b + 5; }).length })).sort((a, c) => a.cost - c.cost)[0]!;
    t.setAttribute('x', best.l.toFixed(1)); t.setAttribute('y', best.b.toFixed(1));
  };
  const go = (k: number, quiet = false) => {
    at = Math.max(0, Math.min(shown.length - 1, k)); const i = shown[at]!, v = VOICES[i]!; bar.value = String(at);
    lamps.forEach((g, j) => { const n = shown.indexOf(j); g.classList.toggle('lit', n >= 0 && n <= at); g.classList.toggle('on', j === i); }); threads.forEach(([n, q]) => q.classList.toggle('lit', n <= at));
    const mine = [...groups.keys()].indexOf(sect(v)); ways.querySelectorAll('button').forEach((q, j) => q.setAttribute('aria-pressed', String(j === mine)));
    seatName(i);
    told.className = `card ${v.stream}`;
    told.replaceChildren(el('p', { class: 'where' }, say(v.when), el('span', {}, `${say(v.place)}, ${say(v.tongue)}`)), el('h3', {}, say(v.name)), el('p', { class: 'way' }, el('i', {}), say(v.way)), el('p', { class: `line ${v.script}`, lang: v.tongue.hi === 'असमिया' ? 'as' : TONGUE[v.script] }, v.says), el('p', {}, say(v.means)));
    if (!quiet) { sound.note([0, 2, 4, 7, 9][at % 5]! + 12 * Math.floor((at % 10) / 5)); sound.ting(0.12, 0.12); }
  };

  const bar = slide(two('समय', 'Time'), VOICES.length - 1, 0, (v) => { halt(); go(v); });
  const halt = () => { clearInterval(timer); timer = 0; start.textContent = two('यात्रा देखिए', 'Watch the journey'); };
  const start = push('', () => { if (timer) { halt(); return; } if (at >= shown.length - 1) go(0); start.textContent = two('रोकिए', 'Stop'); timer = window.setInterval(() => { if (at >= shown.length - 1) halt(); else go(at + 1); }, 2600); }, 'lead');
  const back = push('‹', () => { halt(); go(at - 1); }, 'sq'), on = push('›', () => { halt(); go(at + 1); }, 'sq'); back.setAttribute('aria-label', two('पिछला', 'Previous')); on.setAttribute('aria-label', two('अगला', 'Next'));
  host.append(streams.row, el('div', { class: 'pair' }, pic, el('div', {}, el('div', { class: 'steps' }, back, bar, on), told, el('div', { class: 'row mid' }, start), ways))); halt(); only();
  new IntersectionObserver(([v]) => { if (!v!.isIntersecting && timer) halt(); }).observe(pic);
};
