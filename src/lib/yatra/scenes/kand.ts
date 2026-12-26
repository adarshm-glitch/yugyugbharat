import { BOOKS } from '../../../data/yatra/itihas';
import { art, card, el, say, two } from '../../dhara/kit';
import { pager } from '../../prachin/tools';
import { ring } from '../kit';
export default (host: HTMLElement) => {
  const told = card(); let at = 0; const r = ring(two('रामायण के सात कांड', 'The seven books of the Ramayana'), BOOKS.map((x, i) => ({ size: x.n, name: say(x.name), tag: String(i + 1) })), (i) => { at = i; const x = BOOKS[i]!; r.core.replaceChildren(art('text', { class: 'number', y: 10 }, String(x.n)), art('text', { class: 'under', y: 34 }, two('सर्ग', 'sargas'))); told.replaceChildren(el('p', { class: 'where num' }, `${i + 1} / 7`), el('h3', {}, say(x.name)), el('p', {}, say(x.what))); });
  host.append(el('div', { class: 'pair' }, r.pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => r.set((at + d + 7) % 7)))))); r.set(0);
};
