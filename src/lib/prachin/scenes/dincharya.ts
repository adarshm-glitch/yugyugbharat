import { HOURS } from '../../../data/prachin/uttar';
import { art, card, el, push, say, slide, two } from '../../dhara/kit';
import { press } from '../tools';
export default (host: HTMLElement) => {
  const C = 170, pic = art('svg', { viewBox: '0 0 340 340', class: 'dial', role: 'group', 'aria-label': two('राजा के दिन के सोलह भाग', 'The sixteen parts of the king’s day') }), told = card();
  // Noon stands at the top. The first part begins at sunrise, taken here as six.
  const turn = (h: number) => ((h - 12) / 24) * Math.PI * 2 - Math.PI / 2, p = (r: number, a: number) => `${(C + r * Math.cos(a)).toFixed(1)} ${(C + r * Math.sin(a)).toFixed(1)}`;
  const parts = HOURS.map((h, i) => { const a = turn(6 + i * 1.5) + 0.012, z = turn(7.5 + i * 1.5) - 0.012, m = (a + z) / 2, sleep = i > 9 && i < 13; return art('g', { class: `part-of-day ${i < 8 ? 'light-time' : 'dark-time'}${sleep ? ' sleep' : ''}`, ...press(say(h), () => { bar.value = String((6.75 + i * 1.5) % 24); go(+bar.value); }) }, art('path', { d: `M${p(88, a)}L${p(162, a)}A162 162 0 0 1 ${p(162, z)}L${p(88, z)}A88 88 0 0 0 ${p(88, a)}Z` }), art('text', { x: C + 126 * Math.cos(m), y: C + 126 * Math.sin(m) + 5.5, class: 'num' }, String((i % 8) + 1))); });
  const hand = art('path', { class: 'hand', d: `M${C} ${C}V22`, 'stroke-linecap': 'round' }), clock = art('text', { x: C, y: C + 10, class: 'middle num' }), sun = art('circle', { cx: C, cy: C, r: 58, class: 'core' });
  pic.append(...parts, hand, sun, clock);
  const two2 = (n: number) => String(n).padStart(2, '0'), said = (h: number) => `${Math.floor(h) % 24}:${two2(Math.round((h % 1) * 60) % 60)}`;
  const go = (h: number) => { const i = Math.floor((((h - 6 + 24) % 24) + 1e-6) / 1.5) % 16, from = (6 + i * 1.5) % 24; parts.forEach((g, k) => g.classList.toggle('on', k === i)); hand.setAttribute('transform', `rotate(${((h - 12) / 24) * 360} ${C} ${C})`); clock.textContent = said(h); pic.classList.toggle('by-night', i > 7);
    told.replaceChildren(el('p', { class: 'where num' }, i < 8 ? two(`दिन का भाग ${i + 1}`, `Part ${i + 1} of the day`) : two(`रात का भाग ${i - 7}`, `Part ${i - 7} of the night`), el('span', {}, `${said(from)}–${said((from + 1.5) % 24)}`)), el('p', { class: 'big' }, say(HOURS[i]!))); };
  const bar = slide(two('समय', 'Time'), 23.75, 0, go, 0, 0.25), now = () => { const d = new Date(), h = d.getHours() + d.getMinutes() / 60; bar.value = String(h); go(h); };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'steps' }, bar), el('div', { class: 'row' }, push(two('इस समय', 'Right now'), now, 'lead'))))); now();
};
