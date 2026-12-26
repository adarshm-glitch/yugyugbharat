import { el, say, two } from '../../dhara/kit';
import { goals } from '../goals';
export default (host: HTMLElement) => {
  host.append(el('div', { class: 'works goals' }, ...goals().map((g) => el('article', {}, el('h3', {}, say(g.name)), el('b', { class: 'num' }, g.shown ? `${g.shown}%` : g.year),
    ...(g.shown ? [el('div', { class: 'meter', role: 'img', 'aria-label': `${g.shown}%` }, el('i', { style: `width:${Math.max(0.6, Math.min(100, g.pct!))}%` }))] : g.step ? [el('div', { class: 'five', role: 'img', 'aria-label': two(`पाँच में से चरण ${g.step}`, `Stage ${g.step} of 5`) }, ...[1, 2, 3, 4, 5].map((k) => el('i', { class: k < g.step! ? 'done' : k === g.step ? 'now' : '' })))] : [el('div', { class: 'meter' })]),
    el('p', { class: 'soft num' }, two(`लक्ष्य ${g.year}`, `Target ${g.year}`), g.line ? `: ${g.line}` : '')))),
    el('p', { class: 'soft keys' }, ...([['done', 'हो चुका', 'Done'], ['now', 'अभी यहाँ', 'Now'], ['', 'शेष', 'Still to come']] as const).map(([c, h, e]) => el('span', {}, el('i', { class: `cell-key ${c}` }), two(h, e)))));
};
