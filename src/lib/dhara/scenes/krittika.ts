// The sky as evidence: the Shatapatha Brahmana says the Krittikas do not leave the east.
// Slide through the centuries and see when that was so.
import { awake, el, glide, later, plate, push, slide, still, two } from '../kit';
import { sound } from '../sound';
const rad = Math.PI / 180, LAT = 30, FIRST = -4500, STEP = 25, LAST = Math.ceil((2026 - FIRST) / STEP);
/** Declination of Alcyone, the brightest Krittika, in degrees: its place in 2000 carried back by precession (IAU 2006) and its own motion. */
export const height = (year: number) => {
  const T = (year - 2000) / 100, d = (24.105136 - (43.67 / 3.6e6) * (year - 2000)) * rad, a = (56.871152 + ((19.34 / 3.6e6) * (year - 2000)) / Math.cos(24.1 * rad)) * rad;
  const z = ((2.650545 + 2306.083227 * T + 0.2988499 * T ** 2 + 0.01801828 * T ** 3 - 5.971e-6 * T ** 4 - 3.173e-7 * T ** 5) / 3600) * rad, th = ((2004.191903 * T - 0.4294934 * T ** 2 - 0.04182264 * T ** 3 - 7.089e-6 * T ** 4 - 1.274e-7 * T ** 5) / 3600) * rad;
  return Math.asin(Math.sin(th) * Math.cos(d) * Math.cos(a + z) + Math.cos(th) * Math.sin(d)) / rad;
};
/** Degrees north of due east where it comes up, seen from Kurukshetra. */
export const rising = (year: number) => Math.asin(Math.sin(height(year) * rad) / Math.cos(LAT * rad)) / rad;
const SEVEN = [[0, 0, 3.4], [-9, 5, 2.4], [8, 5, 2.2], [13, -2, 2], [10, -10, 2.1], [2, -13, 1.8], [-14, 10, 1.7]] as const;

