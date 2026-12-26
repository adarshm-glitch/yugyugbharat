import { GUILDS, OFFICES, WAGES } from '../../../data/prachin/uttar';
import { card, choose, count, el, say, slide, two } from '../../dhara/kit';
import { pager, tiles } from '../tools';
export default (host: HTMLElement) => {
  const place = el('div', {});
  const wages = () => {
    let at = 0; const coins = el('div', { class: 'panas', 'aria-hidden': 'true' }), told = card(), n = WAGES.length;
    const go = (i: number) => { at = Math.max(0, Math.min(n - 1, i)); bar.value = String(at); const w = WAGES[at]!, whole = Math.floor(w.pay / 500); coins.replaceChildren(...Array.from({ length: Math.max(1, whole) }, () => el('i', whole ? {} : { style: `--part:${w.pay / 500}` }))); told.replaceChildren(el('p', { class: 'huge num' }, count(w.pay), el('small', {}, two(' पण प्रतिवर्ष', ' panas a year'))), el('p', { class: 'big' }, say(w.who))); };
    const bar = slide(two('पद', 'Post'), n - 1, 0, go), [back, on] = pager((d) => go(at + d)); place.replaceChildren(el('div', { class: 'pair' }, el('div', {}, coins, el('p', { class: 'soft' }, two('एक चक्र 500 पण का है। पण चाँदी की मुद्रा थी।', 'Each disc is 500 panas. The pana was a silver coin.'))), el('div', {}, told, el('div', { class: 'steps' }, back, bar, on)))); go(0);
  };
  const offices = () => { const told = card(), t = tiles(two('विभाग', 'Departments'), OFFICES, (i) => told.replaceChildren(el('h3', {}, two(`${OFFICES[i]!.title.hi}-अध्यक्ष`, `The ${OFFICES[i]!.title.en}-adhyaksha`)), el('p', {}, say(OFFICES[i]!.what)), el('p', { class: 'soft' }, two('अर्थशास्त्र का दूसरा अधिकरण ऐसे लगभग तीस विभागों का विधान करता है।', 'The second book of the Arthashastra lays down about thirty such departments.')))); place.replaceChildren(el('div', { class: 'pair' }, t.grid, told)); t.set(0); };
  const guilds = () => place.replaceChildren(el('div', { class: 'names wide' }, ...GUILDS.map((g) => el('p', {}, el('b', {}, say(g.name)), el('em', { class: 'num' }, two(`${g.when} ई.`, `${g.when} CE`)), el('span', {}, say(g.what))))), el('p', { class: 'soft' }, two('श्रेणी एक साथ संघ, न्यायालय और कोष थी। दोनों लेख गुप्तकाल के हैं और आज भी पढ़े जा सकते हैं।', 'A guild was union, court and bank at once. Both inscriptions are of the Gupta age and can be read to this day.')));
  const tabs = choose(two('क्या देखें', 'What to see'), [two('किसका कितना वेतन', 'Who earned what'), two('राज्य के विभाग', 'Departments of state'), two('श्रेणियाँ', 'Guilds')], (i) => [wages, offices, guilds][i]!()); host.append(tabs.row, place); wages();
};
