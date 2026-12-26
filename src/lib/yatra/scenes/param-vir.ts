import { TWENTY_ONE } from '../../../data/yatra/veer';
import { art, card, el, say, two } from '../../dhara/kit';
import { pager } from '../../prachin/tools';
const medal = () => art('svg', { viewBox: '0 0 48 60', 'aria-hidden': 'true' }, art('path', { class: 'ribbon', d: 'M15 0H33V22H15Z' }), art('path', { class: 'bar-of', d: 'M14 22H34V25H14Z' }), art('circle', { cx: 24, cy: 41, r: 15.5, class: 'bronze' }), art('path', { class: 'vajra', d: 'M24 28C27 32 27 35 24 38C21 35 21 32 24 28ZM24 54C27 50 27 47 24 44C21 47 21 50 24 54ZM11 41C15 38 18 38 21 41C18 44 15 44 11 41ZM37 41C33 38 30 38 27 41C30 44 33 44 37 41Z' }), art('circle', { cx: 24, cy: 41, r: 3, class: 'centre' }));
export default (host: HTMLElement) => {
  const told = card(), n = TWENTY_ONE.length; let at = 0;
  const all = TWENTY_ONE.map((x, i) => el('button', { type: 'button', class: 'medal', 'aria-label': say(x.name), 'aria-pressed': 'false', click: () => go(i) }, medal()));
  const go = (i: number) => { at = (i + n) % n; const x = TWENTY_ONE[at]!; all.forEach((m, k) => m.setAttribute('aria-pressed', String(k === at))); told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / ${n}`, el('span', {}, say(x.when))), el('h3', {}, say(x.name)), el('p', {}, say(x.what)), el('p', { class: 'soft' }, `${say(x.unit)}, ${say(x.home)}${x.alive ? '' : two(', मरणोपरांत', ', awarded after death')}`)); };
  host.append(el('div', { class: 'pair' }, el('div', { class: 'medals', role: 'group', 'aria-label': two('इक्कीस पदक', 'Twenty-one medals') }, ...all), el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); go(0);
};
