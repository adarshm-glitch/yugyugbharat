// What the chapters of "प्राचीन भारत" share beyond the tools of "सनातन धारा".
import maps from '../../data/dhara/maps.json';
import type { Both } from '../i18n';
import { art, el, push, say, two } from '../dhara/kit';
import { spotOf } from '../dhara/map';
export { spotOf };
/** India with its neighbours' land around it, seen through one window of the field that `spotOf` uses. */
export const atlas = (label: string, view: string) => {
  const pic = art('svg', { viewBox: view, class: 'atlas', role: 'group', 'aria-label': label });
  const rivers = Object.fromEntries(Object.entries(maps.rivers).map(([k, v]) => [k, art('path', { d: (v as string[]).join(''), class: `river ${k}` })])) as Record<string, SVGPathElement>, top = art('g');
  pic.append(art('path', { d: maps.asia, class: 'far', transform: 'matrix(2.85 0 0 2.8605 -444.6 -155)' }), art('path', { d: maps.india, class: 'land' }), art('g', {}, ...Object.values(rivers)), top);
  return { pic, rivers, top };
};
/** A point that can be touched. */
export const light = (at: readonly [number, number], name: string, act: () => void, r = 4) => {
  const [x, y] = spotOf(at);
  return art('g', { class: 'light', transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, ...press(name, act) }, art('circle', { r: r * 3, class: 'touch' }), art('circle', { r: r * 2.4, class: 'glow' }), art('circle', { r, class: 'dot' }));
};
export const press = (name: string, act: () => void) => ({ role: 'button', tabindex: 0, 'aria-label': name, click: act, keydown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } } });
/** The name of the chosen point, beside it and inside the window. */
export const label = (at: readonly [number, number], text: string, window: [number, number], size: number) => {
  const [x, y] = spotOf(at), right = x > (window[0] + window[1]) / 2;
  // Browsers do not draw letters smaller than six units, so the size is a scale and the letters stay large.
  return art('text', { transform: `translate(${(x + (right ? -size * 0.8 : size * 0.8)).toFixed(2)} ${(y + size * 0.34).toFixed(2)}) scale(${(size / 16).toFixed(4)})`, 'text-anchor': right ? 'end' : 'start', class: 'tag', 'font-size': 16 }, text);
};
export const pager = (step: (d: number) => void) => {
  const back = push('‹', () => step(-1), 'sq'), on = push('›', () => step(1), 'sq'); back.setAttribute('aria-label', two('पिछला', 'Previous')); on.setAttribute('aria-label', two('अगला', 'Next'));
  return [back, on] as const;
};
/** A grid of small line drawings; the chosen one is lit, and those already seen stay warm. */
export const tiles = (group: string, list: { name: Both; sign?: string }[], pick: (i: number) => void) => {
  const all = list.map((x, i) => el('button', { type: 'button', class: 'stampy', 'aria-pressed': 'false', click: () => set(i) }, ...(x.sign ? [art('svg', { viewBox: '0 0 48 48', 'aria-hidden': 'true' }, art('path', { d: x.sign }))] : []), el('span', {}, say(x.name))));
  const set = (i: number) => { all.forEach((q, k) => q.setAttribute('aria-pressed', String(k === i))); all[i]!.classList.add('seen'); pick(i); };
  return { grid: el('div', { class: 'stamps', role: 'group', 'aria-label': group }, ...all), set, all };
};
export const bce = (y: number) => (y < 0 ? two(`${-y} ई.पू.`, `${-y} BCE`) : two(`${y} ई.`, `${y} CE`));
