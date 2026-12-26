import { PARTS, ROOMS, STYLES } from '../../../data/dhara/lists';
import { art, card, choose, el, plate, say, slide, two } from '../kit';
import { sound } from '../sound';
type Shape = Record<string, string>;
const BASE = 392;
const steps = (cx: number, rows: [half: number, high: number][], y0: number) => { let y = y0, l = '', r = ''; for (const [w, h] of rows) { l += `L${cx - w} ${y}L${cx - w} ${y - h}`; r = `L${cx + w} ${y - h}L${cx + w} ${y}` + r; y -= h; } return { d: `M${l.slice(1)}${r}Z`, y }; };
const pot = (cx: number, y: number, s = 1) => `M${cx - 6 * s} ${y}h${12 * s}l${-2 * s} ${-4 * s}c${7 * s} ${-3 * s} ${7 * s} ${-11 * s} 0 ${-13 * s}l${-1.5 * s} ${-3 * s}l${-2.5 * s} ${-9 * s}l${-2.5 * s} ${9 * s}l${-1.5 * s} ${3 * s}c${-7 * s} ${2 * s} ${-7 * s} ${10 * s} 0 ${13 * s}Z`;
const X = 138;
/** Outlines of the three styles seen from the side, made by rule; `lines` are the courses of stone. */
const build = (style: string): { shape: Shape; lines: string; hall: string } => {
  const foot = steps(X + 46, [[142, 9], [136, 8], [131, 11]], BASE).d, wall = 364;
  let lines = '';
  if (style === 'nagara') {
    const half = (t: number) => 58 * (1 - 0.66 * t ** 2.3), y0 = 268, y1 = 98; let l = '', r = '';
    for (let i = 0; i <= 40; i++) { const t = i / 40, y = y0 + (y1 + 16 - y0) * t, w = half(t); l += `L${(X - w).toFixed(1)} ${y.toFixed(1)}`; r = `L${(X + w).toFixed(1)} ${y.toFixed(1)}${r}`; if (i % 2 === 0 && i) lines += `M${(X - w).toFixed(1)} ${y.toFixed(1)}H${(X + w).toFixed(1)}`; }
    for (const k of [-0.62, -0.3, 0.3, 0.62]) { lines += 'M'; for (let i = 0; i <= 20; i++) { const t = i / 20; lines += `${i ? 'L' : ''}${(X + half(t) * k).toFixed(1)} ${(y0 + (y1 + 16 - y0) * t).toFixed(1)}`; } }
    const w = half(1);
    return { lines, hall: `M206 ${wall}V300H322V${wall}ZM202 300L214 284H314L326 300ZM222 284L232 264H296L306 284ZM240 264L250 244H278L288 264Z`, shape: { pada: foot, jangha: `M${X - 62} ${wall}V268H${X + 62}V${wall}Z`, garbha: `M${X - 22} ${wall}V304Q${X} 286 ${X + 22} 304V${wall}Z`, shikhara: `M${l.slice(1)}${r}Z`, skandha: `M${X - w - 3} 114H${X + w + 3}L${X + w - 1} 104H${X - w + 1}Z`, griva: `M${X - 10} 104H${X + 10}V97H${X - 10}ZM${X - 25} 90C${X - 25} 80 ${X + 25} 80 ${X + 25} 90C${X + 25} 99 ${X - 25} 99 ${X - 25} 90Z`, nasa: `M${X + 52} 268V226Q${X + 72} 196 ${X + 84} 226L${X + 92} 268Z`, kalasha: pot(X, 82, 1) } };
  }
  if (style === 'dravida') {
    const rows: [number, number][] = Array.from({ length: 9 }, (_, i) => [60 - i * 4.9, 17.6]); const tower = steps(X, rows, 268); let y = 268;
    rows.forEach(([w, h]) => { lines += `M${X - w - 2} ${y - h + 5}H${X + w + 2}`; for (let k = -2; k <= 2; k++) { const x = X + (k * w) / 2.5; lines += `M${(x - w / 9).toFixed(1)} ${y - 1}V${(y - h + 9).toFixed(1)}Q${x.toFixed(1)} ${(y - h + 4).toFixed(1)} ${(x + w / 9).toFixed(1)} ${(y - h + 9).toFixed(1)}V${y - 1}`; } y -= h; });
    return { lines, hall: `M206 ${wall}V304H326V${wall}ZM202 304H330V295H202Z${[214, 238, 262, 286, 310].map((x) => `M${x} ${wall}V312h8V${wall}Z`).join('')}`, shape: { pada: foot, jangha: `M${X - 64} ${wall}V268H${X + 64}V${wall}Z`, garbha: `M${X - 20} ${wall}V304H${X + 20}V${wall}Z`, skandha: tower.d, griva: `M${X - 15} ${tower.y}H${X + 15}V${tower.y - 13}H${X - 15}Z`, shikhara: `M${X - 25} ${tower.y - 13}C${X - 30} ${tower.y - 34} ${X - 14} ${tower.y - 46} ${X} ${tower.y - 48}C${X + 14} ${tower.y - 46} ${X + 30} ${tower.y - 34} ${X + 25} ${tower.y - 13}Z`, nasa: `M${X + 60} 268V238Q${X + 74} 218 ${X + 84} 238V268Z`, kalasha: pot(X, tower.y - 47, 0.95) } };
  }
  const rows: [number, number][] = [[62, 8], [56, 17], [58, 5], [47, 17], [49, 5], [37, 15], [39, 5]]; const tower = steps(X, rows, 284); let y = 284;
  rows.forEach(([w, h]) => { for (let k = -4; k <= 4; k++) lines += `M${(X + (k * w) / 4.4).toFixed(1)} ${y}V${y - h}`; y -= h; });
  const t = tower.y, points = Array.from({ length: 9 }, (_, i) => `L${X - 70 + i * 17.5} ${i % 2 ? 364 : 356}`).join('');
  return { lines, hall: `M208 ${wall}V312H328V${wall}ZM202 312L210 300H326L334 312Z${[218, 244, 270, 296].map((x) => `M${x} ${wall}V318h11V${wall}Z`).join('')}`, shape: { pada: `${foot}M${X - 70} 364${points}V364Z`, jangha: `M${X - 66} 356V292H${X + 66}V356ZM${X - 72} 292L${X - 60} 284H${X + 60}L${X + 72} 292Z`, garbha: `M${X - 20} 356V310Q${X} 296 ${X + 20} 310V356Z`, shikhara: tower.d, skandha: `M${X - 33} ${t}H${X + 33}L${X + 25} ${t - 9}H${X - 25}Z`, griva: `M${X - 27} ${t - 9}C${X - 34} ${t - 24} ${X - 12} ${t - 30} ${X} ${t - 30}C${X + 12} ${t - 30} ${X + 34} ${t - 24} ${X + 27} ${t - 9}Z`, nasa: `M${X + 56} 284V246Q${X + 72} 222 ${X + 84} 246L${X + 88} 284Z`, kalasha: pot(X, t - 29, 1.1) } };
};
export default (host: HTMLElement) => {
  const outside = el('div', { class: 'side' }), inside = el('div', { class: 'side', hidden: true });
  const ways = choose(two('कहाँ से देखें', 'From where'), [two('बाहर से', 'From outside'), two('भीतर चलिए', 'Walk in')], (i) => { outside.hidden = i > 0; inside.hidden = i < 1; if (i) enter(0); sound.bell(0.4); });
  host.append(ways.row, outside, inside);

  const pic = art('svg', { viewBox: '0 40 360 356', class: 'temple', role: 'group', 'aria-label': two('मंदिर, पार्श्व से', 'A temple from the side') }), told = card(); let style = 0, part = 1, looks: Record<string, SVGPathElement> = {};
  const kinds = choose(two('शैली', 'Style'), STYLES.map((s) => say(s.name)), (i) => { style = i; draw(); sound.note([0, 7, 4][i]!); });
  const draw = () => {
    const { shape, lines, hall } = build(STYLES[style]!.id); looks = {}; pic.replaceChildren(art('path', { class: 'floor', d: `M0 ${BASE}H360` }), art('path', { class: 'hall', d: hall, 'fill-rule': 'evenodd' }));
    for (const id of ['pada', 'jangha', 'nasa', 'skandha', 'shikhara', 'griva', 'kalasha', 'garbha']) {
      const i = PARTS.findIndex((x) => x.id === id), q = art('path', { d: shape[id]!, class: `part ${id}`, role: 'button', tabindex: 0, 'aria-label': say(PARTS[i]!.name), click: () => touch(i), keydown: (e: KeyboardEvent) => { if (e.key === 'Enter') touch(i); } }); looks[id] = q; pic.append(q);
      if (id === (STYLES[style]!.id === 'dravida' ? 'skandha' : 'shikhara')) pic.append(art('path', { class: 'courses', d: lines }));
    }
    pic.append(art('circle', { class: 'glow', cx: X, cy: 344, r: 15 }), art('path', { class: 'fire', d: `M${X} 334C${X + 4} 341 ${X + 5} 344 ${X + 5} 347A5 5 0 0 1 ${X - 5} 347C${X - 5} 344 ${X - 4} 341 ${X} 334Z` }));
    show();
  };
  const show = () => { const p = PARTS[part]!; Object.entries(looks).forEach(([id, q]) => q.classList.toggle('on', id === p.id)); told.replaceChildren(el('h3', {}, say(p.name)), el('p', { class: 'big' }, say(p.body)), el('p', { class: 'soft' }, `${say(STYLES[style]!.name)}. ${say(STYLES[style]!.where)}`)); row.set(part, true); };
  const touch = (i: number) => { part = i; show(); sound.note([12, 9, 7, 5, 4, 2, 0, -5][i]!); if (i === 0) sound.bell(0.25); };
  const row = choose(two('अंग', 'Part'), PARTS.map((p) => say(p.name)), touch, 1, 'chips');
  outside.append(kinds.row, el('div', { class: 'pair' }, pic, el('div', {}, told, row.row))); draw();

  // ---- the walk from sunlight to the one lamp
  const way = el('div', { class: 'walk' }), said = el('div', { class: 'card mid', 'aria-live': 'polite' }); let deep = 0, room = -1;
  const p = plate(way, two('द्वार के भीतर द्वार, और अंत में एक दीप', 'Door within door, and at the end one lamp'), (w) => Math.min(520, w * 1.12), () => paint());
  const paint = () => {
    const { g, w, h } = p; if (!w) return; const cx = w / 2, cy = h * 0.54, far = 9, eye = deep * 7.4;
    g.fillStyle = '#0b0407'; g.fillRect(0, 0, w, h);
    const at = (k: number) => 1.25 / Math.max(0.09, k - eye + 1.1), door = (k: number) => { const s = at(k); return { l: cx - w * 0.42 * s, r: cx + w * 0.42 * s, t: cy - h * 0.5 * s, b: cy + h * 0.42 * s }; };
    for (let k = far; k >= 0; k--) {
      if (k - eye < -1) continue; const a = door(k), z = door(k + 1), sun = Math.exp(-k * 0.42), lamp = Math.exp(-(far - k) * 0.55) * 0.75, lit = Math.min(1, sun + lamp), tone = (r: number, y: number, b: number, m: number) => `rgb(${Math.round(r * lit * m + 12)}, ${Math.round(y * lit * m * (0.72 + sun * 0.28) + 5)}, ${Math.round(b * lit * m * (0.4 + sun * 0.6) + 8)})`;
      const face = (q: [number, number][], c: string) => { g.fillStyle = c; g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
      face([[a.l, a.b], [a.r, a.b], [z.r, z.b], [z.l, z.b]], tone(214, 170, 120, 0.72)); face([[a.l, a.t], [a.r, a.t], [z.r, z.t], [z.l, z.t]], tone(214, 170, 120, 0.42)); face([[a.l, a.t], [a.l, a.b], [z.l, z.b], [z.l, z.t]], tone(214, 170, 120, 0.62)); face([[a.r, a.t], [a.r, a.b], [z.r, z.b], [z.r, z.t]], tone(214, 170, 120, 0.56));
      // The stone frame of the next door, with its bands of carving.
      const s = at(k + 1), th = w * 0.115 * s; if (k < far) { for (let b2 = 0; b2 < 3; b2++) { const i = (b2 * th) / 3; g.strokeStyle = tone(236, 194, 142, [1, 0.78, 0.92][b2]!); g.lineWidth = th / 3 - 0.6; g.strokeRect(z.l + i + th / 6, z.t + i + th / 6, z.r - z.l - 2 * i - th / 3, z.b - z.t - 2 * i - th / 3 + th); } if (th > 9) { g.fillStyle = tone(120, 80, 52, 0.9); const n = 9; for (let i = 0; i < n; i++) { const y = z.t + ((i + 0.6) / n) * (z.b - z.t); for (const x of [z.l + th / 2, z.r - th / 2]) { g.beginPath(); g.arc(x, y, th * 0.11, 0, 7); g.fill(); } } g.fillStyle = tone(255, 214, 160, 1); g.beginPath(); g.arc(cx, z.t + th * 0.5, th * 0.3, 0, 7); g.fill(); } }
    }
    const s = at(far + 0.4), y = cy + h * 0.25 * s, r = h * 0.075 * s, glow = g.createRadialGradient(cx, y, 0, cx, y, r * 9); glow.addColorStop(0, 'rgba(255, 190, 90, .85)'); glow.addColorStop(0.25, 'rgba(255, 140, 50, .32)'); glow.addColorStop(1, 'rgba(255, 120, 40, 0)'); g.fillStyle = glow; g.fillRect(cx - r * 9, y - r * 9, r * 18, r * 18);
    g.fillStyle = '#6b3a1c'; g.beginPath(); g.ellipse(cx, y + r * 1.25, r * 1.1, r * 0.4, 0, 0, 7); g.fill(); g.fillStyle = '#ffdf9a'; g.beginPath(); g.moveTo(cx, y - r * 1.1); g.bezierCurveTo(cx + r * 0.7, y - r * 0.1, cx + r * 0.55, y + r * 1.1, cx, y + r * 1.1); g.bezierCurveTo(cx - r * 0.55, y + r * 1.1, cx - r * 0.7, y - r * 0.1, cx, y - r * 1.1); g.fill();
  };
  const SAID = [two('बाहर धूप है। द्वार की चौखट पर गंगा और यमुना उकेरी जाती हैं।', 'Outside there is sun. Ganga and Yamuna are carved on the door frame.'), two('सभा का स्थान: संगीत, नृत्य और कथा।', 'The place of gathering: music, dance and story.'), two('प्रकाश घटता है, स्वर धीमा होता है।', 'The light goes down, and so do voices.'), two('न चित्र, न खिड़की। केवल एक दीप और आप।', 'No picture, no window. One lamp, and you.')];
  const enter = (v: number) => { deep = v; bar.value = String(v); paint(); const k = v > 0.93 ? 3 : v > 0.62 ? 2 : v > 0.2 ? 1 : 0; if (k !== room) { room = k; said.replaceChildren(el('h3', {}, say(ROOMS[k]!)), el('p', {}, SAID[k]!)); if (k === 3) sound.bell(0.5, 0, 277); else sound.note([0, 7, 5][k]!); } };
  const bar = slide(two('भीतर चलिए', 'Walk in'), 1, 0, enter, 0, 0.005);
  inside.append(way, el('div', { class: 'steps' }, bar), said);
  let y0 = -1; way.addEventListener('pointerdown', (e) => { y0 = e.clientX; }); way.addEventListener('pointermove', (e) => { if (y0 < 0 || !e.buttons) return; enter(Math.max(0, Math.min(1, deep + (e.clientX - y0) / 420))); y0 = e.clientX; }); way.addEventListener('pointerup', () => { y0 = -1; });
};
