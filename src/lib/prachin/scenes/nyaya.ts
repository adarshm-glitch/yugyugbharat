import { COURTS, WAR } from '../../../data/prachin/rajdharma';
import { art, card, choose, el, say, two } from '../../dhara/kit';
import { pager, press } from '../tools';
export default (host: HTMLElement) => {
  const place = el('div', {}), n = COURTS.length;
  const stairs = () => {
    let at = 0; const told = card(), pic = art('svg', { viewBox: '0 0 360 268', class: 'stairs', role: 'group', 'aria-label': two('न्याय की पाँच सीढ़ियाँ', 'Five steps of justice') });
    const steps = COURTS.map((c, i) => { const x = 6 + i * 64, y = 206 - i * 34; return art('g', { class: 'step', ...press(say(c.name), () => go(i)) }, art('rect', { x, y, width: 354 - x, height: 262 - y, class: 'slab' }), art('text', { x: x + 32, y: y + 21, class: 'on-step' }, say(c.name))); });
    const lamp = art('g', { class: 'flame-lamp' }, art('circle', { r: 15, class: 'glow' }), art('path', { d: 'M0 -13C5 -6 7 -2 7 3A7 7 0 0 1 -7 3C-7 -2 -5 -6 0 -13Z' }));
    pic.append(...steps, lamp, art('text', { x: 336, y: 26, class: 'above' }, two('धर्म', 'Dharma')), art('path', { class: 'halo-line', d: 'M296 36H354' }));
    const go = (i: number) => { at = Math.max(0, Math.min(n - 1, i)); const c = COURTS[at]!; steps.forEach((s, k) => { s.classList.toggle('on', k === at); s.classList.toggle('done', k < at); }); lamp.style.transform = `translate(${38 + at * 64}px, ${190 - at * 34}px)`; told.replaceChildren(el('p', { class: 'where num' }, `${at + 1} / ${n}`), el('h3', {}, say(c.name)), el('p', {}, say(c.what)), el('p', { class: 'soft' }, at < n - 1 ? two('संतोष न हो तो अगली सीढ़ी।', 'If you are not content, the next step.') : two('कोई भी सीढ़ी न्याय से ऊँची नहीं।', 'No step stands higher than justice.'))); };
    place.replaceChildren(el('div', { class: 'pair' }, pic, el('div', {}, told, el('div', { class: 'row' }, ...pager((d) => go(at + d)))))); go(0);
  };
  const war = () => place.replaceChildren(el('div', { class: 'names wide' }, ...WAR.map((w) => el('p', {}, el('b', { lang: 'sa' }, w.sa), el('span', {}, say(w.what))))), el('p', { class: 'soft' }, two('मनुस्मृति 7.90-93। युद्ध में भी धर्म।', 'Manusmriti 7.90-93. Dharma holds even in war.')));
  const tabs = choose(two('क्या देखें', 'What to see'), [two('पाँच न्यायालय', 'Five courts'), two('धर्मयुद्ध के नियम', 'Rules of a just war')], (i) => (i ? war : stairs)()); host.append(tabs.row, place); stairs();
};
