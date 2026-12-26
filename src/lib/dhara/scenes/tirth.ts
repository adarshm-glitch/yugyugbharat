import { LAMP, RIVERS, ROUTES, SPOTS } from '../../../data/dhara/places';
import { art, card, choose, el, glide, push, say, still, two } from '../kit';
import { india, maps, spotOf, tag } from '../map';
import { sound } from '../sound';
export default (host: HTMLElement) => {
  const { pic, rivers, top } = india(two('भारत के तीर्थ', 'The holy places of Bharat')), told = card(), lines = art('path', { class: 'route' });
  pic.insertBefore(lines, top); let route = ROUTES[0]!, at = 0, stop = () => {};
  const kinds = choose(two('क्या देखें', 'What to see'), ROUTES.map((r) => say(r.name)), (i) => { route = ROUTES[i]!; at = 0; still_(); draw(); sound.note(i * 2); }, 0, 'chips');
  const back = push('‹', () => step(-1), 'sq'), on = push('›', () => step(1), 'sq'); back.setAttribute('aria-label', two('पिछला', 'Previous')); on.setAttribute('aria-label', two('अगला', 'Next'));
  const float = push(two('दीप बहाइए', 'Float a lamp'), () => sail(), 'lead');
  host.append(kinds.row, el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row mid' }, back, on, float))));
  const size = () => (route.id === 'nadi' ? RIVERS.length : route.spots.length);
  const step = (d: number) => { still_(); at = (at + d + size()) % size(); draw(true); };
  const spots = () => route.spots.map((id) => SPOTS.find((s) => s.id === id)!);
  const draw = (loud = false) => {
    top.replaceChildren(); pic.classList.toggle('nadi', route.id === 'nadi');
    if (route.id === 'nadi') {
      lines.setAttribute('d', '');
      RIVERS.forEach((r, i) => { const q = rivers[r.id as keyof typeof rivers]; q.classList.toggle('on', i === at); const wide = art('path', { d: q.getAttribute('d')!, class: 'reach', role: 'button', tabindex: 0, 'aria-label': say(r.name), click: () => { still_(); at = i; draw(true); }, keydown: (e: KeyboardEvent) => { if (e.key === 'Enter') { at = i; draw(true); } } }); top.append(wide); });
      const r = RIVERS[at]!, [x, y] = spotOf(r.at); top.append(tag(x - 13, y, say(r.name)));
      told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / 7`), el('h3', {}, say(r.name)), el('p', {}, say(r.to))); if (loud) { sound.note(r.note); sound.note(r.note + 12, 0.25, 0.18); }
    } else {
      Object.values(rivers).forEach((q) => q.classList.remove('on'));
      const list = spots(), p = list.map((s) => spotOf(s.at)); lines.setAttribute('d', `M${p.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L')}${route.id === 'dham' ? 'Z' : ''}`);
      list.forEach((s, i) => { const [x, y] = p[i]!; top.append(art('g', { class: `spot${i === at ? ' on' : ''}`, transform: `translate(${x} ${y})`, role: 'button', tabindex: 0, 'aria-label': say(s.name), click: () => { at = i; draw(true); }, keydown: (e: KeyboardEvent) => { if (e.key === 'Enter') { at = i; draw(true); } } }, art('circle', { r: 13, class: 'touch' }), art('path', { d: 'M0 -7C3 -3 5 0 5 3A5 5 0 0 1 -5 3C-5 0 -3 -3 0 -7Z' }))); });
      const s = list[at]!; top.append(tag(...p[at]!, say(s.name))); told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / ${list.length}`), el('h3', {}, say(s.name)), el('p', {}, say(s.what)));
      if (loud) sound.bell(0.32, 0, [415, 370, 466, 523][at % 4]!);
    }
  };
  const still_ = () => { stop(); stop = () => {}; flame?.remove(); flame = undefined; float.disabled = false; };
  let flame: SVGGElement | undefined;
  /** A lamp set down at Haridwar passes the cities of the Ganga on its way to the sea. */
  const sail = () => {
    route = ROUTES[0]!; kinds.set(0, true); at = 0; still_(); draw(); float.disabled = true;
    const way = art('path', { d: maps.lamp }), long = way.getTotalLength(); flame = art('g', { class: 'lamp' }, art('circle', { r: 13, class: 'glow' }), art('path', { d: 'M-6 3C-4 7 4 7 6 3Z' }), art('path', { d: 'M0 -7C2.4 -3.5 3 -1.5 3 0A3 3 0 0 1 -3 0C-3 -1.5 -2.4 -3.5 0 -7Z', class: 'fire' })); top.append(flame);
    const mark = LAMP.map((c) => { const [x, y] = spotOf(c.at); let best = 0, near = 1e9; for (let i = 0; i <= 200; i++) { const q = way.getPointAtLength((i / 200) * long), d = (q.x - x) ** 2 + (q.y - y) ** 2; if (d < near) { near = d; best = i / 200; } } return best; });
    let seen = -1; const move = (v: number) => {
      const q = way.getPointAtLength(v * long); flame?.setAttribute('transform', `translate(${q.x} ${q.y})`); let k = -1; mark.forEach((m, i) => { if (v >= m - 0.004) k = i; });
      if (k !== seen && k >= 0) { seen = k; const c = LAMP[k]!, [x, y] = spotOf(c.at); top.querySelectorAll('.tag').forEach((t) => t.remove()); top.append(tag(x, y + (x > 219 ? -10 : 0), say(c.name))); told.replaceChildren(el('p', { class: 'where num' }, two('गंगा में एक दीप', 'A lamp on the Ganga')), el('h3', {}, say(c.name)), el('p', {}, k === 0 ? two('यहाँ से दीप चला।', 'The lamp sets out.') : k === LAMP.length - 1 ? two('समुद्र से मिलन।', 'It meets the sea.') : c.name.hi === 'प्रयागराज' ? two('यमुना और अदृश्य सरस्वती यहाँ मिलती हैं।', 'The Yamuna and the unseen Sarasvati join here.') : two('दीप बहता जाता है।', 'The lamp floats on.'))); sound.bell(0.24, 0, 370 + k * 30); }
    };
    if (still) { move(1); float.disabled = false; return; }
    const t0 = performance.now(); let id = 0; const run = (now: number) => { const v = Math.min(1, (now - t0) / 15000); move(v); if (v < 1) id = requestAnimationFrame(run); else float.disabled = false; }; id = requestAnimationFrame(run); stop = () => cancelAnimationFrame(id);
  };
  void glide; draw();
};
