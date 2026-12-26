import { BRANCHES, MANTRAS, WAYS, WOVEN, type Recital } from '../../../data/dhara/lists';
import { awake, choose, count, el, glide, plate, push, say, still, two } from '../kit';
import { sound } from '../sound';

/** The order in which each way of recitation walks over the words, in groups that take one breath. */
export const walk = (way: string, n: number): number[][] => {
  if (way === 'samhita') return [Array.from({ length: n }, (_, i) => i)];
  const out: number[][] = [];
  if (way === 'pada') return Array.from({ length: n }, (_, i) => [i]);
  for (let i = 0; i < n - 1; i++) {
    const j = i + 1, k = i + 2;
    if (way === 'krama') out.push([i, j]);
    else if (way === 'jata' || k >= n) out.push([i, j, j, i, i, j]);
    else out.push([i, j, j, i, i, j, k, k, j, i, i, j, k]);
  }
  return out;
};

/** The voices of pandits: YouTube's own player, fetched only when someone asks to hear, and taken away again at "stop". */
const listening = (changed: () => void) => {
  const box = el('figure', { class: 'recital', hidden: true }), frame = el('div', { class: 'frame' }), told = el('figcaption', { 'aria-live': 'polite' });
  box.append(frame, told); let now: Recital | undefined;
  const close = () => { if (!now) return; now = undefined; frame.replaceChildren(); box.hidden = true; sound.done(close); changed(); };
  const open = (r: Recital, name: string) => {
    sound.alone(close); now = r;
    frame.replaceChildren(el('iframe', { src: `https://www.youtube-nocookie.com/embed/${r.id}?autoplay=1&playsinline=1&rel=0`, title: name, allow: 'autoplay; encrypted-media; picture-in-picture', referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true }));
    told.replaceChildren(el('b', {}, name), el('span', {}, say(r.by)), el('small', {}, `${say(r.from)} ${two('पाठ अपने आप न चले तो चित्र के बीच का चिह्न छुइए।', 'If it does not begin by itself, touch the sign in the middle of the picture.')} `, el('a', { href: `https://www.youtube.com/watch?v=${r.id}` }, two('YouTube पर देखिए', 'Watch on YouTube'))));
    box.hidden = false; changed(); box.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  };
  return { box, open, close, playing: () => now };
};

