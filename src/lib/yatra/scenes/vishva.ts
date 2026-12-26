import { SPANS } from '../../../data/yatra/samay';
import { card, el, say, two } from '../../dhara/kit';
import { bce, pager } from '../../prachin/tools';
export default (host: HTMLElement) => {
  const A = -3300, Z = 2026, told = card(), pc = (y: number) => ((y - A) / (Z - A)) * 100, n = SPANS.length; let at = 0;
  const rows = SPANS.map((s, i) => { const b = el('button', { type: 'button', class: `span${s.on ? ' alive' : ''}`, 'aria-pressed': 'false', click: () => go(i) }, el('span', {}, say(s.name)), el('i', {}, el('b', { style: `left:${pc(s.from).toFixed(2)}%;width:${(pc(s.to) - pc(s.from)).toFixed(2)}%` }))); return b; });
  const go = (i: number) => { at = (i + n) % n; const s = SPANS[at]!; rows.forEach((r, k) => r.setAttribute('aria-pressed', String(k === at))); told.replaceChildren(el('p', { class: 'where num' }, s.on ? two(`${bce(s.from)} से आज तक`, `${bce(s.from)} to today`) : two(`${bce(s.from)} से ${bce(s.to)}`, `${bce(s.from)} to ${bce(s.to)}`)), el('h3', {}, say(s.name)), el('p', {}, say(s.what))); };
  host.append(el('div', { class: 'pair' }, el('div', { class: 'spans' }, ...rows, el('div', { class: 'span-years num', 'aria-hidden': 'true' }, ...([[-3000, 'start'], [-1000, ''], [1000, 'end']] as const).map(([y]) => el('span', { style: `left:${pc(y)}%` }, bce(y))))), el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); go(0);
};
