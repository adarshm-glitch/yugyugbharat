import { WISHES } from '../../../data/prachin/rajdharma';
import { art, card, el, later, push, say, still, two } from '../../dhara/kit';
import { tiles } from '../tools';
export default (host: HTMLElement) => {
  const told = card(), seen = new Set<number>();
  const show = (i: number) => {
    const w = WISHES[i]!; seen.add(i); host.classList.toggle('whole', seen.size === WISHES.length);
    told.replaceChildren(el('p', { class: 'where num' }, `${seen.size} / ${WISHES.length}`), el('p', { class: 'mantra', lang: 'sa' }, w.sa), el('p', { class: 'big' }, say(w.what)), seen.size === WISHES.length ? el('p', { class: 'soft' }, two('सब दीप जल गए। यही वैदिक ऋषि का राष्ट्र है।', 'All the lamps are lit. This is the nation the Vedic seer prayed for.')) : '');
  };
  const short = [['विद्या', 'Learning'], ['शौर्य', 'Courage'], ['गाय', 'The cow'], ['बैल', 'The ox'], ['अश्व', 'The horse'], ['स्त्री', 'Women'], ['युवा', 'Youth'], ['वर्षा', 'Rain'], ['अन्न', 'Harvest'], ['योगक्षेम', 'Well-being']];
  const t = tiles(two('दस प्रार्थनाएँ', 'Ten prayers'), WISHES.map((w, i) => ({ name: { hi: short[i]![0]!, en: short[i]![1]! }, sign: w.sign })), show); t.grid.classList.add('five');
  let run = 0; const all = push(two('एक-एक कर जलाइए', 'Light them in turn'), () => { clearTimeout(run); let i = 0; const next = () => { t.set(i); if (++i < WISHES.length) run = later(still ? 0.05 : 1.5, next); }; next(); }, 'lead');
  host.append(el('div', { class: 'pair' }, t.grid, el('div', {}, told, el('div', { class: 'row' }, all)))); t.set(0); void art;
};
