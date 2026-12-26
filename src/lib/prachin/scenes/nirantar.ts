import { PAIRS } from '../../../data/prachin/sindhu';
import { art, card, el, say, two } from '../../dhara/kit';
import { tiles } from '../tools';
export default (host: HTMLElement) => {
  const told = card(); const show = (i: number) => { const p = PAIRS[i]!; told.replaceChildren(el('div', { class: 'then-now' }, art('svg', { viewBox: '0 0 48 48', 'aria-hidden': 'true' }, art('path', { d: p.sign })), el('h3', {}, say(p.name)), el('dl', {}, el('div', {}, el('dt', {}, two('तब', 'Then')), el('dd', {}, say(p.then))), el('div', {}, el('dt', {}, two('आज', 'Now')), el('dd', {}, say(p.now)))))); };
  const t = tiles(two('तब और आज', 'Then and now'), PAIRS, show); host.append(el('div', { class: 'pair' }, t.grid, told)); t.set(0);
};
