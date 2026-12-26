import { FORTS } from '../../../data/yatra/shaurya';
import { art, card, el, say, two } from '../../dhara/kit';
import { pager, press } from '../../prachin/tools';
/** The Sahyadri seen from the sea: islands on the left, the coast, the peaks, the plateau. */
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '0 0 360 250', class: 'sahyadri', role: 'group', 'aria-label': two('सह्याद्रि और सागर', 'The Sahyadri and the sea') }), told = card(), name = art('text', { class: 'fort-name' }); let at = 0;
  pic.append(art('path', { class: 'far-hill', d: 'M96 190L132 120 150 128 176 84 196 92 214 56 236 86 262 62 280 70 300 44 322 96 360 88V250H96Z' }),
    art('path', { class: 'near-hill', d: 'M110 206C122 196 132 186 140 150C146 112 146 100 150 100C156 100 158 120 164 116C170 96 172 68 176 68C182 68 184 96 190 92C196 70 200 42 204 42C210 42 214 78 220 86C226 82 230 70 234 70C240 70 244 82 250 78C254 62 258 48 262 48C268 48 272 66 278 58C284 42 288 28 292 28C298 28 300 74 304 98C308 112 312 112 316 112C330 112 330 130 336 156H348C354 156 356 170 360 176V250H100Z' }),
    art('path', { class: 'sea-water', d: 'M0 214C40 208 80 214 112 204C124 214 134 236 150 250H0Z' }), ...[0, 1, 2].map((i) => art('path', { class: 'swell', d: `M${4 + i * 30} ${228 + i * 7}q8 -5 16 0t16 0t16 0` })));
  const marks = FORTS.map((f, i) => art('g', { class: 'fort', transform: `translate(${f.x} ${f.y})`, ...press(say(f.name), () => go(i)) }, art('circle', { r: 19, class: 'touch' }), ...(f.y > 180 && f.x < 100 ? [art('path', { class: 'isle', d: 'M-15 12C-10 4 10 4 15 12Z' })] : []), art('path', { class: 'wall', d: 'M-10 8V-4H-7V-1H-4V-4H-1.500V-1H1.500V-4H4V-1H7V-4H10V8ZM-1 -4V-13L6 -10.500L0 -8V-4Z' })));
  pic.append(...marks, name);
  const go = (i: number) => { at = (i + FORTS.length) % FORTS.length; const f = FORTS[at]!; marks.forEach((m, n) => m.classList.toggle('on', n === at)); const right = f.x > 230, mid = f.x > 60 && !right; name.setAttribute('x', String(right ? f.x - 16 : mid ? f.x : f.x - 14)); name.setAttribute('y', String(right ? f.y + 4 : f.y + 25)); name.setAttribute('text-anchor', right ? 'end' : mid ? 'middle' : 'start'); name.textContent = say(f.name); told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / 12`, el('span', {}, say(f.kind))), el('h3', {}, say(f.name)), el('p', {}, say(f.what))); };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); go(4);
};
