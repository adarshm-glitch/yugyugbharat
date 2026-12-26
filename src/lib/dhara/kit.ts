// Small tools the twelve chapters share.
import type { Both } from '../i18n';
export const hindi = document.documentElement.lang === 'hi';
export const say = (x: Both) => (hindi ? x.hi : x.en);
export const two = (hi: string, en: string) => (hindi ? hi : en);
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const count = (n: number) => n.toLocaleString('en-IN');

type Props = Record<string, string | number | boolean | undefined | ((e: never) => void)>;
const fill = (e: Element, props: Props, kids: (Node | string)[]) => {
  for (const [k, v] of Object.entries(props)) {
    if (typeof v === 'function') e.addEventListener(k, v as unknown as EventListener);
    else if (v !== undefined && v !== false) e.setAttribute(k, v === true ? '' : String(v));
  }
  e.append(...kids);
};
export const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...kids: (Node | string)[]) => { const e = document.createElement(tag); fill(e, props, kids); return e; };
export const art = <K extends keyof SVGElementTagNameMap>(tag: K, props: Props = {}, ...kids: (Node | string)[]) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); fill(e, props, kids); return e; };

/** A row of bricks of which one is chosen. */
export const choose = (label: string, names: (string | Node)[], pick: (i: number) => void, start = 0, look = '') => {
  const all = names.map((n, i) => el('button', { type: 'button', class: 'brick', 'aria-pressed': i === start ? 'true' : 'false', click: () => set(i) }, n));
  const set = (i: number, quiet = false) => { all.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i))); if (!quiet) pick(i); };
  const row = el('div', { class: `row ${look}`.trim(), role: 'group', 'aria-label': label }, ...all);
  return { row, set, all };
};
export const push = (name: string | Node, act: () => void, look = '') => el('button', { type: 'button', class: `brick go ${look}`.trim(), click: act }, name);
export const slide = (label: string, max: number, value: number, move: (v: number) => void, min = 0, step: number | string = 1) => {
  const r = el('input', { type: 'range', min, max, step, value, 'aria-label': label, input: () => move(+r.value) }) as HTMLInputElement;
  return r;
};
/** What is said about the thing just touched. */
export const card = () => el('div', { class: 'card', 'aria-live': 'polite' });

/** Runs a picture only while it can be seen. `t` is seconds. */
export const awake = (host: Element, frame: (t: number, step: number) => void) => {
  let id = 0, last = 0, seen = false;
  const run = (ms: number) => { const t = ms / 1000; frame(t, Math.min(0.05, t - last)); last = t; id = requestAnimationFrame(run); };
  new IntersectionObserver(([x]) => {
    if (x!.isIntersecting === seen) return;
    seen = x!.isIntersecting;
    if (seen) { last = performance.now() / 1000; id = requestAnimationFrame(run); } else cancelAnimationFrame(id);
  }, { rootMargin: '60px' }).observe(host);
};
/** A sharp canvas that follows the width of its place. */
export const plate = (host: HTMLElement, label: string, height: (w: number) => number, resized: () => void) => {
  const canvas = el('canvas', { role: 'img', 'aria-label': label });
  host.append(canvas);
  const g = canvas.getContext('2d')!;
  const p = { canvas, g, w: 0, h: 0 };
  const fit = () => {
    const w = Math.round(host.clientWidth);
    if (!w || w === p.w) return;
    const d = Math.min(2, devicePixelRatio || 1);
    p.w = w; p.h = Math.round(height(w));
    canvas.width = w * d; canvas.height = p.h * d; canvas.style.height = `${p.h}px`;
    g.setTransform(d, 0, 0, d, 0, 0); resized();
  };
  new ResizeObserver(fit).observe(host);
  requestAnimationFrame(fit);
  return p;
};
/** Glides a number from one value to another. */
export const glide = (from: number, to: number, seconds: number, step: (v: number) => void, done?: () => void) => {
  if (still || seconds <= 0) { step(to); done?.(); return () => {}; }
  const t0 = performance.now(); let id = 0;
  const run = (now: number) => { const k = Math.min(1, (now - t0) / 1000 / seconds), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; step(from + (to - from) * e); if (k < 1) id = requestAnimationFrame(run); else done?.(); };
  id = requestAnimationFrame(run);
  return () => cancelAnimationFrame(id);
};
export const later = (seconds: number, act: () => void) => window.setTimeout(act, seconds * 1000);
export const colour = (host: Element, name: string) => getComputedStyle(host).getPropertyValue(name).trim();
/** Digits of a guess: those that agree with the truth are set strong. */
export const digits = (guess: number, truth: string, places = 9) => {
  const g = guess.toFixed(places); let n = 0; while (n < g.length && g[n] === truth[n]) n++;
  return el('span', { class: 'digits num' }, el('b', {}, g.slice(0, n)), g.slice(n));
};
