import { WAVES } from '../../../data/yatra/sangram';
import { card, el, say, two } from '../../dhara/kit';
import { board, sign } from '../kit';
export default (host: HTMLElement) => {
  const told = card(), t = board(two('जन-आंदोलन', 'Movements of the people'), WAVES.map((x) => ({ ...x, top: x.y })), (i) => { const x = WAVES[i]!; told.replaceChildren(sign(x.sign, 'large'), el('p', { class: 'where num' }, x.y), el('h3', {}, say(x.name)), el('p', {}, say(x.what))); });
  host.append(el('div', { class: 'pair' }, t.grid, told)); t.set(0);
};
