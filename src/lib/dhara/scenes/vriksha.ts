import { TREE } from '../../../data/dhara/lists';
import { b } from '../../../data/dhara/chapters';
import { art, card, el, later, say, still, two } from '../kit';
import { sound } from '../sound';

const GROUPS = { veda: b('मूल: चार वेद', 'The roots: four Vedas'), layer: b('तना: वेद के तीन स्तर', 'The trunk: three layers of the Veda'), anga: b('छह वेदांग: वेद के अंग', 'Six Vedangas, the limbs of the Veda'), upa: b('चार उपवेद: जीवन की विद्याएँ', 'Four Upavedas, the working arts'), darshan: b('छह दर्शन: देखने की छह दृष्टियाँ', 'Six Darshanas, six ways of seeing') };
/** Where each leaf hangs, in a picture 360 wide and 632 high. */
const SEAT: Record<keyof typeof TREE, [number, number][]> = {
  veda: [[46, 42], [135, 24], [225, 24], [314, 42]],
  layer: [[180, 158], [180, 212], [180, 266]],
  anga: [[45, 250], [45, 318], [132, 352], [45, 386], [132, 420], [45, 454]],
  upa: [[315, 250], [315, 318], [228, 352], [315, 386]],
  darshan: [[62, 528], [180, 512], [298, 528], [62, 594], [180, 578], [298, 594]],
};
const LEAF = 'M0 -21C18 -27 42 -20 42 -3C42 12 15 15 0 31C-15 15 -42 12 -42 -3C-42 -20 -18 -27 0 -21Z';
export default (host: HTMLElement) => {
  const told = card(), pic = art('svg', { viewBox: '0 0 360 632', class: 'tree', role: 'group', 'aria-label': two('ज्ञान का उल्टा वृक्ष', 'The upside-down tree of knowledge') });
  const wood = art('g', { class: 'wood' }), leaves = art('g'); pic.append(wood, leaves);
  const way: Record<string, SVGPathElement[]> = {};
  const grow = (d: string, wide: number, wait: number) => { const q = art('path', { d, 'stroke-width': wide, pathLength: 1, style: `--wait:${wait}s` }); wood.append(q); return q; };
  const roots = SEAT.veda.map(([x, y], i) => grow(`M${x} ${y + 14}C${x} 92 180 78 180 132`, 7, i * 0.12));
  const trunk = grow('M180 128C174 190 186 240 180 300', 13, 0.6), low = grow('M180 296C180 380 180 420 180 486', 7, 1);
  const all = [...roots, trunk];
  const flat = (Object.keys(TREE) as (keyof typeof TREE)[]).flatMap((g) => TREE[g].map((leaf, i) => ({ g, leaf, at: SEAT[g][i]! })));
  let chosen: SVGGElement | undefined;
  flat.forEach(({ g, leaf, at: [x, y] }, n) => {
    if (g === 'veda') way[leaf.id] = [roots[n]!];
    else if (g === 'layer') way[leaf.id] = [...all];
    else if (g === 'darshan') way[leaf.id] = [...all, low, grow(`M180 478C180 ${y - 30} ${x} ${y - 50} ${x} ${y - 20}`, 3.4, 1.4)];
    else way[leaf.id] = [...all, grow(`M180 ${g === 'anga' ? 236 : 240}C${(180 + x) / 2} 232 ${x} ${y - 70} ${x} ${y - 20}`, 3.4, 1.1)];
    const node = art('g', { class: `leaf ${g}`, transform: `translate(${x} ${y})`, role: 'button', tabindex: 0, 'aria-label': say(leaf.name) }, art('g', { style: `--wait:${0.4 + n * 0.07}s;--sway:${(n % 5) * 0.7}s` }, art('path', { d: LEAF, transform: say(leaf.name).length > 11 ? 'scale(1.04 1)' : '' }), art('text', { y: 1, 'text-anchor': 'middle', textLength: say(leaf.name).length > 12 ? 76 : undefined, lengthAdjust: 'spacingAndGlyphs' }, say(leaf.name))));
    const touch = () => {
      chosen?.classList.remove('on'); node.classList.add('on'); chosen = node;
      wood.querySelectorAll('.lit').forEach((q) => q.classList.remove('lit')); way[leaf.id]!.forEach((q, i) => later(still ? 0 : i * 0.05, () => { if (chosen === node) q.classList.add('lit'); }));
      told.replaceChildren(el('p', { class: 'soft' }, say(GROUPS[g])), el('h3', {}, say(leaf.name)), el('p', {}, say(leaf.what))); sound.note(n % 12 + (n > 11 ? 12 : 0), 0.45);
    };
    node.addEventListener('click', touch);
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); touch(); } });
    leaves.append(node); if (leaf.id === 'upanishad') touch();
  });
  host.append(el('div', { class: 'pair' }, pic, told));
  const seen = new IntersectionObserver(([x]) => { if (x!.isIntersecting) { pic.classList.add('grown'); seen.disconnect(); } }, { threshold: 0.12 }); seen.observe(pic);
};
