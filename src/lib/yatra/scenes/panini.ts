import { CLASSES, LINES } from '../../../data/yatra/vidya';
import { card, choose, el, say, two } from '../../dhara/kit';
/** Touch a sound, then a marker: together they name everything that lies between. */
export default (host: HTMLElement) => {
  const told = card(); let from: [number, number] | undefined;
  const sounds: { e: HTMLButtonElement; l: number; k: number; t: string }[] = [], marks: HTMLButtonElement[] = [];
  const rows = LINES.map(([list, m], l) => el('div', { class: 'sutra-line', role: 'group', 'aria-label': `${two('सूत्र', 'Line')} ${l + 1}` }, ...list.map((t, k) => { const e = el('button', { type: 'button', class: 'sound', click: () => { from = [l, k]; row.set(-1, true); show([l, k], undefined); } }, t); sounds.push({ e, l, k, t }); return e; }), (() => { const e = el('button', { type: 'button', class: 'marker', click: () => { if (from && l >= from[0]) { row.set(-1, true); show(from, l); from = undefined; } } }, m); marks.push(e); return e; })()));
  const show = (a: readonly [number, number], to: number | undefined, i = -1) => {
    const inside = to === undefined ? [] : sounds.filter((s) => (s.l > a[0] || (s.l === a[0] && s.k >= a[1])) && s.l <= to); sounds.forEach((s) => { s.e.classList.toggle('in', inside.includes(s)); s.e.classList.toggle('first', s.l === a[0] && s.k === a[1]); }); marks.forEach((m, l) => { m.classList.toggle('in', l === to); m.classList.toggle('can', to === undefined && l >= a[0]); });
    const first = sounds.find((s) => s.l === a[0] && s.k === a[1])!.t;
    if (to === undefined) { told.replaceChildren(el('p', { class: 'huge name-of' }, `${first}…`), el('p', {}, two('अब कोई भी अंतिम चिह्न छुइए। दोनों मिलकर बीच की सब ध्वनियों का नाम बन जाएँगे।', 'Now touch any closing marker. Together the two will name every sound between them.'))); return; }
    const c = CLASSES[i]; told.replaceChildren(el('p', { class: 'huge name-of' }, c ? c.n : `${first}${LINES[to]![1]}`), el('h3', {}, c ? say(c.name) : two(`${inside.length} ध्वनियाँ`, `${inside.length} sounds`)), el('p', {}, c ? say(c.what) : inside.map((s) => s.t).join(' ')));
  };
  const row = choose(two('प्रत्याहार', 'Pratyahara'), CLASSES.map((c) => c.n), (i) => { from = undefined; const c = CLASSES[i]!; show(c.from as readonly [number, number], c.to, i); }, 0, 'chips');
  host.append(el('div', { class: 'pair' }, el('div', {}, el('div', { class: 'sutras' }, ...rows)), el('div', {}, row.row, told, el('p', { class: 'soft' }, two('स्वयं बनाइए: पहले कोई ध्वनि छुइए, फिर पंक्ति के अंत का चिह्न।', 'Make your own: touch a sound, then the marker at the end of a line.'))))); show(CLASSES[0]!.from, CLASSES[0]!.to, 0);
};
