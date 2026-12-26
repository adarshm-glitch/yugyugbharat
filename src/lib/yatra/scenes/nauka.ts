import { art, awake, card, choose, el, still, two } from '../../dhara/kit';
import { atlas, spotOf } from '../../prachin/tools';
const SUMMER = [two('जून से सितंबर', 'June to September'), two('वायु भारत की ओर', 'The wind blows to India'), two('दक्षिण-पश्चिम की वायु लाल सागर के पोतों को चालीस दिन में मुज़िरिस ले आती है। सोना और मदिरा उतरते हैं।', 'The south-west wind brings ships from the Red Sea to Muziris in forty days. Gold and wine are unloaded.')];
const WINTER = [two('नवंबर से फ़रवरी', 'November to February'), two('वायु समुद्र की ओर', 'The wind blows out to sea'), two('उत्तर-पूर्व की वायु पोतों को काली मिर्च, मोती और सूती वस्त्र के साथ लौटाती है। पूरब के पोत जावा और सुमात्रा चल पड़ते हैं।', 'The north-east wind takes them home with pepper, pearls and cotton. In the east, ships leave for Java and Sumatra.')];
type P = [number, number];
const WEST: P[] = [[43.6, 12.7], [51, 12.4], [60, 11.5], [69, 10.6], [75.9, 10.2]], EAST: P[] = [[88.2, 21.4], [88.5, 15], [91.5, 9], [95.2, 5.6], [98.8, 4.2]];
export default (host: HTMLElement) => {
  const { pic, top } = atlas(two('हिंद महासागर', 'The Indian Ocean'), '-280 120 690 420'), told = card(); pic.classList.add('ocean'); let winter = false;
  const path = (p: P[]) => { const q = p.map(spotOf); let d = `M${q[0]![0]} ${q[0]![1]}`; for (let i = 1; i < q.length - 1; i++) { const [x, y] = q[i]!, [a, c] = q[i + 1]!; d += `Q${x} ${y} ${(x + a) / 2} ${(y + c) / 2}`; } const z = q.at(-1)!; return art('path', { class: 'sea-road', d: `${d}L${z[0]} ${z[1]}` }); };
  const roads = [path(WEST), path(EAST)], ships = roads.map(() => art('g', { class: 'ship' }, art('path', { d: 'M-15 0H15L10 8H-10Z' }), art('path', { class: 'sail', d: 'M-1 -2V-20L13 -3Z' }), art('path', { class: 'sail', d: 'M-3 -2V-16L-12 -3Z' })));
  const winds = Array.from({ length: 26 }, (_, i) => ({ g: art('path', { class: 'gust', d: 'M-15 0H12M5 -5L12 0L5 5' }), lon: 47 + ((i * 37) % 53), lat: -4 + ((i * 53) % 25), p: (i * 0.37) % 1 })).filter((w) => !(w.lon > 71 && w.lon < 84 && w.lat > 7) && !(w.lon < 52 && w.lat > 10) && !(w.lon > 94 && w.lat > 1));
  const name = (lon: number, lat: number, t: string, a = 'start') => { const [x, y] = spotOf([lon, lat]); return art('text', { x, y, class: 'port-name', 'text-anchor': a }, t); };
  top.append(...winds.map((w) => w.g), ...roads, name(76.6, 9.6, two('मुज़िरिस', 'Muziris')), name(45, 15.4, two('लाल सागर', 'Red Sea')), name(88.6, 23.4, two('ताम्रलिप्ति', 'Tamralipti')), name(94, 0.2, two('सुमात्रा', 'Sumatra'), 'end'), ...ships);
  const long = roads.map(() => 0); let t = 0.15;
  const draw = () => {
    roads.forEach((r, i) => { long[i] ||= r.getTotalLength(); const k = winter ? 1 - t : t, own = i ? 1 - k : k, a = r.getPointAtLength(own * long[i]!), left = i ? !winter : winter; ships[i]!.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) scale(${left ? -1.25 : 1.25} 1.25)`); });
    winds.forEach((w) => { const k = (w.p + t * 2) % 1, s = winter ? -1 : 1, [x, y] = spotOf([w.lon + s * (k - 0.5) * 7, w.lat + s * (k - 0.5) * 5]); w.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${winter ? 143 : -37})`); w.g.style.opacity = (Math.sin(Math.PI * k) * 0.85).toFixed(2); });
  };
  const turn = (i: number) => { winter = i === 1; t = 0; const s = winter ? WINTER : SUMMER; told.replaceChildren(el('p', { class: 'where' }, s[0]!), el('h3', {}, s[1]!), el('p', {}, s[2]!)); draw(); };
  const row = choose(two('ऋतु', 'Season'), [two('वर्षा ऋतु', 'The rains'), two('शीत ऋतु', 'Winter')], turn); host.append(el('div', { class: 'pair' }, pic, el('div', {}, row.row, told))); turn(0);
  if (still) { t = 0.6; draw(); } else awake(host, (_, step) => { t = Math.min(1, t + step / 9); if (t >= 1) t = 0; draw(); });
};
