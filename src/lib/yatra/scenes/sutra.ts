import { FIVE, THREADS } from '../../../data/yatra/sutra';
import { art, el, later, push, say, still, two } from '../../dhara/kit';
import { pager, press } from '../../prachin/tools';
import { board, live, sign } from '../kit';
export default (host: HTMLElement) => {
  const pane = el('div', { class: 'bead-pane' }), X = [36, 108, 180, 252, 324], Y = [40, 62, 34, 60, 40]; let t = 0, at = 0, run = 0;
  const string = art('svg', { viewBox: '0 0 360 96', class: 'thread', role: 'group', 'aria-label': two('पाँच युग', 'Five eras') }), way = `M-10 30${X.map((x, i) => `S${x - 26} ${Y[i]! + (i % 2 ? 6 : -6)} ${x} ${Y[i]}`).join('')}S352 30 372 34`;
  const beads = X.map((x, i) => art('g', { class: `bead e${i}`, transform: `translate(${x} ${Y[i]})`, ...press(say(FIVE[i]!), () => { rest(); go(i); }) }, art('circle', { r: 26, class: 'touch' }), art('circle', { r: 17, class: 'pearl' }), art('text', { y: i % 2 ? -26 : 37 }, say(FIVE[i]!)))); string.append(art('path', { d: way, class: 'cord-back' }), art('path', { d: way, class: 'cord-line', pathLength: 100 }), ...beads);
  const go = (i: number) => {
    at = (i + 5) % 5; const b = THREADS[t]!.beads[at]!, n = b.live ? live()[b.live] : ''; beads.forEach((g, k) => { g.classList.toggle('on', k === at); g.classList.toggle('past', k <= at); }); string.style.setProperty('--gone', String(100 - [12, 32, 50, 69, 90][at]!)); pane.className = `bead-pane e${at}`;
    pane.replaceChildren(sign(b.sign, 'giant'), el('div', {}, el('p', { class: 'where num' }, say(b.when)), el('h3', {}, say(b.name)), el('p', {}, say(b.what).replace('{n}', n ? String(n) : ''))));
  };
  const step = () => { if (at >= 4) { rest(); return; } go(at + 1); run = later(still ? 2 : 3.4, step); }, rest = () => { clearTimeout(run); run = 0; walk.textContent = two('सूत्र के साथ चलिए', 'Follow the thread'); };
  const walk = push(two('सूत्र के साथ चलिए', 'Follow the thread'), () => { if (run) { rest(); return; } if (at >= 4) go(0); walk.textContent = two('रुकिए', 'Pause'); run = later(still ? 1 : 1.6, step); }, 'lead');
  const row = board(two('सूत्र चुनिए', 'Choose a thread'), THREADS, (i) => { rest(); t = i; go(0); }, 'four'); host.append(el('div', { class: 'pair thread-pair' }, row.grid, el('div', { class: 'card tall' }, string, pane, el('div', { class: 'row' }, walk, ...pager((d) => { rest(); go(at + d); }))))); row.set(0);
};
