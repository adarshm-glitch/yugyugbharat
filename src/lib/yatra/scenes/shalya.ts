import { EIGHT } from '../../../data/yatra/vidya';
import { card, el, say, two } from '../../dhara/kit';
import { board, sign } from '../kit';
export default (host: HTMLElement) => {
  const told = card(), t = board(two('शल्य के आठ कर्म', 'The eight operations'), EIGHT, (i) => { const x = EIGHT[i]!; told.replaceChildren(sign(x.sign, 'large'), el('p', { class: 'where num' }, `${i + 1} / 8`), el('h3', {}, say(x.name)), el('p', {}, say(x.what))); }, 'four');
  host.append(el('div', { class: 'pair' }, t.grid, told)); t.set(0);
};
