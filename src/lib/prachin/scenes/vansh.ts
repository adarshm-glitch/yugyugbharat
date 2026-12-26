import { HOUSES } from '../../../data/prachin/uttar';
import { art, card, el, say, slide, two } from '../../dhara/kit';
import { atlas, bce, label, light } from '../tools';
export default (host: HTMLElement) => {
  const X: [number, number] = [-4, 356], { pic, top } = atlas(two('राजवंशों का मानचित्र', 'Map of the royal houses'), '-4 0 360 384'), told = card(), year = el('p', { class: 'huge num' }), name = art('g'), chips = el('div', { class: 'row chips' }); let now = 'maurya';
  const dots = HOUSES.map((h) => light(h.at, say(h.name), () => pick(h.id), 4.6)); top.append(...dots, name);
  const keys = HOUSES.map((h) => el('button', { type: 'button', class: 'brick', 'aria-pressed': 'false', click: () => pick(h.id) }, say(h.name))); chips.append(...keys);
  const pick = (id: string) => { now = id; const i = HOUSES.findIndex((h) => h.id === id), h = HOUSES[i]!; dots.forEach((d, k) => d.classList.toggle('on', k === i)); keys.forEach((q, k) => q.setAttribute('aria-pressed', String(k === i))); name.replaceChildren(label(h.at, say(h.name), X, 15)); told.replaceChildren(el('p', { class: 'where num' }, two(`${bce(h.from)} से ${bce(h.to)}`, `${bce(h.from)} to ${bce(h.to)}`), el('span', {}, say(h.seat))), el('h3', {}, say(h.name)), el('p', {}, say(h.what))); };
  const move = (y: number) => { year.textContent = bce(y || 1); const up = HOUSES.filter((h) => h.from <= y && h.to >= y); HOUSES.forEach((h, i) => { const is = up.includes(h); dots[i]!.classList.toggle('lit', is); dots[i]!.classList.toggle('yet', !is); keys[i]!.hidden = !is; }); if (!up.some((h) => h.id === now)) pick(up.reduce((a, b) => (b.from > a.from ? b : a)).id); };
  const bar = slide(two('वर्ष', 'Year'), 645, -320, move, -345, 5); host.append(el('div', { class: 'pair' }, pic, el('div', {}, year, el('div', { class: 'steps' }, bar), chips, told))); pick('maurya'); move(-320);
};
