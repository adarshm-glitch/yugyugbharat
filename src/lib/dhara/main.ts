// The walk through "सनातन धारा": opens each chapter as it comes near, follows the day, lights the bricks of the altar.
import { hindi, later, still, two } from './kit';
import { sound, type Air } from './sound';

const scenes: Record<string, () => Promise<{ default: (host: HTMLElement) => void | Promise<void> }>> = {
  kaal: () => import('./scenes/kaal'), rig: () => import('./scenes/rig'), shruti: () => import('./scenes/shruti'), vriksha: () => import('./scenes/vriksha'), ganit: () => import('./scenes/ganit'), sanskar: () => import('./scenes/sanskar'),
  ritu: () => import('./scenes/ritu'), mandir: () => import('./scenes/mandir'), tirth: () => import('./scenes/tirth'), bhakti: () => import('./scenes/bhakti'), paar: () => import('./scenes/paar'), lipi: () => import('./scenes/lipi'),
};
const all = [...document.querySelectorAll<HTMLElement>('.chapter')], page = document.querySelector<HTMLElement>('.dhara')!, dock = document.querySelector<HTMLElement>('.dock')!, end = document.querySelector<HTMLElement>('.finish')!;
const opened = new Set<string>();
const open = async (c: HTMLElement) => {
  const id = c.id; if (opened.has(id)) return; opened.add(id);
  const host = c.querySelector<HTMLElement>('.stage')!;
  try { await (await scenes[id]!()).default(host); host.classList.add('ready'); } catch (e) { opened.delete(id); console.error(id, e); host.replaceChildren(two('यह भाग खुल नहीं सका। पृष्ठ फिर से खोलिए।', 'This part could not open. Please reload the page.')); }
};
const near = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { near.unobserve(x.target); void open(x.target as HTMLElement); } }), { rootMargin: '90% 0px' });
all.forEach((c) => near.observe(c));

// ---- bricks already visited, remembered in this browser only
const KEY = 'dhara'; const lit = new Set<number>();
try { (JSON.parse(localStorage.getItem(KEY) ?? '[]') as number[]).forEach((i) => i >= 0 && i < 12 && lit.add(i)); } catch { /* nothing kept */ }
const show = () => {
  document.querySelectorAll('.altar [data-brick]').forEach((b) => b.classList.toggle('lit', lit.has(+(b as SVGElement).dataset.brick!)));
  dock.querySelector('.done')!.textContent = `${lit.size}/12`; dock.querySelectorAll('.course i').forEach((b, i) => b.classList.toggle('lit', lit.has(i))); end.classList.toggle('whole', lit.size === 12);
  const left = end.querySelector<HTMLElement>('.left')!; left.textContent = lit.size === 12 ? '' : two(`${12 - lit.size} ${12 - lit.size > 1 ? 'ईंटें' : 'ईंट'} अभी शेष हैं। छूकर वहीं पहुँचिए।`.replace('ईंट अभी शेष हैं', 'ईंट अभी शेष है'), `${12 - lit.size} ${12 - lit.size > 1 ? 'bricks' : 'brick'} still dark. Touch one to go there.`);
};
const light = (i: number) => { if (lit.has(i)) return; lit.add(i); sound.note(i, 0.4); try { localStorage.setItem(KEY, JSON.stringify([...lit])); } catch { /* not kept */ } show(); };
show();

// ---- where on the page we are
let here = -2, wait = 0; const now = dock.querySelector<HTMLElement>('.now')!, course = [...dock.querySelectorAll('.course i')];
const name = (i: number, text: string) => { now.textContent = text; course.forEach((b, k) => b.classList.toggle('here', k === i)); };
const watch = new IntersectionObserver((list) => {
  for (const x of list) {
    if (!x.isIntersecting) continue; const i = x.target === end ? 12 : all.indexOf(x.target as HTMLElement); if (i === here) continue; here = i; clearTimeout(wait);
    if (i === 12) { sound.place('birds'); name(12, end.dataset.name!); continue; } if (i < 0) { sound.place('night'); continue; }
    const c = all[i]!; name(i, c.querySelector('h2')!.textContent!); sound.place((c.querySelector<HTMLElement>('.stage')!.dataset.air ?? c.dataset.air) as Air); wait = later(1.6, () => light(i));
  }
}, { rootMargin: '-48% 0px -48% 0px' });
[...all, end, document.querySelector('.opening')!].forEach((c) => watch.observe(c));

