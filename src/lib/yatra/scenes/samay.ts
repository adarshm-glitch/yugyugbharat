import { POWERS, STOPS, WORLD } from '../../../data/yatra/samay';
import { art, el, glide, push, say, slide, two } from '../../dhara/kit';
import { atlas, bce, label, light, pager } from '../../prachin/tools';
import { sign } from '../kit';
export default (host: HTMLElement) => {
  const X: [number, number] = [-4, 356], { pic, top } = atlas(two('भारत के राज्य, वर्ष-वर्ष में', 'The powers of India, year by year'), '-4 0 360 384'), name = art('g'), year = el('p', { class: 'huge num' }), what = el('p', { class: 'big' }), chips = el('div', { class: 'row chips up-now' }); let at = 0, chosen = '', stop = () => {};
  const dots = POWERS.map((p) => light(p.at, say(p.name), () => pick(p.id), 4.4)); top.append(...dots, name);
  const pick = (id: string) => { chosen = chosen === id ? '' : id; mark(); };
  const mark = () => { const p = POWERS.find((q) => q.id === chosen); dots.forEach((d, i) => d.classList.toggle('on', POWERS[i]!.id === chosen)); name.replaceChildren(...(p ? [label(p.at, say(p.name), X, 15)] : [])); [...chips.children].forEach((c) => c.setAttribute('aria-pressed', String((c as HTMLElement).dataset.id === chosen))); };
  const world = WORLD.map((w) => { const t = el('p'); return { w, t, e: el('article', {}, sign(w.sign), el('h4', {}, say(w.name)), t) }; });
  const go = (i: number) => {
    at = Math.max(0, Math.min(STOPS.length - 1, i)); const s = STOPS[at]!, y = s.y, up = POWERS.filter((p) => p.from <= y && p.to >= y); bar.value = String(at); year.textContent = bce(y); what.textContent = say(s.what);
    dots.forEach((d, k) => { const is = up.includes(POWERS[k]!); d.classList.toggle('lit', is); d.classList.toggle('yet', !is); }); if (!up.some((p) => p.id === chosen)) chosen = '';
    chips.replaceChildren(...up.map((p) => { const c = el('button', { type: 'button', class: 'brick', 'aria-pressed': 'false', click: () => pick(p.id) }, say(p.name)); c.dataset.id = p.id; return c; })); mark();
    world.forEach(({ w, t, e }) => { const now = [...w.list].reverse().find((x) => x.y <= y)!, fresh = t.textContent !== say(now.what); t.textContent = say(now.what); if (fresh) { e.classList.remove('turned'); void e.offsetWidth; e.classList.add('turned'); } });
  };
  const bar = slide(two('वर्ष', 'Year'), STOPS.length - 1, 0, (v) => { stop(); go(v); });
  const play = push(two('समय चलाइए', 'Let time run'), () => { stop(); const from = at >= STOPS.length - 1 ? 0 : at; stop = glide(from, STOPS.length - 1, (STOPS.length - from) * 1.5, (v) => { const k = Math.floor(v + 0.02); if (k !== at) go(k); }); }, 'lead');
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, year, el('div', { class: 'steps' }, bar), what, chips, el('div', { class: 'row' }, play, ...pager((d) => { stop(); go(at + d); })))),
    el('h3', { class: 'then-world' }, two('उसी समय संसार में', 'Elsewhere at that time')), el('div', { class: 'world' }, ...world.map((x) => x.e))); go(STOPS.findIndex((s) => s.y === 400));
};
