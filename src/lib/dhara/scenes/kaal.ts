import { DAY, UNITS } from '../../../data/dhara/lists';
import { chakra, HUB, nave } from '../chakra';
import { awake, choose, count, el, glide, plate, push, say, slide, still, two } from '../kit';
import { julian, panchang, sunrise } from '../panchang';
import { sound } from '../sound';
import krittika from './krittika';

const length = (s: number) => {
  const year = 86400 * 365.25, n = (v: number, d = 0) => count(+v.toFixed(d));
  if (s < 60) return two(`${n(s, 2)} सेकंड`, `${n(s, 2)} seconds`);
  if (s < 3600) return two(`${n(s / 60, 1)} मिनट`, `${n(s / 60, 1)} minutes`);
  if (s < 86400 * 2) return two('24 घंटे', '24 hours');
  if (s < year) return two(`लगभग ${n(s / 86400)} दिन`, `about ${n(s / 86400)} days`);
  const y = s / year;
  if (y >= 1e7) return two(`${n(y / 1e7, 3)} करोड़ वर्ष`, `${n(y / 1e6, 2)} million years`);
  if (y >= 1e5) return two(`${n(y / 1e5, 1)} लाख वर्ष`, `${n(y / 1e6, 2)} million years`);
  return y < 1.5 ? two('365 दिन और एक चौथाई', '365 days and a quarter') : two(`${n(y)} वर्ष`, `${n(y)} years`);
};

