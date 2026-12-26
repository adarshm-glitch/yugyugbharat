import { KUMBH, SIGNS } from '../../../data/yatra/prayag';
import { art, card, choose, el, glide, say, two } from '../../dhara/kit';
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '-170 -170 340 340', class: 'rashi', role: 'img', 'aria-label': two('राशिचक्र में सूर्य और बृहस्पति', 'The Sun and Jupiter in the zodiac') }), told = card(), P = (r: number, i: number) => { const a = (-90 - i * 30) * (Math.PI / 180); return [r * Math.cos(a), r * Math.sin(a)] as const; };
  const cells = SIGNS.map((s, i) => { const a = -90 - i * 30, q = (r: number, d: number) => { const t = ((a + d) * Math.PI) / 180; return `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`; }, [x, y] = P(141, i); return art('g', { class: 'cell' }, art('path', { d: `M${q(118, -14.6)}L${q(164, -14.6)}A164 164 0 0 1 ${q(164, 14.6)}L${q(118, 14.6)}A118 118 0 0 0 ${q(118, -14.6)}Z` }), art('text', { x, y: y + 4.5 }, say(s))); });
  const sun = art('g', { class: 'surya' }, art('circle', { r: 26, class: 'glow' }), art('circle', { r: 13 })), guru = art('g', { class: 'guru' }, art('circle', { r: 20, class: 'glow' }), art('circle', { r: 9.5 }), art('path', { d: 'M-9 -2.500H9M-9.300 1.500H9.300' }));
  const tag = (t: string, c: string) => art('text', { class: `heaven ${c}` }, t), ts = tag(two('सूर्य', 'Sun'), 's'), tg = tag(two('बृहस्पति', 'Jupiter'), 'g'), pot = art('path', { class: 'pot', d: 'M-15 -13H15M-11 -13C-10 -7 -16 -4 -19 3C-23 17 -12 25 0 25S23 17 19 3C16 -4 10 -7 11 -13M-7 -13C-12 -24 -4 -24 0 -32C4 -24 12 -24 7 -13' });
  pic.append(...cells, art('circle', { r: 92, class: 'path-of' }), art('circle', { r: 62, class: 'path-of' }), pot, sun, guru, ts, tg); let a = 0, g = 0, stop = () => {};
  const put = () => { const [x, y] = P(92, a), [u, v] = P(62, g); sun.setAttribute('transform', `translate(${x} ${y})`); guru.setAttribute('transform', `translate(${u} ${v})`); ts.setAttribute('x', String(x)); ts.setAttribute('y', String(y + (y > 60 ? -19 : 29))); tg.setAttribute('x', String(u)); tg.setAttribute('y', String(v + (v > 20 ? -16 : 24))); };
  const open = (i: number, quick = false) => {
    const k = KUMBH[i]!; stop(); cells.forEach((c, n) => { c.classList.toggle('sun', n === k.sun); c.classList.toggle('jup', n === k.guru); }); const from = [a % 12, g % 12] as const, to = [k.sun, k.guru] as const, fwd = (x: number, y: number) => x + ((((y - x) % 12) + 12) % 12);
    const A = fwd(from[0], to[0]), G = fwd(from[1], to[1]); stop = glide(0, 1, quick ? 0 : 2.2, (v) => { a = from[0] + (A - from[0]) * v; g = from[1] + (G - from[1]) * v; put(); });
    told.replaceChildren(el('p', { class: 'where num' }, say(k.next), el('span', {}, say(k.last))), el('h3', {}, say(k.name)), el('p', {}, two(`सूर्य ${say(SIGNS[k.sun]!)} में और बृहस्पति ${say(SIGNS[k.guru]!)} में। स्नान: ${say(k.river)}।`, `The Sun in ${say(SIGNS[k.sun]!)} and Jupiter in ${say(SIGNS[k.guru]!)}. The bath is in the ${say(k.river)}.`)));
  };
  const row = choose(two('कुंभ का नगर', 'City of the Kumbh'), KUMBH.map((k) => say(k.name)), (i) => open(i)); host.append(el('div', { class: 'pair' }, pic, el('div', {}, row.row, told))); open(0, true);
};
