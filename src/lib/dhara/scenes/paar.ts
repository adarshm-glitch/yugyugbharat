import { FAR } from '../../../data/dhara/places';
import { art, card, choose, el, glide, push, say, still, two } from '../kit';
import { maps } from '../map';
import { sound } from '../sound';
const at = ([lon, lat]: readonly [number, number]) => [(lon - 28) * 4, (50 - lat) * 4.3] as const;
const COAST: [number, number] = [79.95, 10.76], STRAIT: [number, number][] = [[85, 6.4], [95, 6.2], [100.4, 3.1], [104.4, 1.1]];
/** Sea roads, roughly as sailors on the monsoon took them. A place with none is not reached by one voyage. */
const SEA: ([number, number][] | undefined)[] = [undefined, undefined, [COAST, ...STRAIT, [109, -2.6], [115.6, -4.6], [118, -1.6], [117.4, -0.6]], [COAST, ...STRAIT, [106.6, 6], [110, 13], [108.7, 15.7]], [COAST, ...STRAIT, [107.4, -4.6], [110.4, -6.7]], [COAST, ...STRAIT, [107.4, -4.6], [110.7, -6.6]], [COAST, ...STRAIT, [103.4, 7], [103.9, 10.3]], [COAST, ...STRAIT, [101.8, 9], [100.5, 13.3]], [COAST, ...STRAIT, [107.4, -4.6], [113, -6.4], [115.2, -7.9]], [COAST, ...STRAIT, [110.4, 12], [118.4, 21.4], [124.4, 28], [131, 30.8], [138.6, 34.2]]];
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '180 40 200 200', class: 'sea', role: 'group', 'aria-label': two('एशिया का मानचित्र', 'A map of Asia') }), road = art('path', { class: 'road' }), wake = art('path', { class: 'wake' }), top = art('g'), told = card();
  const ship = art('g', { class: 'ship' }, art('path', { d: 'M-7 0H7L4.6 3.6H-4.6Z' }), art('path', { d: 'M-0.5 -1V-9L6 -1.6Z', class: 'sail' }), art('path', { d: 'M-1.4 -1V-7.4L-5.6 -1.6Z', class: 'sail' }));
  pic.append(art('path', { d: maps.asia, class: 'land' }), road, wake, top, ship);
  let view = [230, 60, 190], now = 0, stop = () => {}, halt = () => {};
  const frame = () => { const [x, y, s] = view as [number, number, number]; pic.setAttribute('viewBox', `${x.toFixed(1)} ${y.toFixed(1)} ${s.toFixed(1)} ${(s * 1.02).toFixed(1)}`); pic.style.setProperty('--k', String(s / 200)); };
  const seat = FAR.map((f) => at(f.at)), dots = FAR.map((f, i) => { const g = art('g', { class: 'port', transform: `translate(${seat[i]![0]} ${seat[i]![1]})`, role: 'button', tabindex: 0, 'aria-label': say(f.name), click: () => { row.set(i); }, keydown: (e: KeyboardEvent) => { if (e.key === 'Enter') row.set(i); } }, art('circle', { r: 5, class: 'touch' }), art('circle', { r: 1.6 })); top.append(g); return g; });
  const go = (i: number, quick = false) => {
    now = i; const f = FAR[i]!, [x, y] = seat[i]!, way = SEA[i], s = f.zoom * 4 * (way ? 1.15 : 1);
    dots.forEach((d, k) => d.classList.toggle('on', k === i)); stop(); halt();
    const from = [...view] as [number, number, number], to = [x - s * 0.5, y - s * 0.46, s]; const wide = way ? [184, 42, 214] : to;
    const show = () => { told.replaceChildren(el('p', { class: 'where' }, say(f.land), el('span', {}, say(f.when))), el('h3', {}, say(f.name)), el('p', {}, say(f.what))); };
    show(); road.setAttribute('d', way ? curve(way) : ''); wake.setAttribute('d', way ? curve(way) : ''); ship.style.display = way ? '' : 'none';
    const pan = (a: number[], z: number[], sec: number, done?: () => void) => { stop = glide(0, 1, sec, (v) => { view = a.map((n, k) => n + (z[k]! - n) * v); frame(); }, done); };
    if (!way) { pan(from, to, quick ? 0 : 1.6); if (!quick) sound.bell(0.25, 0.8); return; }
    const long = wake.getTotalLength(), place = (v: number) => { const q = wake.getPointAtLength(v * long), r = wake.getPointAtLength(Math.min(long, v * long + 1)); ship.setAttribute('transform', `translate(${q.x} ${q.y}) scale(${r.x < q.x ? -1 : 1} 1)`); wake.setAttribute('stroke-dasharray', `${v * long} ${long}`); };
    place(quick || still ? 1 : 0); pan(from, wide, quick ? 0 : 1, () => { if (quick) { view = to; frame(); return; } halt = glide(0, 1, 3.4, place, () => { sound.bell(0.28); pan(wide, to, 1.3); }); });
  };
  const curve = (w: [number, number][]) => { const q = w.map(at); let d = `M${q[0]![0]} ${q[0]![1]}`; for (let i = 1; i < q.length - 1; i++) { const [x, y] = q[i]!, [a, c] = q[i + 1]!; d += `Q${x} ${y} ${(x + a) / 2} ${(y + c) / 2}`; } const z = q.at(-1)!; return `${d}L${z[0]} ${z[1]}`; };
  const row = choose(two('कहाँ चलें', 'Where to'), FAR.map((f) => say(f.name)), (i) => { go(i); sound.note([7, 0, 4, 5, 2, 2, 9, 11, 4, 12][i]!); }, 6, 'chips');
  const next = push(two('अगला तट', 'Next shore'), () => row.set((now + 1) % FAR.length), 'lead');
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row mid' }, next), row.row))); go(6, true);
};