// ---- sound
const button = dock.querySelector<HTMLButtonElement>('.sound')!;
sound.listen((on) => { button.setAttribute('aria-pressed', String(on)); page.classList.toggle('sounding', on); });
const hint = dock.querySelector<HTMLElement>('.hint')!; let told = false, gone = 0;
const tell = (text: string) => { hint.textContent = text; hint.classList.add('shown'); clearTimeout(gone); gone = window.setTimeout(() => hint.classList.remove('shown'), 6500); };
sound.listen((on) => {
  if (!on) hint.classList.remove('shown');
  else if (!told && matchMedia('(pointer: coarse)').matches) { told = true; tell(two('ध्वनि चल रही है। सुनाई न दे तो फ़ोन की ध्वनि बढ़ाइए।', 'Sound is on. If you hear nothing, turn up your phone’s volume.')); }
});
sound.ifStuck(() => tell(two('फ़ोन ने ध्वनि रोक दी है। घंटी को एक बार फिर छुइए।', 'Your phone held the sound back. Touch the bell once more.')));
button.addEventListener('click', () => { if (sound.on) sound.stop(); else void sound.start(); });
document.querySelector('.with')!.addEventListener('click', () => { void sound.start().then(() => sound.conch()); });
document.querySelectorAll<HTMLElement>('.svara').forEach((b, i) => b.addEventListener('click', () => { const ring = () => { sound.note(i, 0.6); sound.note(i + 12, 0.18, 0.02); }; if (sound.on) ring(); else void sound.start().then(ring); b.classList.remove('rung'); void b.offsetWidth; b.classList.add('rung'); }));

// ---- the altar as a map
const sheet = document.querySelector<HTMLDialogElement>('.plan')!;
dock.querySelector('.see')!.addEventListener('click', () => sheet.showModal());
sheet.addEventListener('click', (e) => { if (e.target === sheet || (e.target as Element).closest('a, .close')) sheet.close(); });
document.querySelectorAll<SVGSVGElement>('.altar').forEach((a) => {
  const said = a.parentElement!.querySelector<HTMLElement>('.said');
  a.querySelectorAll<SVGAElement>('[data-brick]').forEach((b) => { const i = +b.dataset.brick!; for (const ev of ['pointerenter', 'focus'] as const) b.addEventListener(ev, () => { if (said) said.textContent = b.getAttribute('aria-label'); if (ev === 'pointerenter') sound.note(i, 0.3); }); });
});

// ---- the sun and moon between the hours move with the scroll
const bands = [...document.querySelectorAll<HTMLElement>('.sandhya')];
if (!still && bands.length) {
  let due = false; const move = () => { due = false; const h = innerHeight; for (const b of bands) { const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > h) continue; b.style.setProperty('--p', Math.max(0, Math.min(1, (h - r.top) / (h + r.height))).toFixed(3)); } };
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(move); } }, { passive: true }); move();
}

// ---- the end: the falcon rises
const fly = end.querySelector<HTMLButtonElement>('.fly')!;
fly.addEventListener('click', () => {
  end.classList.remove('flying'); void end.offsetWidth; end.classList.add('flying'); fly.disabled = true;
  const go = () => { for (let i = 0; i < 13; i++) sound.note(i, 0.4, i * 0.21); sound.bell(0.4, 2.8); sound.conch(); }; if (sound.on) go(); else void sound.start().then(go);
  later(still ? 0.2 : 7, () => { fly.disabled = false; });
});
void hindi;