export default (host: HTMLElement) => {
  const sky = el('div', { class: 'dawnsky' }), told = el('div', { class: 'card mid', 'aria-live': 'polite' });
  let at = LAST, year = 2026, stop = () => {}, met = false;
  const p = plate(sky, two('पूर्व दिशा में कृत्तिका का उदय', 'The Krittikas rising in the east'), (w) => Math.min(380, w * 0.82), () => paint(0));
  const paint = (t: number) => {
    const { g, w, h } = p; if (!w) return; const ground = h * 0.76, k = w / 72, mid = w / 2, off = rising(year), near = Math.max(0, 1 - Math.abs(off) / 1.6);
    const air = g.createLinearGradient(0, 0, 0, ground); air.addColorStop(0, '#070a26'); air.addColorStop(0.62, '#1d1c55'); air.addColorStop(1, '#6b3a6e'); g.fillStyle = air; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { const x = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1) * w, y = Math.abs((Math.sin(i * 78.233 + 2) * 12543.123) % 1) * ground * 0.88; g.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(t * 0.7 + i)); g.fillStyle = '#e6e2ff'; g.fillRect(x, y, 1.3, 1.3); }
    g.globalAlpha = 1;
    // the line of true east
    g.strokeStyle = `rgba(255, 200, 97, ${0.35 + near * 0.65})`; g.lineWidth = 1.5 + near * 2; g.setLineDash([3, 6]); g.beginPath(); g.moveTo(mid, 12); g.lineTo(mid, ground); g.stroke(); g.setLineDash([]);
    // the path of the star, slanting to the south as it climbs
    const spot = (up: number) => { const c = (Math.sin(height(year) * rad) - Math.sin(LAT * rad) * Math.sin(up * rad)) / (Math.cos(LAT * rad) * Math.cos(up * rad)); return [mid + (Math.acos(c) / rad - 90) * k, ground - up * k * 1.15] as const; };
    g.strokeStyle = 'rgba(190, 205, 255, .5)'; g.lineWidth = 1.2; g.beginPath(); for (let u = 0; u <= 40; u += 2) { const [x, y] = spot(u); if (u) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
    const [x0, y0] = spot(11), s = Math.max(1, w / 420);
    const halo = g.createRadialGradient(x0, y0, 0, x0, y0, 46 * s); halo.addColorStop(0, `rgba(200, 220, 255, ${0.3 + near * 0.3})`); halo.addColorStop(1, 'rgba(200, 220, 255, 0)'); g.fillStyle = halo; g.fillRect(x0 - 50 * s, y0 - 50 * s, 100 * s, 100 * s);
    SEVEN.forEach(([x, y, r], i) => { g.globalAlpha = still ? 1 : 0.8 + 0.2 * Math.sin(t * 2.2 + i * 1.7); g.fillStyle = '#eef3ff'; g.beginPath(); g.arc(x0 + x * s, y0 + y * s, r * s, 0, 7); g.fill(); }); g.globalAlpha = 1;
    // the ground, the fire that faces east, and where the star came up
    g.fillStyle = '#150b26'; g.fillRect(0, ground, w, h - ground); g.strokeStyle = '#8a4f7c'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, ground); g.lineTo(w, ground); g.stroke();
    const [xr] = spot(0); g.fillStyle = near > 0.4 ? '#ffc861' : '#bcd0ff'; g.beginPath(); g.arc(xr, ground, 4.5, 0, 7); g.fill();
    if (Math.abs(xr - mid) > 14) { g.strokeStyle = '#ff9a45'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(mid, ground + 9); g.lineTo(xr, ground + 9); g.stroke(); }
    const base = h - 10, flick = still ? 0 : Math.sin(t * 9) * 1.6; g.fillStyle = '#7d2a10'; g.fillRect(mid - 15, base - 9, 30, 9); g.fillStyle = '#b2481c'; g.fillRect(mid - 19, base - 13, 38, 5);
    g.fillStyle = '#ff9a45'; g.beginPath(); g.moveTo(mid - 9, base - 13); g.quadraticCurveTo(mid - 11, base - 25, mid + flick, base - 36); g.quadraticCurveTo(mid + 12, base - 24, mid + 9, base - 13); g.fill(); g.fillStyle = '#ffe39a'; g.beginPath(); g.moveTo(mid - 4, base - 13); g.quadraticCurveTo(mid - 5, base - 20, mid + flick * 0.6, base - 26); g.quadraticCurveTo(mid + 6, base - 20, mid + 4, base - 13); g.fill();
    g.font = `600 ${w < 500 ? 13 : 15}px ${getComputedStyle(host).fontFamily}`; g.fillStyle = '#e9dcff'; g.textBaseline = 'middle'; const line = h - 18;
    g.textAlign = 'left'; g.fillText(two('उत्तर', 'North'), 12, line); g.textAlign = 'right'; g.fillText(two('दक्षिण', 'South'), w - 12, line); g.fillStyle = '#ffc861'; g.textAlign = 'left'; g.fillText(two('पूर्व', 'East'), mid + 7, 18);
  };
  const say = () => {
    const off = rising(year), n = Math.round(Math.abs(off)), due = Math.abs(off) < 0.75, when = year < 0 ? two(`लगभग ${Math.round(-year / 10) * 10} ईसा पूर्व`, `about ${Math.round(-year / 10) * 10} BCE`) : year > 2000 ? two('आज', 'today') : two(`${Math.round(year)} ईस्वी`, `${Math.round(year)} CE`);
    told.replaceChildren(el('p', { class: 'where' }, when), el('h3', {}, due ? two('ठीक पूर्व', 'Due east') : off > 0 ? two(`पूर्व से ${n}° उत्तर`, `${n}° north of east`) : two(`पूर्व से ${n}° दक्षिण`, `${n}° south of east`)),
      el('p', {}, due ? two('यही आकाश शतपथ ब्राह्मण ने देखा: कृत्तिकाएँ पूर्व दिशा से नहीं हटतीं।', 'This is the sky the Shatapatha Brahmana saw: the Krittikas do not leave the east.') : two('कृत्तिकाएँ यहाँ से उगती हैं। समय खिसकाइए और उन्हें पूर्व में लाइए।', 'The Krittikas rise here. Slide time until they come up in the east.')));
    if (due && !met) { sound.bell(0.4); sound.note(12, 0.3, 0.1); } met = due;
  };
  const go = (i: number) => { stop(); at = i; year = i >= LAST ? 2026 : FIRST + i * STEP; if (still) paint(0); say(); };
  const bar = slide(two('शताब्दियाँ', 'The centuries'), LAST, LAST, go);
  const fly = (to: number) => { stop(); stop = glide(at, to, 2.4, (v) => { at = v; bar.value = String(Math.round(v)); year = v >= LAST - 0.01 ? 2026 : FIRST + v * STEP; if (still) paint(0); say(); }); };
  host.append(el('p', { class: 'line mid', lang: 'sa' }, 'एता ह वै प्राच्यै दिशो न च्यवन्ते'), sky, el('div', { class: 'steps mid' }, bar), told, el('div', { class: 'row mid' }, push(two('शतपथ का आकाश', 'The Shatapatha’s sky'), () => fly((-2926 - FIRST) / STEP), 'lead'), push(two('आज का आकाश', 'Today’s sky'), () => fly(LAST))));
  if (still) later(0.1, () => paint(0)); else awake(sky, paint); say();
};
