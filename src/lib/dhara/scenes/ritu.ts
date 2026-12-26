import { DAY, FEASTS, VEDIC } from '../../../data/dhara/lists';
import { art, awake, card, el, glide, plate, say, still, two } from '../kit';
import { panchang } from '../panchang';
import { sound, type Air } from '../sound';
interface Bit { x: number; y: number; v: number; s: number; a: number }
const SKY = [['#ffe38f', '#f6b84b', '#7b8f2a'], ['#ffd98a', '#f08a3c', '#a8552a'], ['#5b7896', '#9db4c0', '#2f6b46'], ['#1b2a5c', '#6e86c4', '#cfd6c0'], ['#a9b9cf', '#e6dfe4', '#6f7f6c'], ['#7f8fae', '#dfe6f0', '#a5a39c']];
const AIRS: Air[] = ['birds', 'wind', 'rain', 'evening', 'wind', 'still'];
export default (host: HTMLElement) => {
  const now = new Date(), today = panchang(now.getFullYear(), now.getMonth() + 1, now.getDate());
  const stage = el('div', { class: 'season' }), told = card(); let month = today.monthNorth, season = Math.floor(month / 2), was = season, mix = 1, stop = () => {};
  host.append(stage, told);
  let bits: Bit[] = [];
  const p = plate(stage, two('ऋतु का दृश्य', 'The season'), (w) => Math.min(520, w * 1.18), () => { bits = Array.from({ length: Math.round(p.w / 5) }, () => ({ x: Math.random() * p.w, y: Math.random() * p.h, v: 0.5 + Math.random(), s: 0.5 + Math.random(), a: Math.random() * 7 })); paint(0, 0); });
  const scene = (k: number, t: number, step: number, strong: number) => {
    const { g, w, h } = p, [a, b, c] = SKY[k]!; g.globalAlpha = strong;
    const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, a!); f.addColorStop(1, b!); g.fillStyle = f; g.fillRect(0, 0, w, h);
    const land = (y: number, up: number, col: string) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 12) g.lineTo(x, h * y - Math.sin(x / w * 5 + up * 9) * h * up - Math.sin(x / w * 11 + up * 40) * h * up * 0.4); g.lineTo(w + 1, h * y - Math.sin(5 + up * 9) * h * up); g.lineTo(w + 1, h); g.fill(); };
    if (k === 1) { const s = 1 + Math.sin(t * 1.4) * 0.03; g.fillStyle = 'rgba(255, 246, 214, .35)'; g.beginPath(); g.arc(w * 0.78, h * 0.16, w * 0.17 * s, 0, 7); g.fill(); g.fillStyle = '#fff6d6'; g.beginPath(); g.arc(w * 0.78, h * 0.16, w * 0.09, 0, 7); g.fill(); }
    if (k === 3) { g.fillStyle = 'rgba(255, 250, 225, .25)'; g.beginPath(); g.arc(w * 0.78, h * 0.17, w * 0.13, 0, 7); g.fill(); g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(w * 0.78, h * 0.17, w * 0.085, 0, 7); g.fill(); for (const q of bits) { g.fillStyle = `rgba(255, 255, 255, ${0.35 + 0.3 * Math.sin(t * 2 + q.a)})`; if (q.y < h * 0.55) g.fillRect(q.x, q.y, 1.6, 1.6); } }
    if (k === 2) { for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(48, 66, 88, .5)'; g.beginPath(); g.ellipse(((i * 0.27 * w + t * 7) % (w * 1.4)) - w * 0.2, h * (0.07 + (i % 2) * 0.06), w * 0.27, h * 0.075, 0, 0, 7); g.fill(); } }
    land(0.86, 0.02, c!); land(0.93, 0.015, `${c}cc`);
    if (k === 0) for (const q of bits.slice(0, 60)) { q.y += step * 24 * q.v; q.x += Math.sin(t + q.a) * step * 14; if (q.y > h) { q.y = -8; q.x = Math.random() * w; } g.save(); g.translate(q.x, q.y); g.rotate(t * q.v + q.a); g.fillStyle = q.a > 3.5 ? '#e4511e' : '#f2f0c4'; g.beginPath(); g.ellipse(0, 0, 4.4 * q.s, 2 * q.s, 0, 0, 7); g.fill(); g.restore(); }
    if (k === 1) for (const q of bits.slice(0, 26)) { q.x += step * 32 * q.v; if (q.x > w) { q.x = -20; q.y = h * (0.5 + Math.random() * 0.45); } g.strokeStyle = 'rgba(255, 240, 205, .4)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(q.x, q.y); g.quadraticCurveTo(q.x + 14, q.y - 4 * Math.sin(t + q.a), q.x + 30 * q.s, q.y); g.stroke(); }
    if (k === 2) { g.strokeStyle = 'rgba(232, 243, 250, .6)'; g.lineWidth = 1.2; g.beginPath(); for (const q of bits) { q.y += step * 520 * q.v; q.x -= step * 60; if (q.y > h) { q.y = -20; q.x = Math.random() * (w + 60); } g.moveTo(q.x, q.y); g.lineTo(q.x - 2, q.y + 13 * q.s); } g.stroke(); }
    if (k === 3) { g.strokeStyle = '#f3f1e2'; for (let i = 0; i < 34; i++) { const x = (i / 33) * w, top = h * (0.72 + ((i * 7) % 5) * 0.016), l = Math.sin(t * 0.9 + i * 0.5) * 6; g.lineWidth = 1; g.beginPath(); g.moveTo(x, h * 0.95); g.quadraticCurveTo(x, top + 14, x + l, top); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(x + l * 0.6, top + 12); g.lineTo(x + l, top - 8); g.stroke(); } }
    if (k === 4) for (let i = 0; i < 5; i++) { const y = h * (0.56 + i * 0.09); g.fillStyle = 'rgba(255, 255, 255, .24)'; g.beginPath(); g.ellipse(w * (0.5 + 0.35 * Math.sin(t * 0.11 + i * 1.9)), y, w * 0.75, h * 0.045, 0, 0, 7); g.fill(); }
    if (k === 5) { g.strokeStyle = '#5a5a68'; const twig = (x: number, y: number, a2: number, l: number, d: number) => { const x2 = x + Math.cos(a2) * l, y2 = y + Math.sin(a2) * l; g.lineWidth = d * 0.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); if (d > 1) { twig(x2, y2, a2 - 0.45, l * 0.72, d - 1); twig(x2, y2, a2 + 0.38, l * 0.7, d - 1); } }; twig(w * 0.88, h * 0.9, -1.65, h * 0.13, 6); for (const q of bits.slice(0, 46)) { q.y += step * 12 * q.v; q.x += Math.sin(t * 0.5 + q.a) * step * 8; if (q.y > h) { q.y = -4; q.x = Math.random() * w; } g.fillStyle = 'rgba(255, 255, 255, .75)'; g.beginPath(); g.arc(q.x, q.y, 1.5 * q.s, 0, 7); g.fill(); } }
    g.globalAlpha = 1;
  };
  const paint = (t: number, step: number) => { if (!p.w) return; if (mix < 1) scene(was, t, step, 1); scene(season, t, step, mix); };
  if (!still) awake(stage, paint);

  // ---- the wheel of twelve months; it turns under the finger
  const wheel = art('svg', { viewBox: '-170 -170 340 340', class: 'months', role: 'group', 'aria-label': two('बारह मासों का चक्र', 'The wheel of twelve months') }), rim = art('g'); let angle = -month * 30;
  const wedge = (r1: number, r2: number, a: number, b: number) => { const q = (r: number, d: number) => `${(r * Math.sin((d * Math.PI) / 180)).toFixed(1)} ${(-r * Math.cos((d * Math.PI) / 180)).toFixed(1)}`; return `M${q(r2, a)}A${r2} ${r2} 0 0 1 ${q(r2, b)}L${q(r1, b)}A${r1} ${r1} 0 0 0 ${q(r1, a)}Z`; };
  const slices = DAY.month.map((m, i) => {
    const s = art('g', { class: `slice s${Math.floor(i / 2)}`, role: 'button', tabindex: 0, 'aria-label': say(m), transform: `rotate(${i * 30})`, keydown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } } }, art('path', { d: wedge(84, 160, -14.4, 14.4) }), art('text', { y: -126, 'text-anchor': 'middle', class: say(m).length > 9 ? 'long' : '', ...(say(m).length > 9 ? { textLength: 61, lengthAdjust: 'spacingAndGlyphs' } : {}) }, say(m)), art('text', { y: -106, 'text-anchor': 'middle', class: 'old' }, say(VEDIC[i]!)));
    rim.append(s); return s;
  });
  DAY.season.forEach((q, i) => { rim.append(art('path', { class: `inner s${i}`, d: wedge(48, 81, i * 60 - 14.4, i * 60 + 44.4) }), art('g', { transform: `rotate(${i * 60 + 15})` }, art('text', { y: -60, 'text-anchor': 'middle', class: 'ritu' }, say(q).split(',')[0]!))); });
  wheel.append(rim, art('path', { class: 'pin', d: 'M-9 -169L9 -169L0 -152Z' }), art('circle', { r: 44, class: 'hub' }), ...Array.from({ length: 12 }, (_, i) => art('path', { class: 'spoke', transform: `rotate(${i * 30})`, d: 'M0 -8V-40' }))); stage.append(wheel);
  const turn = (a: number) => { angle = a; rim.setAttribute('transform', `rotate(${a})`); };
  const go = (i: number, quick = false) => {
    month = i; const s = Math.floor(i / 2), to = -i * 30 + Math.round((angle + i * 30) / 360) * 360; stop(); stop = glide(angle, to, quick ? 0 : 0.7, turn);
    if (s !== season) { was = season; season = s; mix = 0; glide(0, 1, 1.2, (v) => { mix = v; if (still) paint(0, 0); }); sound.place(AIRS[s]!); host.dataset.air = AIRS[s]!; }
    slices.forEach((x, k) => x.classList.toggle('on', k === i));
    told.replaceChildren(el('p', { class: 'where' }, say(DAY.season[s]!), el('span', {}, two(`वेद में ${say(VEDIC[i]!)}`, `${say(VEDIC[i]!)} in the Veda`))), el('h3', {}, say(DAY.month[i]!), i === today.monthNorth ? el('small', {}, two(' यही मास चल रहा है', ' this is the present month')) : ''),
      ...FEASTS[i]!.map((f) => el('div', { class: 'feast' }, el('p', {}, el('b', {}, say(f.name)), el('span', {}, say(f.day))), f.also.length ? el('ul', {}, ...f.also.map((v) => el('li', {}, el('b', {}, say(v.name)), ` ${say(v.where)}`))) : '')));
    if (!quick) { sound.note(i); if (FEASTS[i]!.some((f) => f.also.length)) sound.bell(0.14, 0.15); }
  };
  let grab: { a: number; from: number; moved: boolean } | undefined;
  const where = (e: PointerEvent) => { const r = wheel.getBoundingClientRect(); return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI; };
  wheel.addEventListener('pointerdown', (e) => { const r = wheel.getBoundingClientRect(); if (Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) > r.width / 2) return; stop(); grab = { a: where(e), from: angle, moved: false }; wheel.setPointerCapture(e.pointerId); });
  wheel.addEventListener('pointermove', (e) => { if (!grab) return; let d = where(e) - grab.a; d = ((d + 540) % 360) - 180; if (Math.abs(d) > 3) grab.moved = true; if (!grab.moved) return; const before = Math.round(-angle / 30); turn(angle + d); grab.a += d; if (Math.round(-angle / 30) !== before) sound.ting(0.08); });
  wheel.addEventListener('pointerup', (e) => { if (!grab) return; const g = grab; grab = undefined; const i = g.moved ? Math.round(-angle / 30) : Math.round((where(e) + 90 - angle) / 30); go(((i % 12) + 12) % 12); });
  wheel.addEventListener('pointercancel', () => { grab = undefined; go(month); });
  turn(angle); go(month, true);
};
