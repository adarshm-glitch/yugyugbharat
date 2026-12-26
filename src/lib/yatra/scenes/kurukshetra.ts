import { REALMS, SIDES } from '../../../data/yatra/itihas';
import { art, card, el, say, two } from '../../dhara/kit';
import { atlas, label, light, pager } from '../../prachin/tools';
export default (host: HTMLElement) => {
  const X: [number, number] = [2, 312], { pic, top } = atlas(two('महाभारत के राज्य', 'The kingdoms of the Mahabharata'), '2 14 310 350'), told = card(), name = art('g'); let at = 0;
  const dots = REALMS.map((x, i) => { const d = light(x.at, say(x.name), () => go(i), 4.2); d.classList.add('lit', `k-${x.kind}`); return d; }); top.append(...dots, name);
  const go = (i: number) => { at = (i + REALMS.length) % REALMS.length; const x = REALMS[at]!; dots.forEach((d, n) => d.classList.toggle('on', n === at)); name.replaceChildren(label(x.at, say(x.name), X, 14)); told.replaceChildren(el('p', { class: 'where' }, say(SIDES[x.kind as keyof typeof SIDES])), el('h3', {}, say(x.name)), el('p', {}, say(x.what))); };
  const army = el('div', { class: 'host', role: 'img', 'aria-label': two('सात और ग्यारह अक्षौहिणी', 'Seven and eleven akshauhinis') }, ...Array.from({ length: 18 }, (_, i) => el('i', { class: i < 7 ? 'k-a' : 'k-b' })));
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d))), army, el('p', { class: 'soft keys' }, ...Object.entries(SIDES).map(([k, n]) => el('span', {}, el('i', { class: `k-${k}` }), `${say(n)}${k === 'a' ? ': 7' : k === 'b' ? ': 11' : ''}`)))))); go(0);
};