export default (host: HTMLElement) => {
  let mantra = 0, way = 4, moving = 0, step = -1, path: { word: number; breath: boolean }[] = [];
  const tiles = el('div', { class: 'tiles', lang: 'sa' }), loom = el('div', { class: 'loom' }), told = el('p', { class: 'soft mid', 'aria-live': 'polite' });
  const picks = choose(two('मंत्र', 'Mantra'), MANTRAS.map((m) => say(m.name)), (i) => { mantra = i; set(); }, 0);
  const ways = choose(two('पाठ', 'Way of reciting'), WAYS.map((x) => say(x.name)), (i) => { way = i; set(); }, way);
  const mine = () => MANTRAS[mantra]!.hear[WAYS[way]!.id]!;
  const hear = push('', () => { if (voice.playing()) sound.stop(); else voice.open(mine(), `${say(MANTRAS[mantra]!.name)}, ${say(WAYS[way]!.name)}`); }, 'lead');
  const weave = push('', () => (moving ? halt() : run()));
  const more = WOVEN.map((x) => el('button', { type: 'button', class: 'brick', 'aria-pressed': 'false', click: () => { if (voice.playing() === x.hear) sound.stop(); else { halt(); voice.open(x.hear, `${say(x.name)} ${two('पाठ', 'recitation')}`); } } }, say(x.name)));
  const voice = listening(() => {
    const now = voice.playing(); hear.textContent = now ? two('पाठ रोकिए', 'Stop the recitation') : two('पंडितों से सुनिए', 'Hear the pandits');
    more.forEach((q, i) => q.setAttribute('aria-pressed', String(now === WOVEN[i]!.hear)));
  });
  hear.textContent = two('पंडितों से सुनिए', 'Hear the pandits');
  host.append(picks.row, tiles, loom, ways.row, told, el('div', { class: 'row mid' }, hear, weave), voice.box, el('p', { class: 'soft mid' }, two('आठ विकृतियों में से शेष छह भी सुनिए', 'Hear the other six of the eight woven ways')), el('div', { class: 'row mid', role: 'group', 'aria-label': two('अन्य पाठ', 'Other ways') }, ...more));
  const p = plate(loom, two('शब्दों की गूँथ', 'The braid of words'), (w) => Math.min(330, w * 0.74), () => draw());
  const x = (i: number) => ((i + 0.5) / 4) * p.w;
  const draw = (part = 1) => {
    const { g, w, h } = p; if (!w) return;
    g.clearRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
    for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(43, 17, 54, .16)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x(i), 0); g.lineTo(x(i), h); g.stroke(); }
    const n = path.length, y = (k: number) => 14 + ((k + 0.5) / n) * (h - 28), upto = moving ? step + part : n - 1;
    const line = (to: number, c: string, wide: number) => {
      g.strokeStyle = c; g.lineWidth = wide; g.beginPath(); g.moveTo(x(path[0]!.word), y(0));
      for (let k = 1; k < n && k <= Math.ceil(to); k++) {
        const a = path[k - 1]!, q = path[k]!, f = Math.min(1, to - k + 1), x1 = x(a.word), y1 = y(k - 1), x2 = x(q.word), y2 = y(k), my = (y1 + y2) / 2;
        if (f >= 1) g.bezierCurveTo(x1, my, x2, my, x2, y2); else for (let s = 0.1; s <= 1; s += 0.1) { const t = s * f, u = 1 - t; g.lineTo(u ** 3 * x1 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x2, u ** 3 * y1 + 3 * u * u * t * my + 3 * u * t * t * my + t ** 3 * y2); }
      }
      g.stroke();
    };
    line(n - 1, 'rgba(200, 50, 31, .2)', 7); if (upto > 0) { line(upto, '#c8321f', 7); line(upto, '#ffb84d', 2.4); }
    path.forEach((q, k) => { const on = moving && k === step; g.fillStyle = k <= upto ? '#c8321f' : 'rgba(200, 50, 31, .35)'; g.beginPath(); g.arc(x(q.word), y(k), on ? 9 : 4, 0, 7); g.fill(); if (on) { g.fillStyle = '#ffe9b8'; g.beginPath(); g.arc(x(q.word), y(k), 4.5, 0, 7); g.fill(); } });
  };
  const set = () => {
    halt(); voice.close(); const m = MANTRAS[mantra]!, w = WAYS[way]!;
    tiles.replaceChildren(...m.words.map((q) => el('span', { class: 'tile' }, q)));
    path = walk(w.id, 4).flatMap((s) => s.map((word, k) => ({ word, breath: k === s.length - 1 })));
    told.textContent = `${say(m.from)}. ${say(w.name)}: ${say(w.what)}. ${two(`4 शब्द, ${path.length} उच्चारण।`, `4 words, spoken ${path.length} times.`)}`;
    draw();
  };
  const flash = (i: number) => { [...tiles.children].forEach((t, k) => t.classList.toggle('on', k === i)); };
  // The braid can be watched word by word, without sound.
  let timer = 0;
  const halt = () => { moving = 0; step = -1; clearTimeout(timer); weave.textContent = two('गूँथ देखिए', 'Watch the braid'); flash(-1); draw(); };
  const run = () => {
    moving = 1; step = -1; weave.textContent = two('गूँथ रोकिए', 'Stop the braid');
    const next = () => { step++; if (step >= path.length) { timer = window.setTimeout(halt, 900); return; } const q = path[step]!; flash(q.word); draw(0); timer = window.setTimeout(next, q.breath ? 640 : 400); };
    next();
  };
  // A recitation ends when its chapter is left.
  new IntersectionObserver(([v]) => { if (!v!.isIntersecting) { halt(); voice.close(); } }, { rootMargin: '120px' }).observe(host.closest('.chapter') ?? host);
  set();

  // ---- 1,131 lamps, of which thirteen burn
  const sky = el('div', { class: 'lamps' }), line = el('p', { class: 'mid big', 'aria-live': 'polite' });
  const total = BRANCHES.reduce((s, q) => s + q.n, 0); let gone = 0, stop = () => {};
  const lamps: { x: number; y: number; dies: number; keep: number; wink: number }[] = [];
  const age = choose(two('समय', 'Time'), [two('पतंजलि का समय', 'Patanjali’s time'), two('आज', 'Today')], (i) => {
    stop(); stop = glide(gone, i, i ? 3.4 : 1, (v) => { gone = v; if (still) lamp(0); }); word(i);
   
  });
  const word = (i: number) => { line.replaceChildren(el('b', { class: 'num' }, i ? '13' : count(total)), ` ${i ? two('शाखाएँ अब भी गूँजती हैं', 'branches are still sung') : two('शाखाएँ', 'branches')}`); };
  /** Where the four clusters sit: in a row on a wide screen, the great Samaveda below the rest on a phone. */
  const place = () => (q.w < 600 ? { seats: [[0.14, 0.14], [0.5, 0.14], [0.5, 0.62], [0.87, 0.14]], far: q.w * 0.0108 } : { seats: [[0.09, 0.47], [0.27, 0.47], [0.58, 0.47], [0.9, 0.47]], far: q.h * 0.0142 });
  const q = plate(sky, two('शाखाओं के दीप', 'A lamp for each branch'), (w) => (w < 600 ? Math.min(440, w * 1.1) : 400), () => {
    lamps.length = 0; const { w, h } = q, { seats, far } = place(); let n = 0;
    BRANCHES.forEach((v, k) => { const [cx, cy] = seats[k]!; for (let i = 0; i < v.n; i++) { const r = far * Math.sqrt(i + 0.6), a = i * 2.39996; lamps.push({ x: cx! * w + r * Math.cos(a), y: cy! * h + r * Math.sin(a) * 0.86, dies: 0.05 + ((n * 0.61803) % 1) * 0.85, keep: -1, wink: n * 1.7 }); n++; } });
    for (let i = 0; i < 13; i++) lamps[Math.floor(((i + 0.5) / 13) * lamps.length)]!.keep = i;
    lamp(0);
  });
  const lamp = (t: number) => {
    const { g, w, h } = q; if (!w) return; g.fillStyle = '#1a0b2a'; g.fillRect(0, 0, w, h);
    for (const l of lamps) {
      const kept = l.keep >= 0, a = kept ? 1 : Math.max(0, Math.min(1, (l.dies - gone) * 9)); if (a <= 0) { g.fillStyle = 'rgba(255, 255, 255, .07)'; g.fillRect(l.x - 0.7, l.y - 0.7, 1.4, 1.4); continue; }
      const move = kept ? Math.max(0, gone - 0.45) / 0.55 : 0, e = move * move * (3 - 2 * move), c = (l.keep / 13) * Math.PI * 2 - Math.PI / 2;
      const px = l.x + (w / 2 + Math.cos(c) * w * 0.3 - l.x) * e, py = l.y + (h / 2 + Math.sin(c) * h * 0.32 - l.y) * e, size = (1.5 + (kept ? e * 5 : 0)) * (1 + 0.16 * Math.sin(t * 5 + l.wink));
      if (size > 3) { const f = g.createRadialGradient(px, py, 0, px, py, size * 4.5); f.addColorStop(0, 'rgba(255, 176, 66, .55)'); f.addColorStop(1, 'rgba(255, 140, 40, 0)'); g.fillStyle = f; g.beginPath(); g.arc(px, py, size * 4.5, 0, 7); g.fill(); }
      g.globalAlpha = a; g.fillStyle = '#ffc861'; g.beginPath(); g.arc(px, py, size, 0, 7); g.fill(); g.globalAlpha = 1;
    }
    g.font = `600 13px ${getComputedStyle(host).fontFamily}`; g.textAlign = 'center'; g.fillStyle = `rgba(244, 239, 255, ${1 - Math.min(1, gone * 1.6)})`;
    const { seats, far } = place(); BRANCHES.forEach((v, k) => { const [cx, cy] = seats[k]!, r = far * Math.sqrt(v.n) * 0.86, x = cx! * w; g.fillText(say(v.name), Math.max(46, Math.min(w - 46, x)), cy! * h + r + 20); g.fillText(count(v.n), Math.max(46, Math.min(w - 46, x)), cy! * h + r + 36); });
  };
  word(0); host.append(sky, line, el('div', { class: 'row mid' }, age.row));
  if (!still) awake(sky, lamp);
};