export default (host: HTMLElement) => {
  const wheelSide = el('div', { class: 'side' }), daySide = el('div', { class: 'side', hidden: true }), skySide = el('div', { class: 'side whole', hidden: true }); let sky3 = false;
  const tabs = choose(two('क्या देखें', 'What to see'), [two('निमेष से कल्प', 'Blink to aeon'), two('मेरा दिन', 'My day'), two('वेद का आकाश', 'The Vedic sky')], (i) => { [wheelSide, daySide, skySide].forEach((s, k) => { s.hidden = k !== i; }); if (i === 2 && !sky3) { sky3 = true; krittika(skySide); } sound.note([0, 7, 12][i]!); });
  host.append(tabs.row, wheelSide, daySide, skySide);

  // ---- wheels within wheels
  const stage = el('div', { class: 'round' }), said = el('div', { class: 'card mid', 'aria-live': 'polite' });
  let at = 0, z = 0, stop = () => {}, spin = 0;
  const p = plate(stage, two('चक्र के भीतर चक्र', 'Wheels within wheels'), (w) => w, () => {});
  const GROW = 1 / HUB;
  const paint = (t: number) => {
    const { g, w } = p, R = w * 0.485;
    if (!w) return;
    g.clearRect(0, 0, w, w); g.save(); g.translate(w / 2, w / 2); g.imageSmoothingQuality = 'high';
    for (let j = Math.min(UNITS.length - 1, Math.ceil(z) + 1); j >= Math.max(0, Math.floor(z) - 3); j--) {
      const r = R * GROW ** (j - z), n = UNITS[j]!.n, near = Math.max(0, 1 - Math.abs(j - z));
      if (r < 4 || r > R * GROW * 0.98) continue;
      g.save(); g.globalAlpha = r > R * 1.02 ? Math.max(0, 1 - (r - R) / (R * 1.2)) : Math.min(1, r / 12);
      const turn = (j % 2 ? -1 : 1) * t * (0.04 + near * 0.04) + spin;
      if (n === 1) {
        // A nimesha is a blink: the innermost wheel is a lotus with an eye.
        g.save(); g.rotate(turn); nave(g, r * 0.99); g.restore();
        const shut = still ? 1 : Math.min(1, Math.abs(Math.sin(t * 0.9)) * 6), e = r * 0.56, lid = e * 0.62 * shut;
        g.beginPath(); g.moveTo(-e, 0); g.quadraticCurveTo(0, -lid * 1.7, e, 0); g.quadraticCurveTo(0, lid * 1.7, -e, 0); g.fillStyle = '#fff3d6'; g.fill(); g.strokeStyle = '#3a1407'; g.lineWidth = Math.max(0.8, r * 0.03); g.stroke(); g.save(); g.clip(); g.fillStyle = '#a63a12'; g.beginPath(); g.arc(0, 0, e * 0.36, 0, 7); g.fill(); g.fillStyle = '#1d0805'; g.beginPath(); g.arc(0, 0, e * 0.17, 0, 7); g.fill(); g.restore();
      } else { g.rotate(turn); g.drawImage(chakra(n), -r, -r, r * 2, r * 2); }
      g.restore();
    }
    // The sun stands still while the wheels turn: light from the upper left, shade at the lower right.
    g.globalCompositeOperation = 'source-atop'; const sun = g.createLinearGradient(-R * 0.7, -R * 0.7, R * 0.7, R * 0.7); sun.addColorStop(0, 'rgba(255, 238, 200, .24)'); sun.addColorStop(0.45, 'rgba(255, 238, 200, 0)'); sun.addColorStop(1, 'rgba(34, 8, 4, .38)'); g.fillStyle = sun; g.fillRect(-w / 2, -w / 2, w, w);
    g.restore();
  };
  const go = (k: number) => {
    at = Math.max(0, Math.min(UNITS.length - 1, k)); bar.value = String(at);
    const u = UNITS[at]!, before = UNITS[at - 1];
    said.replaceChildren(el('h3', {}, say(u.name)), el('p', { class: 'big num' }, length(u.s)), el('p', {}, before ? el('i', { class: 'stud' }) : '', before ? `${count(u.n)} ${say(before.name)}${at === 12 ? two(' और उनकी संधियाँ', ' and the twilights between') : ''}` : say(u.like)), before ? el('p', { class: 'soft' }, at === 4 ? two('कोणार्क के चक्र जैसे आठ चौड़े अर, दिन-रात के आठ प्रहर', 'Eight broad spokes, as at Konark, for the eight praharas of a day and night') : say(u.like)) : '');
    stop(); stop = glide(z, at, 0.9, (v) => { z = v; if (still) paint(0); }); sound.note(at);
  };
  const bar = slide(two('काल की इकाई', 'Unit of time'), UNITS.length - 1, 0, go);
  wheelSide.append(stage, said, el('div', { class: 'steps' }, push('−', () => go(at - 1), 'sq'), bar, push('+', () => go(at + 1), 'sq')));
  bar.previousElementSibling!.setAttribute('aria-label', two('छोटी इकाई', 'Smaller')); bar.nextElementSibling!.setAttribute('aria-label', two('बड़ी इकाई', 'Larger'));
  let x0 = 0; stage.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'mouse') spin += (e.clientX - x0) * 0.0015; x0 = e.clientX; }); stage.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  if (still) setTimeout(() => paint(0), 80); else awake(stage, (t) => paint(t));
  z = 3; go(4);

  // ---- the five limbs of a day
  const sky = el('div', { class: 'round small' }), told = el('div', { class: 'card', 'aria-live': 'polite' });
  let day = panchang(2026, 1, 1), shown = 0;
  const m = plate(sky, two('चंद्र और सत्ताईस नक्षत्र', 'The moon and the 27 nakshatras'), (w) => w, () => moon());
  const moon = () => {
    const { g, w } = m, R = w / 2; if (!w) return;
    g.clearRect(0, 0, w, w); g.save(); g.translate(R, R);
    for (let i = 0; i < 27; i++) {
      const a = (i / 27) * Math.PI * 2 - Math.PI / 2, on = i === day.nakshatra;
      g.fillStyle = on ? '#ffc861' : 'rgba(222, 219, 255, .5)'; g.beginPath(); g.arc(Math.cos(a) * R * 0.9, Math.sin(a) * R * 0.9, on ? R * 0.055 : R * 0.02, 0, 7); g.fill();
      if (on) { g.strokeStyle = 'rgba(255, 200, 97, .55)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(Math.cos(a) * R * 0.66, Math.sin(a) * R * 0.66); g.lineTo(Math.cos(a) * R * 0.82, Math.sin(a) * R * 0.82); g.stroke(); }
    }
    const r = R * 0.58, f = shown * Math.PI / 180;
    g.fillStyle = '#3d2230'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
    // The lit side is on the right while the moon grows, as it is seen from Bharat.
    const grow = shown < 180, c = Math.cos(f);
    g.fillStyle = '#fbf3dc'; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, !grow); g.ellipse(0, 0, Math.abs(c) * r, r, 0, Math.PI / 2, -Math.PI / 2, grow ? c > 0 : c < 0); g.fill();
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(150, 140, 170, .22)';
    for (const [x, y, q] of [[-0.3, -0.25, 0.22], [0.15, -0.4, 0.15], [0.3, 0.1, 0.2], [-0.15, 0.3, 0.16], [-0.45, 0.12, 0.1]] as const) { g.beginPath(); g.arc(x * r, y * r, q * r, 0, 7); g.fill(); }
    g.restore();
  };
  let halt = () => {};
  const ask = (iso: string) => {
    const [y, mo, d] = iso.split('-').map(Number) as [number, number, number];
    if (!y || y < 1900 || y > 2100) return;
    input.value = iso; day = panchang(y, mo, d);
    const bright = day.tithi < 15, k = day.tithi % 15, name = day.tithi === 29 ? DAY.tithi[15]! : DAY.tithi[k]!;
    const half = bright ? two('शुक्ल', 'Shukla') : two('कृष्ण', 'Krishna');
    const rise = new Date((sunrise(julian(y, mo, d)) - 2440587.5) * 864e5 + 5.5 * 36e5).toISOString().slice(11, 16);
    const limb = (a: string, v: string) => el('div', {}, el('dt', {}, a), el('dd', {}, v));
    told.replaceChildren(
      el('h3', {}, `${day.extra ? two('अधिक ', 'Adhika ') : ''}${say(DAY.month[day.monthNorth]!)} ${half} ${say(name)}`),
      el('p', {}, `${say(DAY.season[day.season]!)}. ${two('विक्रम संवत्', 'Vikram Samvat')} ${day.vikram}, ${two('शक संवत्', 'Shaka')} ${day.shaka}, ${two('गत कलि', 'Kali years gone')} ${day.vikram + 3044}, ${two(`${say(DAY.samvatsara[day.samvatsara]!)} संवत्सर`, `the year ${say(DAY.samvatsara[day.samvatsara]!)}`)}`),
      el('dl', { class: 'limbs' }, limb(two('वार', 'Vara'), say(DAY.weekday[day.weekday]!)), limb(two('तिथि', 'Tithi'), say(name)), limb(two('नक्षत्र', 'Nakshatra'), say(DAY.nakshatra[day.nakshatra]!)), limb(two('योग', 'Yoga'), say(DAY.yoga[day.yoga]!)), limb(two('करण', 'Karana'), say(DAY.karana[day.karana]!))),
      iso === '1949-11-26' ? el('p', {}, two('संविधान की उद्देशिका में यही मिति लिखी है: मार्गशीर्ष शुक्ला सप्तमी, संवत् 2006 विक्रमी।', 'The Hindi preamble of the Constitution gives this very date: Margashirsha Shukla Saptami, Samvat 2006.')) : '',
      el('p', { class: 'soft' }, two(`उज्जैन के सूर्योदय (${rise}) पर।${!bright && !day.extra ? ` दक्षिण और पश्चिम भारत में मास ${say(DAY.month[day.month]!)} कहलाता है।` : ''}`, `At sunrise in Ujjain (${rise}).${!bright && !day.extra ? ` In the south and west the month is called ${say(DAY.month[day.month]!)}.` : ''}`)),
    );
    halt(); const from = shown, to = day.phase + (day.phase < from - 180 ? 360 : 0); halt = glide(from, to, 1.1, (v) => { shown = ((v % 360) + 360) % 360; moon(); });
    sound.note(day.nakshatra % 12); sound.bell(0.18, 0.2);
  };
  const input = el('input', { type: 'date', min: '1900-01-01', max: '2100-12-31', 'aria-label': two('दिनांक', 'Date'), change: () => ask(input.value) });
  const n = new Date(), today = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
  daySide.append(el('div', { class: 'row' }, input, push(two('आज', 'Today'), () => ask(today)), push(two('संविधान का दिन', 'Constitution day'), () => ask('1949-11-26'))), sky, told);
  ask(today);
};
