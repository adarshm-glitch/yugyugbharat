import { NIGHT } from '../../../data/yatra/nirman';
import { art, card, el, say, two } from '../../dhara/kit';
import { pager } from '../../prachin/tools';
/** Eighty points, one for a lakh of people each; they stand still until the line is drawn. */
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '0 0 360 300', class: 'border-night', role: 'img', 'aria-label': two('अस्सी बिंदु, प्रत्येक एक लाख लोग', 'Eighty points, each one lakh people') }), told = card(); let at = 0, s = 7;
  const chance = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const folk = Array.from({ length: 80 }, (_, i) => { const west = i % 2 === 0, x0 = west ? 20 + chance() * 132 : 208 + chance() * 132, y0 = 22 + chance() * 256, x1 = west ? 208 + chance() * 132 : 20 + chance() * 132, y1 = 22 + chance() * 256; const c = art('circle', { r: 4.2, cx: x0, cy: y0 }); return { c, x0, y0, x1, y1, lost: i % 11 === 3 }; });
  const line = art('path', { class: 'cut-land', pathLength: 1, d: 'M186 0L176 26L192 48L170 78L184 104L168 132L188 156L174 186L192 210L172 238L186 266L178 300' }); pic.append(line, ...folk.map((f) => f.c));
  const go = (i: number) => {
    at = (i + NIGHT.length) % NIGHT.length; const x = NIGHT[at]!; line.classList.toggle('on', at > 0); pic.classList.toggle('homes', at === 4);
    folk.forEach((f, n) => { const moved = at >= 2; f.c.style.transform = moved ? `translate(${(f.x1 - f.x0).toFixed(1)}px, ${(f.y1 - f.y0).toFixed(1)}px)` : ''; f.c.style.transitionDelay = at === 2 ? `${(n % 40) * 0.045}s` : '0s'; f.c.classList.toggle('lost', at >= 3 && f.lost); });
    told.replaceChildren(el('p', { class: 'where num' }, say(x.when)), el('h3', {}, say(x.name)), el('p', {}, say(x.what)));
  };
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); go(0);
};
