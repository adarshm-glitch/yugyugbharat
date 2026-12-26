import maps from '../../data/dhara/maps.json';
import { art } from './kit';
/** India as the Survey of India draws its borders, on a field 353 by 380. */
export const spotOf = ([lon, lat]: readonly [number, number]) => [(lon - 67) * 11.4, (37.4 - lat) * 12.3] as const;
export const india = (label: string) => {
  const pic = art('svg', { viewBox: '-2 2 357 384', class: 'map', role: 'group', 'aria-label': label });
  const land = art('path', { d: maps.india, class: 'land' }), water = art('g', { class: 'rivers' }), top = art('g');
  const rivers = Object.fromEntries(Object.entries(maps.rivers).map(([k, v]) => { const q = art('path', { d: v.join(''), class: `river ${k}` }); water.append(q); return [k, q]; })) as Record<keyof typeof maps.rivers, SVGPathElement>;
  pic.append(land, water, top);
  return { pic, rivers, top };
};
/** A name beside a point, kept inside the picture. */
export const tag = (x: number, y: number, text: string, width = 353) => {
  const right = x > width * 0.62, t = art('text', { x: x + (right ? -13 : 13), y: y + 4.5, 'text-anchor': right ? 'end' : 'start', class: 'tag' }, text);
  return t;
};
export { maps };
