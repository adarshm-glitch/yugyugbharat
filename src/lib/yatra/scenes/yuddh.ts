import { WARS } from '../../../data/yatra/veer';
import { choose, el, say, two } from '../../dhara/kit';
import { places } from '../kit';
export default (host: HTMLElement) => {
  const pane = el('div'); const open = (i: number) => { const w = WARS[i]!; pane.replaceChildren(); places(pane, { label: `${say(w.name)}, ${w.year}`, view: w.view, size: w.size, list: w.list }); pane.querySelector('.pair > div')?.prepend(el('p', { class: 'big war-name' }, say(w.name))); };
  const row = choose(two('युद्ध चुनिए', 'Choose a war'), WARS.map((w) => w.year), open, 0); host.append(row.row, pane); open(0);
};
