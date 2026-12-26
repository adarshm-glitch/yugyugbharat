// Opens each chapter of a story page as it comes near.
import { two } from '../dhara/kit';
const scenes = import.meta.glob<{ default: (host: HTMLElement) => void }>(['./scenes/*.ts', '../yatra/scenes/*.ts']);
const open = async (c: HTMLElement) => {
  const host = c.querySelector<HTMLElement>('.stage')!;
  try { (await (scenes[`./scenes/${c.id}.ts`] ?? scenes[`../yatra/scenes/${c.id}.ts`])!()).default(host); host.classList.add('ready'); } catch (e) { console.error(c.id, e); host.replaceChildren(two('यह भाग खुल नहीं सका। पृष्ठ फिर से खोलिए।', 'This part could not open. Please reload the page.')); }
};
const near = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { near.unobserve(x.target); void open(x.target as HTMLElement); } }), { rootMargin: '90% 0px' });
document.querySelectorAll<HTMLElement>('[data-walk] .chapter').forEach((c) => near.observe(c));
