import { FAMOUS, GODS } from '../../../data/dhara/lists';
import { b } from '../../../data/dhara/chapters';
import { choose, colour, count, el, glide, hindi, plate, say, two } from '../kit';
import { sound } from '../sound';

type Hymn = [mandala: number, hymn: number, verses: number, god: number, seer: number, gods: number, metre: number, first: string];
interface Data { key: (keyof typeof GODS)[]; women: number[]; rivers: Record<string, number[]>; seers: string[][]; gods: string[][]; metres: string[][]; hymns: Hymn[] }
interface Brick { i: number; x: number; y: number; w: number }
export const SHADES = ['#ff8a2b', '#ffd25c', '#8fd68b', '#ff7fa6', '#7fd6e8', '#9fb2ff', '#c39bff', '#f2efe6', '#7c78a6'];
const NOTES = [0, 7, 4, 9, 5, 2, 11, 12, 3];
const RIVERS = { sarasvati: b('सरस्वती', 'Sarasvati'), sindhu: b('सिंधु अथवा कोई भी नदी', 'Sindhu, or any river'), yamuna: b('यमुना', 'Yamuna'), ganga: b('गंगा', 'Ganga'), sarayu: b('सरयू', 'Sarayu'), parushni: b('परुष्णी, आज की रावी', 'Parushni, now the Ravi') };

