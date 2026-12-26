import { PARTS } from '../../../data/prachin/sindhu';
import { art, card, choose, el, say, two } from '../../dhara/kit';
import { press } from '../tools';
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '0 0 360 318', class: 'plan-city', role: 'group', 'aria-label': two('नगर की योजना', 'Plan of a city') }), told = card();
  const part = Object.fromEntries(PARTS.map((p) => [p.id, art('g', { class: `part-${p.id}`, ...press(say(p.name), () => row.set(PARTS.findIndex((q) => q.id === p.id))) })])) as Record<string, SVGGElement>;
  const box = (x: number, y: number, w: number, h: number, cls: string) => art('rect', { x, y, width: w, height: h, class: cls });
  // The lower town: three blocks by three, each of four houses around their courtyards.
  part.gali!.append(box(118, 18, 224, 250, 'street')); const cols = [126, 200, 274], rows = [26, 108, 190];
  for (const [i, x] of cols.entries()) for (const [j, y] of rows.entries()) for (let k = 0; k < 4; k++) { const w = 28, h = 33, hx = x + (k % 2) * 31, hy = y + Math.floor(k / 2) * 36, big = (i + j + k) % 3; part.ghar!.append(box(hx, hy, w, h, 'house'), box(hx + 7 + big, hy + 8, 13 - big, 14 + big, 'yard')); part.ghar!.append(art('path', { class: 'wall', d: big ? `M${hx} ${hy + 24}H${hx + w}` : `M${hx + 21} ${hy}V${hy + h}` })); }
  part.nali!.append(art('path', { class: 'drain', d: 'M193.5 20V266M267.5 20V266M120 101.500H340M120 183.500H340' })); for (const [x, y] of [[193.5, 101.5], [267.5, 183.5], [193.5, 183.5], [267.5, 101.5]]) part.nali!.append(art('circle', { cx: x!, cy: y!, r: 3, class: 'pit' }));
  for (const [x, y] of [[151, 60], [299, 142], [225, 224], [299, 60], [151, 224]]) part.kuan!.append(art('circle', { cx: x!, cy: y!, r: 6.5, class: 'ring' }), art('circle', { cx: x!, cy: y!, r: 3, class: 'water' }));
  part.durg!.append(box(14, 18, 92, 138, 'mound'), box(20, 24, 80, 126, 'mound in'), box(26, 116, 68, 28, 'house')); for (let i = 1; i < 5; i++) part.durg!.append(art('path', { class: 'wall', d: `M${26 + i * 13.6} 116V144` }));
  part.snan!.append(box(33, 34, 54, 72, 'street'), box(41, 44, 38, 52, 'stair'), box(45, 52, 30, 36, 'water')); for (const y of [46.5, 49.2, 90.8, 93.5]) part.snan!.append(art('path', { class: 'wall', d: `M46 ${y}H74` }));
  part.jal!.append(box(14, 168, 92, 100, 'mound'), box(20, 174, 80, 40, 'water'), box(20, 222, 36, 40, 'water'), box(63, 222, 37, 40, 'water'), art('path', { class: 'link', d: 'M38 214V222M82 214V222M56 242H63' })); for (const y of [183, 192, 201]) part.jal!.append(art('path', { class: 'wave', d: `M26 ${y}q5 -3 10 0t10 0t10 0t10 0t10 0t10 0` }));
  part.godi!.append(box(118, 284, 224, 26, 'water edge'), art('path', { class: 'boat', d: 'M222 298H258L250 306H230ZM239 297V287L252 296M237 297V289L228 296' }), art('path', { class: 'wave', d: 'M130 292q6 -3 12 0t12 0t12 0M286 300q6 -3 12 0t12 0t12 0' }));
  pic.append(box(8, 12, 340, 262, 'rampart'), part.gali!, part.durg!, part.jal!, part.ghar!, part.nali!, part.kuan!, part.snan!, part.godi!);
  const show = (i: number) => { const p = PARTS[i]!; pic.classList.add('chosen'); PARTS.forEach((q) => part[q.id]!.classList.toggle('on', q.id === p.id)); told.replaceChildren(el('h3', {}, say(p.name)), el('p', {}, say(p.what))); };
  const row = choose(two('नगर के भाग', 'Parts of the city'), PARTS.map((p) => say(p.name)), show, 4, 'chips');
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, row.row, told, el('p', { class: 'soft' }, two('चित्र में अनेक नगरों की वस्तुएँ एक साथ रखी हैं।', 'The drawing brings together things from several cities.'))))); show(4);
};
