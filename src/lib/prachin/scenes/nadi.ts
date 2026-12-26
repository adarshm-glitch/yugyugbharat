import { SITES } from '../../../data/prachin/sindhu';
import { art, card, el, glide, push, say, slide, two } from '../../dhara/kit';
import { atlas, label, light, spotOf } from '../tools';
/** What was happening, by the year before the common era. */
const AGES: [number, string, string, string, string][] = [
  [3300, 'गाँव', 'Villages', 'भरी हुई सरस्वती के तट पर पहले गाँव। खेती, पशुपालन और मिट्टी के घर।', 'The first villages on a full Sarasvati: farms, herds and houses of clay.'],
  [2600, 'गाँव से नगर', 'From village to town', 'गाँव बढ़कर नगर बनने लगे। दुर्ग, घड़े और मुद्राएँ बनीं।', 'Villages grow into towns, with walls, painted pots and the first seals.'],
  [1900, 'नगरों का युग', 'The age of cities', 'सिंधु, सरस्वती और सागर के तट पर महानगर, जिनकी ईंट और तौल एक थी।', 'Great cities on the Sindhu, the Sarasvati and the sea, with one brick and one set of weights.'],
  [0, 'नदी सूखी, लोग चले', 'The river dries, the people move on', 'वर्षा घटी और सरस्वती सूख गई। लोग पूर्व में गंगा-यमुना की ओर बढ़े, और अपनी रीतियाँ साथ ले गए।', 'The rains weaken and the Sarasvati runs dry. The people move east to the Ganga and the Yamuna, and take their ways with them.'],
];
export default (host: HTMLElement) => {
  const X: [number, number] = [-16, 156], { pic, rivers, top } = atlas(two('सिंधु और सरस्वती के नगर', 'Cities of the Sindhu and the Sarasvati'), '-16 48 172 166'), told = card(), year = el('p', { class: 'huge num' }), names = art('g');
  const [ax, ay] = spotOf([74.1, 29.4]), [bx, by] = spotOf([77.6, 28.9]), [cx, cy] = spotOf([79.6, 27.6]), trek = art('path', { class: 'trek', d: `M${ax} ${ay}Q${bx} ${by - 12} ${cx} ${cy}` });
  let shown = -1; const dots = SITES.map((s, i) => light(s.at, say(s.name), () => { shown = i; site(); }, 2.3));
  top.append(trek, ...dots, names);
  const site = () => { const s = SITES[shown]!; dots.forEach((d, k) => d.classList.toggle('on', k === shown)); names.replaceChildren(label(s.at, say(s.name), X, 8)); told.replaceChildren(el('h3', {}, say(s.name)), el('p', {}, say(s.what))); };
  const move = (v: number) => {
    const y = -v, age = AGES.find((a) => y >= a[0])!; year.textContent = two(`${y} ई.पू.`, `${y} BCE`);
    SITES.forEach((s, i) => { dots[i]!.classList.toggle('lit', y <= s.from && y >= s.to); dots[i]!.classList.toggle('gone', y < s.to); dots[i]!.classList.toggle('yet', y > s.from); });
    const flow = y >= 2500 ? 1 : y <= 1900 ? 0.12 : 0.12 + (0.88 * (y - 1900)) / 600; rivers.saraswati!.style.cssText = `stroke-width:${(0.7 + flow * 3.1).toFixed(2)}px;opacity:${(0.35 + flow * 0.6).toFixed(2)};stroke-dasharray:${flow > 0.5 ? 'none' : '1.5 3'}`;
    trek.classList.toggle('on', y < 1900); shown = -1; dots.forEach((d) => d.classList.remove('on')); names.replaceChildren(); told.replaceChildren(el('h3', {}, two(age[1], age[2])), el('p', {}, two(age[3], age[4])));
  };
  let stop = () => {}; const bar = slide(two('वर्ष', 'Year'), -1300, -7000, (v) => { stop(); move(v); }, -7000, 100);
  const play = push(two('समय चलाइए', 'Let time run'), () => { stop(); let last = 1; stop = glide(-7000, -1300, 13, (v) => { const q = Math.round(v / 100) * 100; if (q !== last) { last = q; bar.value = String(q); move(q); } }); }, 'lead');
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, year, el('div', { class: 'steps' }, bar), told, el('div', { class: 'row' }, play)))); bar.value = '-2400'; move(-2400);
};
