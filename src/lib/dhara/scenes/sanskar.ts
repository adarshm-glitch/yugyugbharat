import { ASHRAMS, RITES } from '../../../data/dhara/lists';
import { art, card, el, glide, push, say, slide, still, two } from '../kit';
import { sound } from '../sound';
/** One small drawing for each rite, on a field of 48. */
const SIGNS = [
  'M24 41V21M24 27C15 27 11 21 11 13C20 13 24 18 24 27M24 23C33 23 37 17 37 9C28 9 24 14 24 23',
  'M24 7C15 17 11 23 11 30A13 13 0 0 0 37 30C37 23 33 17 24 7ZM24 37A7 7 0 0 1 17 30',
  'M17 34A8 8 0 1 0 17 33.9M20 28L38 10M34 8L41 15M30 14L35 19M12 34H22M17 29V39',
  'M24 14A5 5 0 1 0 24 4A5 5 0 0 0 24 14M12 24C12 40 18 44 24 44C30 44 36 40 36 24C30 28 18 28 12 24ZM17 21C20 17 28 17 31 21',
  'M9 12H39V36H9ZM15 20H33M20 20V31M20 26C28 22 31 26 28 31',
  'M24 32A8 8 0 1 0 24 16A8 8 0 0 0 24 32M24 5V10M24 38V43M5 24H10M38 24H43M10.6 10.6L14 14M34 34L37.4 37.4M37.4 10.6L34 14M14 34L10.6 37.4',
  'M7 23H41C41 34 33 40 24 40C15 40 7 34 7 23ZM14 23C14 16 34 16 34 23M20 11C18 9 22 7 20 4M28 11C26 9 30 7 28 4',
  'M10 8L31 33M38 8L17 33M14 41A6 6 0 1 0 14 29A6 6 0 0 0 14 41M34 41A6 6 0 1 0 34 29A6 6 0 0 0 34 41',
  'M18 29C13 24 13 8 25 8C35 8 37 18 32 24C28 29 29 36 23 37C20 37 18 35 18 32M20 21C20 15 29 14 28 20M24 41A2.5 2.5 0 1 0 24 46A2.5 2.5 0 0 0 24 41',
  'M7 9H33V37H7ZM13 17H26M19 17V30M13 24C20 20 24 24 20 29M43 8L36 33L35 38L38 34L45 9Z',
  'M24 5A6 6 0 1 0 24 17A6 6 0 0 0 24 5M12 43C12 28 16 21 24 21C32 21 36 28 36 43M31 22C28 30 20 37 13 38',
  'M8 11H40M8 11V33H40V11M13 17H35M13 22H35M13 27H27M12 38H36',
  'M8 43L23 27M23 27L33 6C41 11 43 21 36 29L23 27ZM12 33L18 39',
  'M8 42V24L24 10L40 24V42M19 42V29H29V42M24 4V10',
  'M18 31A12 12 0 1 0 18 7A12 12 0 0 0 18 31M30 31A12 12 0 1 0 30 7A12 12 0 0 0 30 31M6 41H6.1M12 41H12.1M18 41H18.1M24 41H24.1M30 41H30.1M36 41H36.1M42 41H42.1',
  'M24 33C16 30 14 22 19 15C20 20 22 20 22 15C22 9 26 7 24 2C33 8 37 16 33 25C31 30 28 32 24 33ZM8 35.5H40M12 40H36M8 44.5H40M8 35.5V44.5M40 35.5V44.5',
];
export default (host: HTMLElement) => {
  const n = RITES.length, pic = art('svg', { viewBox: '0 0 360 262', class: 'path', role: 'group', 'aria-label': two('सोलह संस्कारों का पथ', 'The path of sixteen rites') });
  /** Steps along the path: the last rite waits at the far end, beyond the four ashramas. */
  const END = 17, step = (i: number) => (i < n - 1 ? i : END);
  const seat = (i: number) => { const a = Math.PI * (1 - i / END); return [180 + 160 * Math.cos(a), 206 - 172 * Math.sin(a)] as const; };
  const arc = (from: number, to: number) => `M${Array.from({ length: 40 }, (_, i) => seat(from + ((to - from) * i) / 39).map((v) => v.toFixed(1)).join(' ')).join('L')}`;
  pic.append(art('path', { class: 'ground', d: 'M0 206H360' }), art('path', { class: 'way', d: arc(0, END) }));
  ASHRAMS.forEach((a, i) => pic.append(art('path', { class: `ashram a${i}`, d: arc(a.from, a.to) })));
  const gone = art('path', { class: 'gone' }), glow = art('circle', { r: 17, class: 'glow' }), sun = art('circle', { r: 9, class: 'sun' }), sign = art('path', { class: 'sign', transform: 'translate(144 88) scale(1.5)' });
  const stops = RITES.map((r, i) => { const [x, y] = seat(step(i)); return art('g', { class: 'stop', role: 'button', tabindex: 0, 'aria-label': say(r.name), click: () => go(i), keydown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } } }, art('circle', { cx: x, cy: y, r: 13, class: 'touch' }), art('circle', { cx: x, cy: y, r: 3.6 })); });
  const low = art('g', { class: 'key' }); const col = [two('4', '6'), two('96', '82'), two('186', '186'), two('276', '262')].map(Number); ASHRAMS.forEach((a, i) => low.append(art('rect', { x: col[i]!, y: 226, width: 10, height: 10, class: `ashram a${i}` }), art('text', { x: col[i]! + 14, y: 235.5 }, say(a.name))));
  pic.append(gone, ...stops, glow, sun, sign, low);
  const told = card(); let at = -1, pos = 0, stop = () => {};
  const go = (i: number) => {
    at = Math.max(0, Math.min(n - 1, i)); const r = RITES[at]!; bar.value = String(at);
    stop(); stop = glide(pos, step(at), at === n - 1 ? 2.2 : 0.7, (v) => { pos = v; const [x, y] = seat(v); for (const c of [sun, glow]) { c.setAttribute('cx', String(x)); c.setAttribute('cy', String(y)); } gone.setAttribute('d', v > 0.02 ? arc(0, v) : ''); });
    sign.setAttribute('d', SIGNS[at]!); if (!still) { sign.style.animation = 'none'; void sign.getBoundingClientRect(); sign.style.animation = ''; }
    stops.forEach((s, k) => s.classList.toggle('on', k <= at));
    told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / 16`, el('span', {}, say(r.when))), el('h3', {}, say(r.name)), el('p', {}, say(r.what)), at === n - 1 ? el('p', { class: 'line', lang: 'sa' }, 'वायुरनिलममृतमथेदं भस्मान्तं शरीरम्') : '', at === n - 1 ? el('p', { class: 'soft' }, two('प्राण अमर वायु में मिले, और यह शरीर भस्म में। (ईशोपनिषद् 17)', 'May the breath join the deathless wind, and this body end in ash. (Isha Upanishad 17)')) : '');
    if (at === n - 1) sound.bell(0.22); else sound.note([0, 2, 4, 5, 7, 9, 11, 12, 14, 11, 12, 14, 12, 16, 19, 12][at]!);
  };
  const bar = slide(two('जीवन का पथ', 'The path of life'), n - 1, 0, go);
  const back = push('‹', () => go(at - 1), 'sq'), on = push('›', () => go(at + 1), 'sq'); back.setAttribute('aria-label', two('पिछला', 'Previous')); on.setAttribute('aria-label', two('अगला', 'Next'));
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, el('div', { class: 'steps' }, back, bar, on), told))); go(3);
};
