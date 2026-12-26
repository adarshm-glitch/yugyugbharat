import { PICTURES } from '../../../data/yatra/nirman';
import { card, el, say, two } from '../../dhara/kit';
import { pager } from '../../prachin/tools';
import { ring, sign } from '../kit';
export default (host: HTMLElement) => {
  const told = card(), n = PICTURES.length; let at = 0;
  const r = ring(two('संविधान के बाईस भाग', 'The twenty-two parts of the Constitution'), PICTURES.map((x, i) => ({ size: 1, name: say(x.name), tag: String(i + 1) })), (i) => {
    at = i; const x = PICTURES[i]!, s = sign(x.sign); s.setAttribute('x', '-52'); s.setAttribute('y', '-52'); s.setAttribute('width', '104'); s.setAttribute('height', '104'); r.core.replaceChildren(s);
    told.replaceChildren(el('p', { class: 'where num' }, two(`भाग ${i + 1}`, `Part ${i + 1}`), el('span', {}, say(x.part))), el('h3', {}, say(x.name)));
  }, { inner: 108, outer: 154, gap: 0.016 });
  host.append(el('div', { class: 'pair' }, r.pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => r.set((at + d + n) % n)))))); r.set(0);
};
