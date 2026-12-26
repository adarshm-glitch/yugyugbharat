import { LIMBS, SHARED } from '../../../data/prachin/rajdharma';
import { art, card, choose, el, say, two } from '../../dhara/kit';
import { press } from '../tools';
/** One figure in four parts. */
const SHAPE: Record<string, string[]> = {
  mukha: ['M130 22C146 22 154 34 153 48C152 64 143 76 130 76C117 76 108 64 107 48C106 34 114 22 130 22ZM122 74H138V86H122Z', 'M112 24C114 10 122 6 130 2C138 6 146 10 148 24C140 18 120 18 112 24Z'],
  bahu: ['M104 88C116 84 144 84 156 88C176 92 186 104 194 122L214 158C218 166 206 174 200 166L176 130L168 116L164 178H96L92 116L84 130L60 166C54 174 42 166 46 158L66 122C74 104 84 92 104 88Z'],
  uru: ['M95 182H165C172 206 176 236 174 266C160 272 146 270 130 266C114 270 100 272 86 266C84 236 88 206 95 182Z', 'M130 184V264M117 184L107 267M143 184L153 267'],
  pada: ['M103 275H122C122 290 120 304 121 316L124 328C124 334 100 334 89 331C87 325 97 322 103 316C104 302 102 288 103 275ZM157 275H138C138 290 140 304 139 316L136 328C136 334 160 334 171 331C173 325 163 322 157 316C156 302 158 288 157 275Z'],
};
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '0 0 260 344', class: 'purusha', role: 'group', 'aria-label': two('एक पुरुष, चार अंग', 'One Person, four limbs') }), told = card(), seen = new Set<string>();
  const rays = art('path', { class: 'rays', d: Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2, r = i % 2 ? 128 : 118; return `M${(130 + 104 * Math.cos(a)).toFixed(1)} ${(168 + 104 * 1.28 * Math.sin(a)).toFixed(1)}L${(130 + r * Math.cos(a)).toFixed(1)} ${(168 + r * 1.28 * Math.sin(a)).toFixed(1)}`; }).join('') });
  const parts = LIMBS.map((l, i) => art('g', { class: 'limb', ...press(say(l.name), () => row.set(i)) }, ...SHAPE[l.id]!.map((d) => art('path', { d })))); pic.append(rays, ...parts);
  const show = (i: number) => { const l = LIMBS[i]!; seen.add(l.id); parts.forEach((p, k) => { p.classList.toggle('on', k === i); p.classList.toggle('seen', seen.has(LIMBS[k]!.id)); }); pic.classList.toggle('whole', seen.size === 4); told.replaceChildren(el('p', { class: 'where' }, say(l.gives), el('span', {}, say(l.limb))), el('h3', {}, say(l.name)), el('p', {}, say(l.what)), el('p', { class: 'soft' }, say(l.from))); };
  const row = choose(two('चार वर्ण', 'Four varnas'), LIMBS.map((l) => say(l.name)), show, 0, 'chips');
  const all = card(), pick = (i: number) => { const s = SHARED[i]!; all.replaceChildren(el('p', { class: 'mantra', lang: 'sa' }, s.sa), el('p', {}, say(s.what)), el('p', { class: 'soft' }, say(s.from))); }, more = choose(two('सबके लिए', 'For all'), SHARED.map((s) => say(s.name)), pick, 0, 'chips');
  host.append(el('div', { class: 'pair' }, pic, el('div', {}, row.row, told)), el('div', { class: 'for-all' }, more.row, all)); show(0); pick(0);
};
