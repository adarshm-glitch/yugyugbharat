import { LANDS } from '../../../data/prachin/uttar';
import { art, card, el, say, two } from '../../dhara/kit';
import { atlas, label, light, pager } from '../tools';
export default (host: HTMLElement) => {
  const X: [number, number] = [14, 258], { pic, top } = atlas(two('सोलह महाजनपद', 'The sixteen Mahajanapadas'), '14 6 244 240'), told = card(), name = art('g'); let at = 0;
  const dots = LANDS.map((l, i) => { const d = light(l.at, say(l.name), () => go(i), 3.1); d.classList.add('lit'); if (l.gana) { d.classList.add('gana'); d.append(...Array.from({ length: 8 }, (_, k) => art('circle', { cx: 6.4 * Math.cos((k * Math.PI) / 4), cy: 6.4 * Math.sin((k * Math.PI) / 4), r: 1.1, class: 'member' }))); } return d; }); top.append(...dots, name);
  const go = (i: number) => { at = (i + LANDS.length) % LANDS.length; const l = LANDS[at]!; dots.forEach((d, k) => d.classList.toggle('on', k === at)); name.replaceChildren(label(l.at, say(l.name), X, 11)); told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / ${LANDS.length}`, el('span', {}, l.gana ? two('गणराज्य', 'Republic') : two('राजतंत्र', 'Kingdom'))), el('h3', {}, say(l.name)), el('p', {}, say(l.seat))); };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d))), el('p', { class: 'soft key-line' }, art('svg', { viewBox: '-9 -9 18 18', 'aria-hidden': 'true' }, art('circle', { r: 3 }), ...Array.from({ length: 8 }, (_, k) => art('circle', { cx: 6.8 * Math.cos((k * Math.PI) / 4), cy: 6.8 * Math.sin((k * Math.PI) / 4), r: 1.3 }))), two('जहाँ बिंदुओं का घेरा है, वहाँ राजा नहीं, गण की सभा शासन करती थी।', 'Where a point has a ring of dots, not a king but an assembly ruled.'))))); go(9);
};
