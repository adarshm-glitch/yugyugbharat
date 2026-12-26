import { CIRCLES } from '../../../data/prachin/rajdharma';
import { art, card, el, say, two } from '../../dhara/kit';
import { pager, press } from '../tools';
export default (host: HTMLElement) => {
  const n = CIRCLES.length, C = 170, R = [34, 68, 102, 136, 168], pic = art('svg', { viewBox: '0 0 340 340', class: 'circles', role: 'group', 'aria-label': two('पाँच घेरे', 'Five circles') }), told = card(); let at = 0;
  // The people of the circle: as many seats as its rim has room for, all facing the middle.
  const rings = CIRCLES.map((c, i) => { const g = art('g', { class: 'circle', ...press(say(c.name), () => go(i)) }, art('circle', { cx: C, cy: C, r: R[i]!, class: 'disc' })); const m = 6 + i * 7, r = R[i]! - 7; for (let k = 0; k < m; k++) { const a = -Math.PI / 2 + ((k + 0.5) / m) * Math.PI * 2; if (i && Math.abs(Math.sin((a + Math.PI / 2) / 2)) < 0.2) continue; g.append(art('circle', { cx: C + r * Math.cos(a), cy: C + r * Math.sin(a), r: 2.7, class: 'seat' })); } return g; });
  [...rings].reverse().forEach((g) => pic.append(g)); const labels = CIRCLES.map((c, i) => art('text', { x: C, y: i ? C - R[i]! + 23 : C + 5, class: 'ring-name' }, say(c.name))); pic.append(...labels);
  const go = (i: number) => { at = (i + n) % n; const c = CIRCLES[at]!; rings.forEach((g, k) => { g.classList.toggle('on', k === at); g.classList.toggle('in', k < at); labels[k]!.classList.toggle('lit', k === at); }); told.replaceChildren(el('p', { class: 'where' }, `${at + 1} / ${n}`, el('span', {}, say(c.head))), el('h3', {}, say(c.name)), el('p', {}, say(c.what))); };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); go(1);
};
