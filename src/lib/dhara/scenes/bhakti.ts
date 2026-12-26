import { STREAMS, VOICES } from '../../../data/dhara/places';
import { art, card, el, push, say, slide, two } from '../kit';
import { india, spotOf, tag } from '../map';
import { sound } from '../sound';
export default (host: HTMLElement) => {
  const { pic, top } = india(two('वाणी की यात्रा का मानचित्र', 'A map of voices')), told = card(), web = art('g', { class: 'web' }); pic.insertBefore(web, top); pic.classList.add('dark');
  const p = VOICES.map((v) => spotOf(v.at)); let at = 0, timer = 0;
  const key = el('p', { class: 'key' }, ...(Object.keys(STREAMS) as (keyof typeof STREAMS)[]).map((s) => el('span', { class: s }, el('i', {}), say(STREAMS[s]))));
  const name = art('g'); const lamps = VOICES.map((v, i) => { const [x, y] = p[i]!, g = art('g', { class: `voice ${v.stream}`, transform: `translate(${x} ${y})`, role: 'button', tabindex: 0, 'aria-label': say(v.name), click: () => { halt(); go(i); }, keydown: (e: KeyboardEvent) => { if (e.key === 'Enter') { halt(); go(i); } } }, art('circle', { r: 12, class: 'touch' }), art('circle', { r: 11, class: 'glow' }), art('circle', { r: 4.2 })); top.append(g); return g; });
  top.append(name);
  const threads = VOICES.map((v, i) => { let k = i - 1; while (k >= 0 && VOICES[k]!.stream !== v.stream) k--; if (k < 0) return undefined; const [x1, y1] = p[k]!, [x2, y2] = p[i]!, q = art('path', { class: v.stream, pathLength: 1, d: `M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * 0.16} ${(y1 + y2) / 2 - (x2 - x1) * 0.16} ${x2} ${y2}` }); web.append(q); return q; });
  const go = (i: number, quiet = false) => {
    at = Math.max(0, Math.min(VOICES.length - 1, i)); const v = VOICES[at]!; bar.value = String(at);
    lamps.forEach((g, k) => { g.classList.toggle('lit', k <= at); g.classList.toggle('on', k === at); }); threads.forEach((q, k) => q?.classList.toggle('lit', k <= at));
    name.replaceChildren(tag(...p[at]!, say(v.name)));
    told.replaceChildren(el('p', { class: 'where' }, v.when ? say(v.when) : String(v.year), el('span', {}, `${say(v.place)}, ${say(v.tongue)}`)), el('h3', {}, say(v.name)), el('p', { class: `line ${v.script}`, lang: { deva: 'sa', tamil: 'ta', kannada: 'kn', telugu: 'te', malayalam: 'ml', gujarati: 'gu', gurmukhi: 'pa', odia: 'or', bangla: 'as' }[v.script] }, v.says), el('p', {}, say(v.means)));
    if (!quiet) { sound.note([0, 2, 4, 7, 9][at % 5]! + 12 * Math.floor((at % 10) / 5)); sound.ting(0.12, 0.12); }
  };
  const bar = slide(two('समय', 'Time'), VOICES.length - 1, 0, (v) => { halt(); go(v); });
  const halt = () => { clearInterval(timer); timer = 0; start.textContent = two('यात्रा देखिए', 'Watch the journey'); };
  const start = push('', () => { if (timer) { halt(); return; } if (at >= VOICES.length - 1) go(0); start.textContent = two('रोकिए', 'Stop'); timer = window.setInterval(() => { if (at >= VOICES.length - 1) halt(); else go(at + 1); }, 2600); }, 'lead');
  const back = push('‹', () => { halt(); go(at - 1); }, 'sq'), on = push('›', () => { halt(); go(at + 1); }, 'sq'); back.setAttribute('aria-label', two('पिछला', 'Previous')); on.setAttribute('aria-label', two('अगला', 'Next'));
  host.append(el('div', { class: 'pair' }, el('div', {}, pic, key), el('div', {}, el('div', { class: 'steps' }, back, bar, on), told, el('div', { class: 'row mid' }, start)))); halt(); go(0, true);
  new IntersectionObserver(([v]) => { if (!v!.isIntersecting && timer) halt(); }).observe(pic);
};
