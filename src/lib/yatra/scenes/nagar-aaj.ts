import { STAGES } from '../../../data/yatra/prayag';
import type { Both } from '../../i18n';
import { el, say, two } from '../../dhara/kit';
interface Work { name: Both; stage: number; pct?: number; what?: Both; url?: string }
/** Each work with its stage as five steps: done ones filled, the present one marked, the rest empty. */
export default (host: HTMLElement) => {
  const list = (JSON.parse(document.querySelector<HTMLElement>('[data-walk]')?.dataset.live ?? '{}') as { works?: Work[] }).works ?? [];
  host.append(el('div', { class: 'works' }, ...list.map((w) => el('article', {}, el('h3', {}, say(w.name)), ...(w.pct !== undefined && w.stage < 5 ? [el('b', { class: 'num' }, `${w.pct}%`)] : w.stage === 5 ? [el('b', {}, two('चालू', 'Open'))] : []),
    el('div', { class: 'five', role: 'img', 'aria-label': say(STAGES[w.stage - 1]!) }, ...STAGES.map((_, i) => el('i', { class: i + 1 < w.stage || w.stage === 5 ? 'done' : i + 1 === w.stage ? 'now' : '' }))), el('p', { class: 'soft' }, `${say(STAGES[w.stage - 1]!)}${w.what && w.stage < 5 ? `: ${say(w.what)}` : ''}`)))),
    el('p', { class: 'soft keys' }, ...([['done', 'हो चुका', 'Done'], ['now', 'अभी यहाँ', 'Now'], ['', 'शेष', 'Still to come']] as const).map(([c, h, e]) => el('span', {}, el('i', { class: `cell-key ${c}` }), two(h, e)))));
};
