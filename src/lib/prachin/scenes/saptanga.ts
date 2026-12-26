import { STONES } from '../../../data/prachin/uttar';
import { art, card, el, push, say, two } from '../../dhara/kit';
import { press } from '../tools';
export default (host: HTMLElement) => {
  const pic = art('svg', { viewBox: '0 0 360 262', class: 'arch', role: 'group', 'aria-label': two('सात पत्थरों का तोरण', 'An arch of seven stones') }), told = card(), n = STONES.length, C = [180, 186] as const; let at = 3, fallen = false;
  const p = (r: number, a: number) => `${(C[0] + r * Math.cos(a)).toFixed(1)} ${(C[1] - r * Math.sin(a)).toFixed(1)}`;
  const stones = STONES.map((s, i) => { const a = Math.PI * (1 - i / n), z = Math.PI * (1 - (i + 1) / n), m = (a + z) / 2; return art('g', { class: 'ashlar', ...press(say(s.name), () => { if (!fallen) go(i); }) }, art('path', { d: `M${p(92, a)}L${p(166, a)}A166 166 0 0 1 ${p(166, z)}L${p(92, z)}A92 92 0 0 0 ${p(92, a)}Z` }), art('text', { x: C[0] + 130 * Math.cos(m), y: C[1] - 130 * Math.sin(m) + 4 }, say(s.name))); });
  pic.append(art('path', { class: 'base', d: 'M8 190H94V240H8ZM266 190H352V240H266ZM0 240H360V250H0Z' }), art('path', { class: 'inside', d: 'M168 240V214C168 200 192 200 192 214V240Z' }), art('path', { class: 'inside fire', d: 'M180 196C186 204 188 208 188 213A8 8 0 0 1 172 213C172 208 174 204 180 196Z' }), ...stones);
  const go = (i: number) => { at = i; const s = STONES[i]!; stones.forEach((g, k) => g.classList.toggle('on', k === i)); told.replaceChildren(el('p', { class: 'where num' }, `${i + 1} / ${n}`, el('span', {}, say(s.plain))), el('h3', {}, say(s.name)), el('p', {}, say(s.what)), el('div', { class: 'row' }, pull)); };
  const drop = () => {
    fallen = true; pic.classList.add('fallen'); stones.forEach((g, k) => { const d = k - at, m = Math.PI * (1 - (k + 0.5) / n), y = 130 * Math.sin(m); g.style.transform = `translate(${d * 6}px, ${Math.max(0, y + 26 - Math.abs((k * 7) % 5) * 3)}px) rotate(${d * 13 || 24}deg)`; g.style.transitionDelay = `${k === at ? 0 : 0.35 + Math.abs(d) * 0.09}s`; });
    told.replaceChildren(el('h3', {}, two(`${STONES[at]!.name.hi} गया, तोरण गिर गया`, `Without ${STONES[at]!.name.en} the arch is down`)), el('p', {}, two('सातों एक दूसरे के भार से टिके हैं। एक भी अंग रोगी हो, तो पूरा राज्य रोगी है।', 'The seven are held up by one another’s weight. If one limb is sick, the whole state is sick.')), el('div', { class: 'row' }, push(two('फिर से खड़ा कीजिए', 'Raise it again'), () => { fallen = false; pic.classList.remove('fallen'); stones.forEach((g) => { g.style.transform = ''; g.style.transitionDelay = '0s'; }); go(at); }, 'lead')));
  };
  const pull = push(two('यह पत्थर निकालिए', 'Take this stone out'), drop, 'lead'); host.append(el('div', { class: 'pair' }, pic, told)); go(3);
};
