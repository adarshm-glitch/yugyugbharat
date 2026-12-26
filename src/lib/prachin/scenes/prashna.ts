import { QUESTIONS } from '../../../data/prachin/rajdharma';
import { art, el, push, say, two } from '../../dhara/kit';
export default (host: HTMLElement) => {
  const n = QUESTIONS.length, pic = art('svg', { viewBox: '0 0 240 240', class: 'verdict', role: 'img', 'aria-label': two('राज्य का चक्र', 'The wheel of the kingdom') }), box = el('div', { class: 'card ask', 'aria-live': 'polite' }); let said: (boolean | undefined)[] = [];
  const wedge = (i: number, r0: number, r1: number) => { const a = ((i / n) * 2 - 0.5) * Math.PI + 0.03, z = (((i + 1) / n) * 2 - 0.5) * Math.PI - 0.03, p = (r: number, q: number) => `${(120 + r * Math.cos(q)).toFixed(1)} ${(120 + r * Math.sin(q)).toFixed(1)}`; return `M${p(r0, a)}L${p(r1, a)}A${r1} ${r1} 0 0 1 ${p(r1, z)}L${p(r0, z)}A${r0} ${r0} 0 0 0 ${p(r0, a)}Z`; };
  const parts = QUESTIONS.map((_, i) => art('path', { d: wedge(i, 46, 112), class: 'wedge' })), mid = art('text', { x: 120, y: 130, class: 'middle num' }); pic.append(...parts, art('circle', { cx: 120, cy: 120, r: 38, class: 'hub-disc' }), mid);
  const paint = () => { parts.forEach((p, i) => { p.classList.toggle('yes', said[i] === true); p.classList.toggle('no', said[i] === false); p.classList.toggle('on', i === said.length); }); mid.textContent = said.length < n ? `${said.length + 1}` : `${said.filter(Boolean).length}/${n}`; };
  const ask = () => {
    paint(); if (said.length === n) { end(); return; } const q = QUESTIONS[said.length]!; const answer = (yes: boolean) => () => { said.push(yes); ask(); };
    box.replaceChildren(el('p', { class: 'where num' }, `${said.length + 1} / ${n}`, el('span', {}, say(q.area))), el('p', { class: 'mantra', lang: 'sa' }, q.sa), el('p', { class: 'big' }, say(q.ask)), el('div', { class: 'row' }, push(two('हाँ', 'Yes'), answer(true), 'lead'), push(two('अभी नहीं', 'Not yet'), answer(false))));
  };
  const end = () => {
    const left = QUESTIONS.filter((_, i) => !said[i]).map((q) => say(q.area)), good = n - left.length;
    box.replaceChildren(el('h3', {}, good === n ? two('आपका राज्य कृतयुग जैसा है', 'Your kingdom is like the Krita age') : good >= 8 ? two('प्रजा आपसे प्रसन्न है', 'The people are glad of you') : two('नारद फिर आएँगे', 'Narada will be back')), el('p', {}, left.length ? two(`इन पर काम शेष है: ${left.join(', ')}।`, `Work remains on: ${left.join(', ').toLowerCase()}.`) : two('बारह में से एक भी प्रश्न शेष नहीं।', 'Not one of the twelve is left open.')), el('p', { class: 'mantra', lang: 'sa' }, 'एवं करिष्यामि यथा त्वयोक्तम्'), el('p', { class: 'soft' }, two('युधिष्ठिर का उत्तर: “जैसा आपने कहा, मैं वैसा ही करूँगा।”', 'Yudhishthira’s reply: “I will do just as you have said.”')), el('div', { class: 'row' }, push(two('फिर से', 'Again'), () => { said = []; ask(); }, 'lead')));
  };
  host.append(el('div', { class: 'pair' }, pic, box)); ask();
};
