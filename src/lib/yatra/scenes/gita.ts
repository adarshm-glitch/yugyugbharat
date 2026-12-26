import { TALKS } from '../../../data/yatra/itihas';
import { art, card, el, say, two } from '../../dhara/kit';
import { pager } from '../../prachin/tools';
import { ring } from '../kit';
export default (host: HTMLElement) => {
  const told = card(); let at = 0; const r = ring(two('गीता के अठारह अध्याय', 'The eighteen chapters of the Gita'), TALKS.map((x, i) => ({ size: x.n, name: say(x.name), tag: String(i + 1) })), (i) => { at = i; const x = TALKS[i]!; r.core.replaceChildren(art('text', { class: 'number', y: 10 }, String(x.n)), art('text', { class: 'under', y: 34 }, two('श्लोक', 'verses'))); told.replaceChildren(el('p', { class: 'where num' }, two(`अध्याय ${i + 1}`, `Chapter ${i + 1}`)), el('h3', {}, say(x.name)), el('p', { class: 'big' }, say(x.what))); }, { inner: 92, outer: 152 });
  host.append(el('div', { class: 'pair' }, r.pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => r.set((at + d + 18) % 18)))))); r.set(1);
};
