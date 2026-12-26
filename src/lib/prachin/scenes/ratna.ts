import { JEWELS } from '../../../data/prachin/rajdharma';
import { art, card, el, glide, later, push, say, still, two } from '../../dhara/kit';
import { pager, press } from '../tools';
export default (host: HTMLElement) => {
  const n = JEWELS.length, C = 170, pic = art('svg', { viewBox: '0 0 340 340', class: 'jewels', role: 'group', 'aria-label': two('राजा के रत्न', 'The jewels of the king') }), told = card(); let at = -1, pos = 0, stop = () => {}, run = 0;
  const seat = (v: number, r = 134) => { const a = -Math.PI / 2 + (v / n) * Math.PI * 2; return [C + r * Math.cos(a), C + r * Math.sin(a)] as const; };
  const gems = JEWELS.map((j, i) => { const [x, y] = seat(i); return art('g', { class: 'gem', transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, ...press(say(j.name), () => { clearTimeout(run); go(i); }) }, art('circle', { r: 25, class: 'touch' }), art('path', { d: 'M-15 -7L-8 -16H8L15 -7L0 17Z', class: 'stone' }), art('path', { d: 'M-15 -7H15M-8 -16L-5 -7L0 17L5 -7L8 -16', class: 'cut-line' })); });
  const king = art('g', { class: 'king' }, art('path', { d: 'M-13 -9A13 9 0 0 1 13 -9ZM-1 -9H1V11H-1ZM-1.200 -21H1.200V-17H-1.200Z' })), centre = art('text', { x: C, y: C + 8, class: 'middle' }), under = art('text', { x: C, y: C + 32, class: 'under' });
  pic.append(art('circle', { cx: C, cy: C, r: 134, class: 'orbit' }), ...gems, king, centre, under);
  const place = (v: number) => { pos = v; const [x, y] = seat(v, 98); king.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); };
  const go = (i: number) => {
    at = (i + n) % n; const j = JEWELS[at]!; let to = at; while (to - pos > n / 2) to -= n; while (pos - to > n / 2) to += n; stop(); stop = glide(pos, to, 0.8, place, () => { pos = at; });
    gems.forEach((g, k) => g.classList.toggle('on', k === at)); gems[at]!.classList.add('seen'); centre.textContent = say(j.name); under.textContent = say(j.god);
    told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / ${n}`, el('span', {}, two(`आहुति: ${j.god.hi}`, `Offering to ${j.god.en}`))), el('h3', {}, say(j.name)), el('p', {}, say(j.what)));
  };
  const oath = () => { clearTimeout(run); gems.forEach((g) => g.classList.add('seen')); told.replaceChildren(el('p', { class: 'where' }, two('राजा की शपथ', 'The king’s oath')), el('p', { class: 'mantra', lang: 'sa' }, 'यां च रात्रीमजायेऽहं यां च प्रेतास्मि …'), el('p', {}, two('“जिस रात मैं जन्मा और जिस रात मरूँगा, उनके बीच का मेरा सारा पुण्य, मेरी आयु और संतान ले लेना, यदि मैं तुमसे द्रोह करूँ।”', '“From the night I was born to the night I die, take all my merit, my years and my children, if ever I betray you.”')), el('p', { class: 'soft' }, two('ऐतरेय ब्राह्मण 8.15', 'Aitareya Brahmana 8.15'))); };
  const walk = push(two('सबके घर चलिए', 'Visit every house'), () => { let i = 0; clearTimeout(run); const next = () => { go(i); if (++i < n) run = later(still ? 0.05 : 1.6, next); else run = later(still ? 0.05 : 1.8, oath); }; next(); }, 'lead');
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => { clearTimeout(run); go(at + d); }), walk, push(two('राजा की शपथ', 'The oath'), oath))))); place(0); go(0);
};
