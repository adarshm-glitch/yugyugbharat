import { RAGAS } from '../../../data/yatra/kala';
import { art, card, el, later, push, say, two } from '../../dhara/kit';
import { sound } from '../../dhara/sound';
import { pager } from '../../prachin/tools';
import { ring } from '../kit';
const NAMES = ['सा', 'रे॒', 'रे', 'ग॒', 'ग', 'म', 'म॑', 'प', 'ध॒', 'ध', 'नि॒', 'नि'], ROMAN = ['Sa', 're', 'Re', 'ga', 'Ga', 'ma', 'Ma', 'Pa', 'dha', 'Dha', 'ni', 'Ni'];
/** The day as a ring of eight watches. The notes are those of recorded strings, over a real tanpura if it is wanted. */
export default (host: HTMLElement) => {
  const HEAR = two('राग सुनिए', 'Hear the raga'), lead = push(HEAR, () => play(), 'lead'), told = card(), pic = art('svg', { viewBox: '0 0 360 150', class: 'ladder-notes', role: 'img', 'aria-label': two('आरोह और अवरोह', 'Ascent and descent') }); let at = 0, timers: number[] = [];
  const quiet = (still = false) => { if (timers.length) { lead.textContent = HEAR; if (still) sound.still(); } timers.forEach(clearTimeout); timers = []; pic.querySelectorAll('.ring-now').forEach((x) => x.classList.remove('ring-now')); };
  const r = ring(two('दिन के आठ प्रहर', 'The eight watches of the day'), RAGAS.map((x) => ({ size: 1, name: `${two(x.hi, x.en)} ${x.time}`, tag: x.time })), (i) => {
    quiet(true); at = i; const x = RAGAS[i]!, all = [...x.up, ...x.down], w = 340 / all.length, y = (n: number) => 126 - ((n + 2) / 14) * 104; r.pic.classList.toggle('night-hours', i >= 4);
    r.core.replaceChildren(art('circle', { r: 44, class: i < 4 ? 'by-day' : 'by-night' }), ...(i < 4 ? [] : [art('circle', { r: 40, cx: 18, cy: -8, class: 'shade' })]), art('text', { y: 72, class: 'under' }, i < 2 ? two('पूर्वाह्न', 'Morning') : i < 4 ? two('अपराह्न', 'Afternoon') : i < 6 ? two('संध्या और रात', 'Evening') : two('मध्यरात्रि से भोर', 'Before dawn')));
    pic.replaceChildren(art('path', { class: 'flow', d: all.map((n, k) => `${k ? 'L' : 'M'}${(10 + w * (k + 0.5)).toFixed(1)} ${y(n).toFixed(1)}`).join('') }), ...all.map((n, k) => art('g', { transform: `translate(${(10 + w * (k + 0.5)).toFixed(1)} ${y(n).toFixed(1)})` }, art('circle', { r: 8 }), art('text', { y: y(n) < 60 ? 24 : -13 }, two(NAMES[((n % 12) + 12) % 12]!, ROMAN[((n % 12) + 12) % 12]!)))));
    told.replaceChildren(el('p', { class: 'where num' }, two(`प्रहर ${i + 1}`, `Watch ${i + 1}`), el('span', {}, two(`${x.time} ${i < 2 ? 'प्रातः' : i < 4 ? 'दोपहर' : i < 6 ? 'रात' : 'भोर से पहले'}`, `${x.time}${i < 2 ? ' am' : i < 6 ? ' pm' : ' am'}`))), el('h3', {}, two(`राग ${x.hi}`, `Raga ${x.en}`)), el('p', {}, say(x.what)));
  }, { inner: 92, outer: 150 });
  const play = () => { if (timers.length) { quiet(true); return; } const x = RAGAS[at]!, step = 0.52, list: [number, number][] = [...x.up.map((n, k) => [n, k * step] as [number, number]), ...x.down.map((n, k) => [n, (x.up.length + 0.6 + k) * step] as [number, number])]; sound.notes(list, 0.7); lead.textContent = two('रोकिए', 'Stop'); const g = pic.querySelectorAll('g'); list.forEach(([, when], k) => timers.push(later(when, () => { g.forEach((q) => q.classList.remove('ring-now')); g[k]?.classList.add('ring-now'); }))); timers.push(later(list.at(-1)![1] + 0.8, () => quiet())); };
  const drone = push(two('तानपूरा', 'Tanpura'), () => { if (sound.any()) { quiet(); sound.stop(); } else void sound.start(); }); drone.setAttribute('aria-pressed', 'false'); sound.listen((on, coming) => { if (!on && !coming) quiet(); drone.setAttribute('aria-pressed', String(on || coming)); drone.classList.toggle('waiting', coming); });
  host.append(el('div', { class: 'pair' }, r.pic, el('div', {}, told, pic, el('div', { class: 'row' }, lead, drone, ...pager((d) => r.set((at + d + 8) % 8)))))); r.set(0);
};
