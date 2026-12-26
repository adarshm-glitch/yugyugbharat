import { LAMPS } from '../../../data/yatra/sangram';
import { art, card, el, say, two } from '../../dhara/kit';
import { pager, press } from '../../prachin/tools';
export default (host: HTMLElement) => {
  // Three steps of a ghat with four lamps on each.
  const pic = art('svg', { viewBox: '0 0 360 330', class: 'ghat', role: 'group', 'aria-label': two('बारह दीप', 'Twelve lamps') }), told = card(), lit = new Set<number>(); let at = 0;
  const seat = (i: number) => { const row = Math.floor(i / 4), k = i % 4; return [52 + k * 85 + (row % 2 ? 0 : 0), 88 + row * 100] as const; };
  const lamps = LAMPS.map((x, i) => { const [a, c] = seat(i); return art('g', { class: 'diya', transform: `translate(${a} ${c})`, ...press(say(x.name), () => go(i)) }, art('circle', { r: 40, cy: -10, class: 'touch' }), art('circle', { r: 36, cy: -22, class: 'halo' }), art('path', { class: 'flame', d: 'M0 -52C9 -38 12 -31 12 -24A12 12 0 0 1 -12 -24C-12 -31 -9 -38 0 -52Z' }), art('path', { class: 'heart', d: 'M0 -36C4 -29 5.500 -26 5.500 -22A5.500 5.500 0 0 1 -5.500 -22C-5.500 -26 -4 -29 0 -36Z' }), art('path', { class: 'bowl', d: 'M-26 -13C-12 -8 12 -8 26 -13C24 4 12 10 0 10C-12 10 -24 4 -26 -13Z' }), art('text', { y: 29 }, x.y)); });
  pic.append(...[0, 1, 2].map((r) => art('path', { class: 'stair', d: `M0 ${98 + r * 100}H360V${124 + r * 100}H0Z` })), ...lamps);
  const go = (i: number) => {
    at = (i + LAMPS.length) % LAMPS.length; const x = LAMPS[at]!; lit.add(at); lamps.forEach((g, n) => { g.classList.toggle('lit', lit.has(n)); g.classList.toggle('on', n === at); }); pic.classList.toggle('all', lit.size === LAMPS.length);
    told.replaceChildren(el('p', { class: 'where num' }, x.y, el('span', {}, say(x.place))), el('h3', {}, say(x.name)), el('p', {}, say(x.what)), ...(lit.size === LAMPS.length ? [el('p', { class: 'mantra', lang: 'sa' }, 'वन्दे मातरम्')] : []));
  };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); go(0);
};
