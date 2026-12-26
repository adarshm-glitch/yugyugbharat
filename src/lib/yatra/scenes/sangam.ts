import { TOWN } from '../../../data/yatra/prayag';
import { art, card, el, say, two } from '../../dhara/kit';
import { pager, press } from '../../prachin/tools';
import { sign } from '../kit';
/** The town drawn by hand from its coordinates: 81.79 to 81.93 east, 25.40 to 25.52 north. */
const at = ([lon, lat]: readonly [number, number]) => [(lon - 81.79) * 2571, (25.522 - lat) * 2850] as const;
const way = (p: [number, number][]) => { const q = p.map(at); let d = `M${q[0]![0].toFixed(1)} ${q[0]![1].toFixed(1)}`; for (let i = 1; i < q.length - 1; i++) { const [x, y] = q[i]!, [a, c] = q[i + 1]!; d += `Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + a) / 2).toFixed(1)} ${((y + c) / 2).toFixed(1)}`; } const z = q.at(-1)!; return `${d}L${z[0].toFixed(1)} ${z[1].toFixed(1)}`; };
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '0 0 360 350', class: 'town', role: 'group', 'aria-label': two('प्रयागराज का रेखाचित्र', 'A sketch map of Prayagraj') }), told = card(), name = art('text', { class: 'tag' }); let now = 0;
  const ganga = way([[81.84, 25.53], [81.862, 25.512], [81.872, 25.497], [81.892, 25.482], [81.905, 25.466], [81.905, 25.448], [81.894, 25.434], [81.889, 25.422]]), yamuna = way([[81.78, 25.404], [81.802, 25.415], [81.825, 25.421], [81.85, 25.4215], [81.872, 25.4225], [81.889, 25.422]]), on = way([[81.889, 25.422], [81.9, 25.412], [81.92, 25.404], [81.94, 25.396]]);
  const [sx, sy] = at([81.889, 25.422]); pic.append(art('path', { class: 'yamuna-w', d: yamuna }), art('path', { class: 'ganga-w', d: ganga }), art('path', { class: 'ganga-w joined', d: on }), art('path', { class: 'saras', d: `M${sx - 120} ${sy - 150}Q${sx - 60} ${sy - 60} ${sx} ${sy}` }),
    ...([[81.899, 25.488, 'गंगा', 'Ganga'], [81.806, 25.405, 'यमुना', 'Yamuna']] as const).map(([a, c, h, e]) => { const [x, y] = at([a, c]); return art('text', { x, y, class: 'river-name' }, two(h, e)); }));
  const marks = TOWN.map((t, i) => { const [x, y] = at(t.at); return art('g', { class: 'light lit', transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, ...press(say(t.name), () => go(i)) }, art('circle', { r: 14, class: 'touch' }), art('circle', { r: 12, class: 'glow' }), art('circle', { r: 5, class: 'dot' })); }); pic.append(...marks, name);
  const go = (i: number) => {
    now = (i + TOWN.length) % TOWN.length; const t = TOWN[now]!, [x, y] = at(t.at), right = x > 190; marks.forEach((m, n) => { m.classList.toggle('on', n === now); m.classList.toggle('yet', n > now); }); name.setAttribute('x', String(right ? x - 15 : x + 15)); name.setAttribute('y', String(y + 5)); name.setAttribute('text-anchor', right ? 'end' : 'start'); name.textContent = say(t.name);
    told.replaceChildren(sign(t.sign, 'large'), el('p', { class: 'where num' }, say(t.when), el('span', {}, `${now + 1} / ${TOWN.length}`)), el('h3', {}, say(t.name)), el('p', {}, say(t.what)));
  };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(now + d)))))); go(0);
};