export default async (host: HTMLElement) => {
  const d: Data = await (await fetch('/dhara/rigveda.json')).json();
  const total = d.hymns.length;
  const kinds = choose(two('किस दृष्टि से', 'Look by'), [two('देवता', 'Deities'), two('नदियाँ', 'Rivers'), two('ऋषिकाएँ', 'Women seers'), two('प्रसिद्ध सूक्त', 'Famous hymns')], (i) => { kind(i); sound.note(i * 2); });
  const under = el('div', { class: 'under' }), wall = el('div', { class: 'wall' }), told = el('div', { class: 'card', 'aria-live': 'polite' });
  host.append(kinds.row, under, wall, told);

  let bricks: Brick[] = [], tall = 11, lit: Set<number> | undefined, on = 0, grown = 0, marks: [number, number][] = [];
  const lay = (w: number, k: number) => {
    const out: Brick[] = [], from: [number, number][] = []; let y = 0, x = 18, m = 0;
    d.hymns.forEach((h, i) => {
      const wide = Math.max(1.6, h[2] * k);
      if (h[0] !== m) { if (m) y += tall + 4; m = h[0]; x = 18; from.push([m, y]); }
      if (x + wide > w && x > 18) { y += tall; x = 18; }
      out.push({ i, x, y, w: wide }); x += wide + 1;
    });
    return { out, from, high: y + tall };
  };
  let plan = { out: [] as Brick[], from: [] as [number, number][], high: 0 };
  const p = plate(wall, two('1,028 सूक्तों की वेदी', 'An altar of 1,028 hymns'), (w) => {
    tall = w < 520 ? 13 : 16; const want = w < 520 ? w * 1.28 : Math.min(560, w * 0.62);
    let lo = 0.4, hi = 6; for (let i = 0; i < 22; i++) { const k = (lo + hi) / 2; if (lay(w, k).high > want) hi = k; else lo = k; }
    plan = lay(w, lo); return Math.ceil(plan.high) + 2;
  }, () => { bricks = plan.out; marks = plan.from; draw(); });
  const draw = () => {
    const { g, w, h } = p; if (!w) return; g.clearRect(0, 0, w, h);
    g.font = `600 11px ${colour(host, '--text')}`; g.textBaseline = 'top';
    for (const [m, y] of marks) { g.fillStyle = 'rgba(230, 226, 255, .75)'; g.fillText(String(m), 0, y + 1); }
    for (const q of bricks) {
      if (q.i > grown) break;
      const c = SHADES[d.hymns[q.i]![3]]!, dim = lit && !lit.has(q.i);
      g.globalAlpha = dim ? 0.13 : 1; g.fillStyle = c; g.fillRect(q.x, q.y, q.w, tall - 1.5);
      if (!dim && q.w > 5) { g.globalAlpha = 0.28; g.fillStyle = '#fff'; g.fillRect(q.x, q.y, q.w, 2); }
    }
    g.globalAlpha = 1;
    const q = bricks[on]; if (q && grown >= on) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.strokeRect(q.x - 2, q.y - 2, q.w + 4, tall + 2.5); g.fillStyle = '#fff'; g.fillRect(q.x, q.y, q.w, tall - 1.5); }
  };
  const show = (i: number, loud = true) => {
    on = i; const h = d.hymns[i]!; draw();
    const own = FAMOUS.find((f) => f.m === h[0] && f.h === h[1]), pickOne = (x: string[]) => (hindi ? x[0]! : x[1]!);
    told.replaceChildren(
      el('p', { class: 'where num' }, `${two('ऋग्वेद', 'Rigveda')} ${h[0]}.${h[1]}`, el('span', {}, `${h[2]} ${two('ऋचाएँ', h[2] > 1 ? 'verses' : 'verse')}`)),
      own ? el('h3', {}, say(own.name)) : '',
      el('p', { class: 'mantra', lang: 'sa' }, h[7]),
      el('dl', { class: 'facts' }, ...[[two('देवता', 'Deity'), pickOne(d.gods[h[5]]!)], [two('ऋषि', 'Seer'), pickOne(d.seers[h[4]]!)], [two('छंद', 'Metre'), pickOne(d.metres[h[6]]!)]].map(([a, v]) => el('div', {}, el('dt', {}, a!), el('dd', {}, v!)))),
    );
    if (loud) sound.note(NOTES[h[3]]! + (h[2] < 7 ? 12 : 0), 0.42);
  };
  const find = (e: PointerEvent) => {
    const r = p.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = -1, near = 1e9;
    for (const q of bricks) { if (lit && !lit.has(q.i)) continue; const dy = y < q.y ? q.y - y : y > q.y + tall ? y - q.y - tall : 0, dx = x < q.x ? q.x - x : x > q.x + q.w ? x - q.x - q.w : 0, far = dy * 3 + dx; if (far < near) { near = far; best = q.i; } }
    if (best >= 0 && best !== on) show(best);
  };
  let down = false;
  p.canvas.addEventListener('pointerdown', (e) => { down = true; find(e); });
  p.canvas.addEventListener('pointermove', (e) => { if (down || e.pointerType === 'mouse') find(e); });
  for (const x of ['pointerup', 'pointercancel', 'pointerleave'] as const) p.canvas.addEventListener(x, () => { down = false; });
  p.canvas.tabIndex = 0;
  p.canvas.addEventListener('keydown', (e) => { const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!step) return; e.preventDefault(); let i = on; do i = (i + step + total) % total; while (lit && !lit.has(i)); show(i); });

  const light = (list?: number[]) => { lit = list && new Set(list); if (lit && !lit.has(on)) show(list![0]!, false); else draw(); };
  const kind = (k: number) => {
    if (k === 0) {
      const each = d.key.map((_, i) => d.hymns.flatMap((h, n) => (h[3] === i ? [n] : [])));
      const row = choose(two('देवता चुनें', 'Choose a deity'), [two('सब', 'All'), ...d.key.map((g, i) => el('span', {}, el('i', { style: `background:${SHADES[i]}` }), `${say(GODS[g])} `, el('small', { class: 'num' }, count(each[i]!.length))))], (i) => { light(i ? each[i - 1] : undefined); sound.note(i ? NOTES[i - 1]! : 0); }, 0, 'chips');
      under.replaceChildren(row.row); light();
    } else if (k === 1) {
      const names = Object.keys(RIVERS) as (keyof typeof RIVERS)[];
      under.replaceChildren(choose(two('नदी चुनें', 'Choose a river'), names.map((n) => el('span', {}, `${say(RIVERS[n])} `, el('small', { class: 'num' }, count(d.rivers[n]!.length)))), (i) => { light(d.rivers[names[i]!]); sound.note([9, 0, 4, 7, 2, 5][i]!); }, 0, 'chips').row); light(d.rivers.sarasvati);
    } else if (k === 2) {
      under.replaceChildren(el('p', { class: 'soft' }, two(`${d.women.length} सूक्त, जिनकी कोई ऋचा किसी स्त्री ने देखी: लोपामुद्रा, घोषा, अपाला, विश्ववारा, वाक्…`, `${d.women.length} hymns in which at least one verse was seen by a woman: Lopamudra, Ghosha, Apala, Vishvavara, Vak…`))); light(d.women);
    } else {
      const at = FAMOUS.map((f) => d.hymns.findIndex((h) => h[0] === f.m && h[1] === f.h));
      under.replaceChildren(choose(two('सूक्त चुनें', 'Choose a hymn'), FAMOUS.map((f) => say(f.name)), (i) => show(at[i]!), 0, 'chips').row); light(at); show(at[0]!, false);
    }
  };
  kind(0); show(d.hymns.findIndex((h) => h[0] === 1 && h[1] === 1), false);
  // The altar is laid brick by brick when it first comes into view.
  const seen = new IntersectionObserver(([x]) => { if (!x!.isIntersecting) return; seen.disconnect(); glide(0, total, 2.4, (v) => { grown = Math.round(v); draw(); }); }, { threshold: 0.15 });
  seen.observe(wall);
};
