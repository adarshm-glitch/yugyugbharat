import { HEAT } from '../../../data/yatra/vidya';
import { art, card, el, glide, push, say, slide, two } from '../../dhara/kit';
export default (host: HTMLElement) => {
  const told = card(), degree = el('p', { class: 'huge num' }), pic = art('svg', { viewBox: '0 0 360 300', class: 'furnace', role: 'img', 'aria-label': two('भट्ठी', 'The furnace') }); let at = -2, stop = () => {};
  const flames = [0, 1, 2, 3, 4].map((i) => art('path', { class: 'tongue', d: 'M0 0C-16 -14 -20 -34 -6 -56C-6 -42 4 -40 4 -52C16 -36 20 -14 0 0Z', transform: `translate(${120 + i * 30} 222) scale(${1 + (i % 2) * 0.25})`, style: `--n:${i}` }));
  const rows = HEAT.map((h, i) => { const y = 268 - (h.t / 1550) * 238; return art('g', { class: 'mark-line' }, art('path', { d: `M306 ${y}H322` }), art('text', { x: 328, y: y + 4 + (i === 1 ? -7 : i === 0 ? 5 : i === 3 ? 9 : i === 4 ? -3 : i === 5 ? -4 : 0) }, String(h.t))); });
  const mercury = art('rect', { x: 296, width: 8, y: 268, height: 0, class: 'mercury' });
  pic.append(art('path', { class: 'hearth', d: 'M40 270C40 150 70 96 106 74V34H254V74C290 96 292 150 292 270H250V232A70 26 0 0 0 110 232V270Z' }), art('path', { class: 'mouth', d: 'M96 236C96 170 128 142 180 142S264 170 264 236Z' }), ...flames, art('path', { class: 'pot-in', d: 'M150 206H210L203 236H157Z' }), art('path', { class: 'melt', d: 'M152 206H208L206 215H154Z' }), art('path', { class: 'ground-line', d: 'M20 270H292V282H20Z' }), art('rect', { x: 295, width: 10, y: 28, height: 242, rx: 5, class: 'tube' }), mercury, ...rows);
  const move = (t: number) => {
    degree.textContent = `${Math.round(t)}°C`; const k = Math.min(1, t / 1500); pic.style.setProperty('--fire', k.toFixed(3)); const h = (t / 1550) * 238; mercury.setAttribute('y', String(268 - h)); mercury.setAttribute('height', String(h));
    let i = -1; HEAT.forEach((x, n) => { if (x.t <= t) i = n; }); rows.forEach((r, n) => r.classList.toggle('on', n <= i)); if (i === at) return; at = i;
    told.replaceChildren(...(i < 0 ? [el('h3', {}, two('भट्ठी ठंडी है', 'The furnace is cold')), el('p', {}, two('धौंकनी चलाइए।', 'Work the bellows.'))] : [el('h3', {}, say(HEAT[i]!.name)), el('p', {}, say(HEAT[i]!.what))]));
  };
  const bar = slide(two('ताप', 'Heat'), 1500, 1100, (v) => { stop(); move(v); }, 20, 1), go = push(two('धौंकनी चलाइए', 'Work the bellows'), () => { stop(); const a = +bar.value >= 1490 ? 20 : +bar.value; stop = glide(a, 1500, 3 + (14 * (1500 - a)) / 1480, (v) => { bar.value = String(v); move(v); }); }, 'lead');
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, degree, el('div', { class: 'steps' }, bar), told, el('div', { class: 'row' }, go)))); move(1100);
};
