import { LEAVES } from '../../../data/dhara/chapters';
import { count, el, glide, plate, push, still, two } from '../kit';
import { sound } from '../sound';
const PAGES = [
  { lines: ['भग्नपृष्ठकटिग्रीवः स्तब्धदृष्टिरधोमुखः ।', 'कष्टेन लिखितं ग्रन्थं यत्नेन परिपालयेत् ॥'], means: two('पीठ, कटि और ग्रीवा टूट गई, दृष्टि जम गई, मुख झुका रहा। इतने कष्ट से लिखा यह ग्रंथ, इसे यत्न से सँभालना।', 'With back, hips and neck broken, eyes fixed, face bent low, I wrote this book in pain. Guard it with care.'), who: two('एक अनाम लिपिकार, पोथी के अंत में', 'An unnamed scribe, at the end of a manuscript') },
  { lines: ['सं गच्छध्वं सं वदध्वं सं वो मनांसि जानताम् ।', 'देवा भागं यथा पूर्वे सञ्जानाना उपासते ॥'], means: two('साथ चलो, साथ बोलो, तुम्हारे मन एक-दूसरे को जानें।', 'Walk together, speak together, let your minds know one another.'), who: two('ऋग्वेद 10.191.2', 'Rigveda 10.191.2') },
];
export default (host: HTMLElement) => {
  let page = 0, clean = false, swept = 0; const desk = el('div', { class: 'desk' }), told = el('div', { class: 'card mid', 'aria-live': 'polite' }), dust = document.createElement('canvas'), d = dust.getContext('2d')!; let last: [number, number] | undefined, cells = new Set<number>();
  const p = plate(desk, two('धूल से ढका ताड़पत्र', 'A palm leaf under dust'), (w) => Math.max(170, Math.min(250, w * 0.42)), () => { cover(); });
  const leaf = (g: CanvasRenderingContext2D, w: number, h: number) => { const m = 8; g.beginPath(); g.moveTo(m, h * 0.17); g.quadraticCurveTo(w / 2, h * 0.1, w - m, h * 0.17); g.quadraticCurveTo(w - m + 5, h / 2, w - m, h * 0.83); g.quadraticCurveTo(w / 2, h * 0.9, m, h * 0.83); g.quadraticCurveTo(m - 5, h / 2, m, h * 0.17); g.closePath(); };
  const draw = (fade = 1) => {
    const { g, w, h } = p; if (!w) return; g.clearRect(0, 0, w, h); g.save(); g.translate(0, 7); g.fillStyle = 'rgba(0, 0, 0, .4)'; leaf(g, w, h); g.fill(); g.restore();
    leaf(g, w, h); g.save(); g.clip(); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d9a65c'); f.addColorStop(0.5, '#e8bd78'); f.addColorStop(1, '#c08a42'); g.fillStyle = f; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(110, 66, 20, .2)'; g.lineWidth = 0.7; for (let y = h * 0.12; y < h * 0.9; y += 3.1) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 1.6, w * 0.7, y - 1.6, w, y); g.stroke(); }
    g.fillStyle = '#3a1c08'; g.textAlign = 'center'; g.textBaseline = 'middle'; let size = 30; const T = PAGES[page]!.lines, font = (s: number) => `${s}px Tiro, serif`; g.font = font(size); while (size > 9 && Math.max(...T.map((t) => g.measureText(t).width)) > w - 58) { size -= 0.5; g.font = font(size); }
    T.forEach((t, i) => g.fillText(t, w / 2, h * (0.41 + i * 0.2))); for (const x of [0.07, 0.93]) { g.fillStyle = '#1a0d05'; g.beginPath(); g.arc(w * x - (x < 0.5 ? 2 : -2), h / 2, 4.5, 0, 7); g.fill(); g.strokeStyle = 'rgba(90, 50, 14, .8)'; g.lineWidth = 1.4; g.stroke(); }
    if (fade > 0) { g.globalAlpha = fade; g.drawImage(dust, 0, 0, w, h); } g.restore();
  };
  const cover = () => {
    const { w, h } = p; clean = false; swept = 0; cells = new Set(); dust.width = w; dust.height = h; d.globalCompositeOperation = 'source-over'; d.fillStyle = '#6f675c'; d.fillRect(0, 0, w, h);
    for (let i = 0; i < w * 5; i++) { d.fillStyle = `rgba(${Math.random() > 0.5 ? '176, 166, 148' : '58, 52, 46'}, ${Math.random() * 0.34})`; const s = Math.random() * 3.4; d.fillRect(Math.random() * w, Math.random() * h, s, s); }
    draw(); told.replaceChildren(el('p', {}, two('उँगली से धूल हटाइए।', 'Wipe away the dust with your finger.')));
  };
  const wipe = (x: number, y: number) => {
    if (clean) return; const r = p.h * 0.17; d.globalCompositeOperation = 'destination-out'; d.lineCap = 'round'; d.lineWidth = r * 2; d.beginPath(); d.moveTo(...(last ?? [x, y])); d.lineTo(x + 0.01, y); d.stroke(); last = [x, y];
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const i = Math.floor((x + a * r * 0.6) / (p.w / 24)), j = Math.floor((y + b * r * 0.6) / (p.h / 8)); if (i >= 1 && i < 23 && j >= 2 && j < 6) cells.add(i * 8 + j); }
    draw(); const now = cells.size / 88; if (now - swept > 0.12) { swept = now; sound.note(Math.floor(now * 11), 0.24); } if (now > 0.8) open();
  };
  const open = () => { if (clean) return; clean = true; glide(1, 0, 0.8, draw); sound.bell(0.4); const q = PAGES[page]!; told.replaceChildren(el('p', {}, q.means), el('p', { class: 'soft' }, q.who)); };
  const c = p.canvas, spot = (e: PointerEvent): [number, number] => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.addEventListener('pointerdown', (e) => { last = undefined; c.setPointerCapture(e.pointerId); wipe(...spot(e)); }); c.addEventListener('pointermove', (e) => { if (e.buttons) wipe(...spot(e)); }); c.addEventListener('pointerup', () => { last = undefined; });
  host.append(desk, told, el('div', { class: 'row mid' }, push(two('एक साथ हटाइए', 'Clear it all'), open), push(two('अगली पोथी', 'Next leaf'), () => { page = (page + 1) % PAGES.length; cover(); })));
  void document.fonts.load('30px Tiro', 'भक').then(() => draw(clean ? 0 : 1));

  // ---- how far the reading has come
  const part = LEAVES.scanned / LEAVES.found, n = Math.round(LEAVES.found / 1e5), lit = Math.round(LEAVES.scanned / 1e5);
  const shelf = el('div', { class: 'shelf', role: 'img', 'aria-label': two(`${n} में से ${lit} गट्ठर चमकते हैं`, `${lit} of ${n} bundles are lit`) }, ...Array.from({ length: n }, (_, i) => el('i', { class: i < lit ? 'lit' : '', style: `--n:${i}` })));
  const line = (name: string, value: string, of: string, w: number) => el('div', { class: 'meter' }, el('p', {}, el('span', {}, name), el('b', { class: 'num' }, value), el('em', { class: 'num' }, of)), el('div', {}, el('i', { style: `width:${w}%` })));
  const box = el('div', { class: 'count' }, el('h3', {}, two('कितनी पोथियाँ पढ़ी जा सकती हैं?', 'How many can be read?')), shelf, el('p', { class: 'soft' }, two('एक गट्ठर = 1 लाख पोथियाँ', 'One bundle = 1 lakh manuscripts')),
    line(two('सर्वेक्षण में मिलीं', 'Found by the survey'), two('1.26 करोड़', '1.26 crore'), '100%', 100), line(two('चित्र बन चुके', 'Scanned'), two('13.74 लाख', '13.74 lakh'), `${(part * 100).toFixed(1)}%`, part * 100), line(two('जिनका पाठ खोजा जा सकता है', 'Text that can be searched'), count(LEAVES.readable), `${((LEAVES.readable / LEAVES.found) * 100).toFixed(3)}%`, 0.4));
  host.append(box); if (still) shelf.classList.add('seen'); else new IntersectionObserver(([v], o) => { if (v!.isIntersecting) { shelf.classList.add('seen'); o.disconnect(); } }, { threshold: 0.3 }).observe(shelf);
};
