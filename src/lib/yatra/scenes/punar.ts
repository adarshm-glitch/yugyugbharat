import { SHRINES } from '../../../data/yatra/shaurya';
import { art, card, choose, el, later, push, say, still, two } from '../../dhara/kit';
import { pager } from '../../prachin/tools';
/** A temple of courses of stone. When it is broken they fall; when it is raised they climb back, one after another. */
const COURSES: [w: number, h: number][] = [[196, 14], [170, 12], [128, 22], [128, 22], [128, 22], [118, 13], [104, 13], [90, 13], [76, 13], [62, 13], [48, 13], [34, 12]];
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '0 0 360 290', class: 'raise', role: 'img', 'aria-label': two('मंदिर का गिरना और उठना', 'A temple falls and rises') }), told = card(), line = el('div', { class: 'falls' }); let shrine = 0, at = 0, run = 0, y = 262;
  const stones = COURSES.flatMap(([w, h], r) => { y -= h; const n = r < 2 ? 5 : r < 5 ? 4 : r < 9 ? 3 : 2, own = y; return Array.from({ length: n }, (_, k) => ({ r, k, x: 180 - w / 2 + (k * w) / n, y: own, w: w / n, h })); });
  const drawn = stones.map((s, i) => { const g = art('rect', { x: s.x + 0.6, y: s.y + 0.6, width: s.w - 1.2, height: s.h - 1.2, rx: 1.2, class: s.r >= 5 ? 'top' : '' }); g.style.transitionDelay = `${(s.r * 0.07 + (i % 4) * 0.03).toFixed(2)}s`; return g; });
  const crown = art('g', { class: 'crown' }, art('path', { d: 'M168 76C164 66 172 60 180 60S196 66 192 76ZM176 60C172 54 176 50 180 44C184 50 188 54 184 60Z' }), art('path', { class: 'flagpole', d: 'M180 46V18M180 19C190 14 198 24 210 18V32C198 38 190 28 180 33Z' })), door = art('path', { class: 'gate', d: 'M168 236V200A12 13 0 0 1 192 200V236Z' }), glow = art('circle', { cx: 180, cy: 216, r: 5, class: 'garbha' });
  pic.append(art('path', { class: 'plinth', d: 'M20 262H340V276H20Z' }), ...drawn, door, glow, crown);
  const go = (i: number) => {
    const all = SHRINES[shrine]!.steps; at = Math.max(0, Math.min(all.length - 1, i)); const s = all[at]!; pic.classList.toggle('down', !s.up); pic.classList.toggle('gold', s.y === 1835 || s.y === 2021);
    drawn.forEach((g, n) => { const q = stones[n]!; if (s.up) { g.style.transform = ''; return; } if (q.r < 2 && (n * 7) % 3) { g.style.transform = ''; return; } const side = q.x + q.w / 2 - 180, sx = side * (0.75 + ((n * 37) % 10) / 9) + (((n * 53) % 60) - 30), drop = 262 - q.y - q.h - ((n * 29) % 24); g.style.transform = `translate(${sx.toFixed(0)}px, ${drop.toFixed(0)}px) rotate(${((n * 71) % 90) - 45}deg)`; });
    [...line.children].forEach((q, n) => { q.classList.toggle('on', n === at); q.setAttribute('aria-pressed', String(n === at)); });
    told.replaceChildren(el('p', { class: 'where num' }, String(s.y), el('span', {}, s.up ? two('खड़ा', 'Standing') : two('ध्वस्त', 'In ruins'))), el('h3', {}, say(s.name)), el('p', {}, say(s.what)));
  };
  const rest = () => { clearTimeout(run); run = 0; play.textContent = two('समय चलाइए', 'Let time run'); }, step = () => { if (at >= SHRINES[shrine]!.steps.length - 1) { rest(); return; } go(at + 1); run = later(still ? 2 : 3.2, step); };
  const play = push(two('समय चलाइए', 'Let time run'), () => { if (run) { rest(); return; } if (at >= SHRINES[shrine]!.steps.length - 1) go(0); play.textContent = two('रुकिए', 'Pause'); run = later(0.8, step); }, 'lead');
  const open = (i: number) => { rest(); shrine = i; line.replaceChildren(...SHRINES[i]!.steps.map((s, n) => el('button', { type: 'button', class: s.up ? 'up' : 'low', 'aria-pressed': 'false', 'aria-label': `${s.y} ${say(s.name)}`, click: () => { rest(); go(n); } }))); go(0); };
  const pick = choose(two('मंदिर चुनिए', 'Choose a temple'), SHRINES.map((s) => say(s.name)), open); host.append(el('div', { class: 'pair' }, el('div', {}, pic, line), el('div', {}, pick.row, told, el('div', { class: 'row' }, play, ...pager((d) => { rest(); go(at + d); }))))); open(0);
};
