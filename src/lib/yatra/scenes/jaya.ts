import { GROWTH } from '../../../data/yatra/itihas';
import { art, card, el, say, two } from '../../dhara/kit';
import { pager, press } from '../../prachin/tools';
export default (host: HTMLElement) => {
  const told = card(), pic = art('svg', { viewBox: '-160 -300 320 306', class: 'grow', role: 'group', 'aria-label': two('महाभारत कैसे बढ़ा', 'How the Mahabharata grew') }); let at = 0;
  const all = GROWTH.map((x, i) => { const c = art('circle', { r: x.r, cy: -x.r }); return art('g', press(say(x.name), () => go(i)), c, art('text', { y: i ? -2 * x.r + 24 : -x.r + 6 }, typeof x.n === 'string' ? x.n : say(x.n))); }); pic.append(...[...all].reverse());
  const go = (i: number) => { at = (i + GROWTH.length) % GROWTH.length; const x = GROWTH[at]!; all.forEach((g, n) => g.classList.toggle('on', n === at)); told.replaceChildren(el('p', { class: 'where num' }, typeof x.n === 'string' ? two(`${x.n} श्लोक`, `${x.n} verses`) : say(x.n)), el('h3', {}, say(x.name)), el('p', {}, say(x.what))); };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); go(0);
};
