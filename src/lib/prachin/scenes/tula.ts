import { GOODS } from '../../../data/prachin/sindhu';
import { art, card, count, el, glide, push, say, two } from '../../dhara/kit';
const UNIT = 0.86, CUBES = [1, 2, 4, 8, 16, 32];
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '0 0 360 226', class: 'scales', role: 'img', 'aria-label': two('तुला', 'A pair of scales') }), told = card();
  const beam = art('path', { class: 'beam', d: 'M52 0Q180 -13 308 0L308 5Q180 -4 52 5Z' }), rod = art('g', {}, beam), pan = () => art('g', {}, art('path', { class: 'cord', d: 'M0 0L-42 76M0 0L42 76M0 0V76' }), art('path', { class: 'dish', d: 'M-52 76H52C44 94 -44 94 -52 76Z' })), left = pan(), right = pan(), heap = art('g', { class: 'heap' }), cubes = art('g', { class: 'cubes' }); left.append(heap); right.append(cubes);
  pic.append(art('path', { class: 'post', d: 'M174 34H186V206H174ZM138 206H222L230 218H130Z' }), rod, art('circle', { cx: 180, cy: 36, r: 8, class: 'pin' }), left, right);
  let at = 0, on = new Set<number>(), tilt = 0, stop = () => {};
  const set = (a: number) => { tilt = a; const r = (a * Math.PI) / 180; rod.setAttribute('transform', `translate(0 40) rotate(${a} 180 0)`); for (const [g, s] of [[left, -1], [right, 1]] as const) g.setAttribute('transform', `translate(${180 + s * 126 * Math.cos(r)} ${42 + s * 126 * Math.sin(r)})`); };
  const keys = CUBES.map((c) => el('button', { type: 'button', class: 'cube', 'aria-pressed': 'false', 'aria-label': two(`बाट ${c}`, `Weight ${c}`), click: () => { if (on.has(c)) on.delete(c); else on.add(c); weigh(); } }, el('i', { style: `--c:${(0.62 + Math.cbrt(c) * 0.42).toFixed(2)}rem` }), el('b', { class: 'num' }, String(c))));
  const weigh = () => {
    const g = GOODS[at]!, sum = [...on].reduce((a, b) => a + b, 0), off = sum - g.n; keys.forEach((k, i) => k.setAttribute('aria-pressed', String(on.has(CUBES[i]!))));
    let x = -46; cubes.replaceChildren(...[...on].sort((a, b) => b - a).map((c) => { const s = 5 + Math.cbrt(c) * 5.2, r = art('rect', { x, y: 76 - s, width: s, height: s }); x += s + 1.5; return r; }));
    stop(); stop = glide(tilt, Math.max(-13, Math.min(13, off * 0.9)), 0.6, set);
    told.replaceChildren(el('h3', {}, say(g.name)), el('p', {}, off === 0 ? el('b', {}, two(`तुला सम है: ${g.n} मात्रक, लगभग ${count(Math.round(g.n * UNIT))} ग्राम।`, `The pans are level: ${g.n} units, about ${count(Math.round(g.n * UNIT))} grams.`)) : off < 0 ? two('अभी वस्तु भारी है। और बाट रखिए।', 'The goods are still heavier. Add a weight.') : two('बाट भारी हो गए। एक हटाइए।', 'The weights are too heavy. Take one off.')), el('p', { class: off === 0 ? '' : 'soft' }, off === 0 ? say(g.what) : two('इन छह बाटों से 1 से 63 तक प्रत्येक मात्रा तौली जा सकती है।', 'With these six weights every amount from 1 to 63 can be weighed.')));
    host.classList.toggle('level', off === 0);
  };
  const goods = () => { on = new Set(); heap.setAttribute('class', `heap g${at}`); heap.replaceChildren(...Array.from({ length: 15 }, (_, i) => { const row = i < 6 ? 0 : i < 11 ? 1 : i < 14 ? 2 : 3, k = i - [0, 6, 11, 14][row]!, n = [6, 5, 3, 1][row]!; return art('circle', { cx: (k - (n - 1) / 2) * 12, cy: 70 - row * 9.5, r: 6 }); })); weigh(); };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, el('div', { class: 'cubes-row', role: 'group', 'aria-label': two('पत्थर के बाट', 'Stone weights') }, ...keys), told, el('div', { class: 'row' }, push(two('अगली वस्तु', 'Next goods'), () => { at = (at + 1) % GOODS.length; goods(); }, 'lead'))))); set(0); goods();
};
