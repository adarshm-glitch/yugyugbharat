import { art, card, el, say, two } from '../../dhara/kit';
import { pager, press } from '../../prachin/tools';
import { sign } from '../kit';
import { goals } from '../goals';
/** A road to the rising sun, with the milestones of an Indian highway beside it. The nearest year stands nearest. */
export default (host: HTMLElement) => {
  const list = goals(), pic = art('svg', { viewBox: '0 0 360 330', class: 'highway', role: 'group', 'aria-label': two('2027 से 2070 का मार्ग', 'The road from 2027 to 2070') }), told = card(); let at = 0;
  pic.append(art('circle', { cx: 180, cy: 104, r: 46, class: 'dawn-glow' }), art('circle', { cx: 180, cy: 104, r: 27, class: 'dawn-sun' }), art('path', { class: 'hill-b', d: 'M0 118C50 92 96 112 140 104S250 88 300 108S346 100 360 106V330H0Z' }), art('path', { class: 'hill-a', d: 'M0 140C60 124 120 134 176 126S300 128 360 134V330H0Z' }), art('path', { class: 'tar', d: 'M176 126H184L276 330H84Z' }), ...[0, 1, 2, 3, 4, 5].map((i) => { const a = 0.06 + i * 0.16, z = a + 0.075, y = (k: number) => 126 + 204 * k * k * 0.4 + 204 * k * 0.6, w = (k: number) => 0.6 + 5 * k; return art('path', { class: 'dash', d: `M${180 - w(a)} ${y(a)}H${180 + w(a)}L${180 + w(z)} ${y(z)}H${180 - w(z)}Z` }); }));
  const n = list.length, Y = [294, 266, 226, 204, 177, 163, 148, 141, 133], S = [1, 0.9, 0.7, 0.61, 0.47, 0.4, 0.32, 0.29, 0.25], stones = list.map((g, i) => { const y = Y[i] ?? 130, s = S[i] ?? 0.24, x = 180 + (i % 2 ? 1 : -1) * (8 + 92 * ((y - 126) / 204) + 29 * s); return art('g', { class: 'stone', transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`, ...press(`${g.year} ${say(g.name)}`, () => go(i)) }, art('rect', { x: -40, y: -66, width: 80, height: 104, class: 'touch' }), art('path', { class: 'body', d: 'M-29 34V-18A29 29 0 0 1 29 -18V34Z' }), art('path', { class: 'cap', d: 'M-29 -14V-18A29 29 0 0 1 29 -18V-14Z' }), art('text', { y: 16 }, g.year)); });
  pic.append(...[...stones].reverse());
  const go = (i: number) => {
    at = (i + n) % n; const g = list[at]!; stones.forEach((s, k) => s.classList.toggle('on', k === at));
    const share = g.pct !== undefined ? Math.min(100, g.pct) : 0, round = art('svg', { viewBox: '-60 -60 120 120', class: 'share-ring', role: 'img', 'aria-label': g.shown ? `${g.shown}%` : say(g.name) }, art('circle', { r: 50, class: 'all' }), ...(g.shown ? [art('circle', { r: 50, class: 'done', pathLength: 100, 'stroke-dasharray': `${share} 100`, transform: 'rotate(-90)' }), art('text', { y: 9, class: 'num' }, `${g.shown}%`)] : []));
    if (!g.shown) { const s = sign(g.sign); s.setAttribute('x', '-27'); s.setAttribute('y', '-27'); s.setAttribute('width', '54'); s.setAttribute('height', '54'); round.append(s); }
    told.replaceChildren(el('div', { class: 'goal' }, round, el('div', {}, el('p', { class: 'where num' }, g.year, ...(g.line ? [el('span', {}, `${g.line}${g.as ? `, ${say(g.as)}` : ''}`)] : [])), el('h3', {}, say(g.name)))), el('p', {}, say(g.what)), ...(g.step ? [el('div', { class: 'five', role: 'img', 'aria-label': two(`पाँच में से चरण ${g.step}`, `Stage ${g.step} of 5`) }, ...[1, 2, 3, 4, 5].map((k) => el('i', { class: k < g.step! ? 'done' : k === g.step ? 'now' : '' })))] : []));
  };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); go(0);
};
