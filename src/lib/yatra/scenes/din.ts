import { DAYS, FIVE, FOLK } from '../../../data/yatra/sutra';
import { art, card, choose, el, glide, push, say, slide, two } from '../../dhara/kit';
import { sign } from '../kit';
/** Five homes, one for each era, on a ground line at y=196 of a field 360 by 220. */
const HOMES = [
  'M60 196V150C60 128 92 112 118 112S176 128 176 150V196ZM104 196V160A14 14 0 0 1 132 160V196ZM52 152C60 120 90 100 118 98S176 120 184 152C160 136 76 136 52 152ZM214 196V168H290V196ZM206 170L252 142L298 170ZM240 196V178H262V196Z',
  'M40 196V132H200V196ZM52 132V120H64V132ZM84 132V120H96V132ZM116 132V120H128V132ZM148 132V120H160V132ZM180 132V120H192V132ZM106 196V164A14 16 0 0 1 134 164V196ZM240 196V120C240 86 256 66 268 50C280 66 296 86 296 120V196ZM266 50V34H270V50ZM258 196V170A10 12 0 0 1 278 170V196Z',
  'M36 196V146H196V196ZM26 148L60 110H172L206 148ZM56 196V160H78V196ZM104 184V160H128V184ZM154 184V160H176V184ZM232 196V70H246V196ZM228 72L239 54L250 72ZM262 196V140H330V196ZM254 142L276 118H316L338 142ZM286 196V160H306V196Z',
  'M40 196V96H170V196ZM54 112H76V130H54ZM94 112H116V130H94ZM134 112H156V130H134ZM54 150H76V168H54ZM94 196V150H116V196ZM134 150H156V168H134ZM120 96V84H160V96ZM216 196V60H221V196ZM204 70H233V74H204ZM204 84H233V88H204ZM250 196V150H330V196ZM246 150V144H334V150ZM280 196V166H300V196Z',
  'M30 196V116H150V196ZM22 118L40 92H158L150 118ZM44 130H70V152H44ZM88 196V146H110V196ZM124 130H142V152H124ZM182 196V40H238V196ZM190 52H200V62H190ZM206 52H216V62H206ZM222 52H232V62H222ZM190 76H200V86H190ZM206 76H216V86H206ZM222 76H232V86H222ZM190 100H200V110H190ZM206 100H216V110H206ZM222 100H232V110H222ZM190 124H200V134H190ZM206 124H216V134H206ZM222 124H232V134H222ZM286 196V92H290V196ZM288 92L262 74L265 70L288 88L291 58L295 58L292 90L318 104L315 108Z',
];
const TIMES = [two('प्रातः', 'Morning'), two('मध्याह्न', 'Noon'), two('संध्या', 'Evening')];
export default (host: HTMLElement) => {
  const told = card(), sky = art('svg', { viewBox: '0 0 360 220', class: 'day', role: 'img', 'aria-label': two('एक दिन का आकाश', 'The sky of one day') }), sun = art('g', { class: 'orb' }, art('circle', { r: 30, class: 'glow' }), art('circle', { r: 15, class: 'disc' })), home = art('path', { class: 'home', 'fill-rule': 'evenodd' }); let who = 0, era = 0, hour = 0, stop = () => {};
  sky.append(sun, art('path', { class: 'back', d: 'M0 178C60 158 110 168 170 160S300 150 360 166V220H0Z' }), home, art('path', { class: 'soil', d: 'M0 194C80 190 260 198 360 192V220H0Z' }));
  const light = (v: number) => { const k = v / 100, a = Math.PI * (1 - k); sun.setAttribute('transform', `translate(${(180 + 158 * Math.cos(a)).toFixed(1)} ${(186 - 152 * Math.sin(a)).toFixed(1)})`); sky.style.setProperty('--noon', `${(100 * Math.sin(Math.PI * k)).toFixed(0)}%`); sky.classList.toggle('late', v > 88); const h = v < 34 ? 0 : v < 67 ? 1 : 2; if (h !== hour) { hour = h; tell(); } };
  const tell = () => { const d = DAYS[who]![era]!; told.replaceChildren(el('p', { class: 'where' }, TIMES[hour]!, el('span', {}, say(FIVE[era]!))), el('h3', {}, say(d.who)), el('p', { class: 'big' }, say(d.at[hour]!))); home.setAttribute('d', HOMES[era]!); };
  const bar = slide(two('दिन का समय', 'Time of day'), 100, 14, (v) => { stop(); light(v); }), people = choose(two('किसका दिन', 'Whose day'), FOLK.map((f) => { const s = el('span', { class: 'who' }, sign(f.sign), say(f.name)); return s; }), (i) => { who = i; tell(); }, 0), times = choose(two('कौन सा युग', 'Which era'), FIVE.map((f) => say(f)), (i) => { era = i; tell(); }, 0, 'chips');
  const go = push(two('दिन बिताइए', 'Spend the day'), () => { stop(); stop = glide(2, 98, 13, (v) => { bar.value = String(v); light(v); }); }, 'lead');
  host.append(el('div', { class: 'pair' }, el('div', {}, sky, el('div', { class: 'steps' }, bar)), el('div', {}, people.row, times.row, told, el('div', { class: 'row' }, go)))); light(14); tell();
};
