import { b } from '../../../data/dhara/chapters';
import { art, choose, count, digits, el, glide, push, say, slide, two } from '../kit';
import { sound } from '../sound';

const verse = (text: string, from: string, means: string) => el('div', { class: 'shloka' }, el('p', { class: 'mantra', lang: 'sa' }, text), el('p', { class: 'soft' }, `${from}: ${means}`));
const head = (who: string, what: string) => el('div', {}, el('h3', {}, who), el('p', {}, what));

const root = () => {
  const terms = [[1, '1'], [1 / 3, '+ 1/3'], [1 / 12, '+ 1/(3·4)'], [-1 / 408, '− 1/(3·4·34)']] as const;
  let n = 4; const line = el('p', { class: 'big' }), side = 104, pic = art('svg', { viewBox: '0 0 360 170', class: 'figure', 'aria-hidden': 'true' });
  const rope = art('path', { class: 'rope' }), told = el('p', { class: 'soft', 'aria-live': 'polite' });
  pic.append(art('path', { class: 'bricks', d: `M30 26h${side}v${side}h-${side}z` }), art('path', { class: 'thin', d: `M30 26L${30 + side} ${26 + side}` }), art('path', { class: 'thin', d: `M190 ${26 + side}H${190 + side * 1.4142}` }), rope, art('text', { x: 22 + side / 2, y: 18 }, '1'), art('text', { x: 12, y: 90 }, '1'));
  const set = (k: number) => {
    n = k; const v = terms.slice(0, n).reduce((s, t) => s + t[0], 0);
    line.replaceChildren(digits(v, '1.414213562', 7)); rope.setAttribute('d', `M190 ${26 + side}H${190 + side * v}`);
    told.textContent = n === 4 ? two('पाँच दशमलव तक ठीक। आज का मान: 1.4142136', 'Right to five decimals. Today’s value: 1.4142136') : two('पट्टिकाएँ दबाकर पद जोड़ते जाइए।', 'Add one term after another.');
    row.set(k - 1, true);
  };
  const row = choose(two('पद जोड़िए', 'Add the terms'), terms.map((t) => t[1]), (i) => { set(i + 1); sound.note(i * 2 + 1); }, 3, 'num');
  const box = el('div', {}, head(two('बौधायन: √2', 'Baudhayana: √2'), two('वर्ग वेदी को दुगुना करना हो तो कर्ण चाहिए। रस्सी से नापा गया सूत्र:', 'To double a square altar you need its diagonal. The rule, measured with a rope:')), pic, row.row, line, told, verse('प्रमाणं तृतीयेन वर्धयेत्तच्च चतुर्थेनात्मचतुस्त्रिंशोनेन', two('बौधायन शुल्बसूत्र 1.61', 'Baudhayana Shulba Sutra 1.61'), two('नाप को उसके तिहाई से बढ़ाओ, फिर उस तिहाई के चौथाई से, और उसमें से चौंतीसवाँ भाग घटाओ।', 'increase the measure by its third, then by a quarter of that third, less its thirty-fourth part.')));
  set(4); return box;
};
const metre = () => {
  let beat: number[] = [0, 1, 1]; const shown = el('div', { class: 'beats', 'aria-live': 'polite' }), hill = art('svg', { viewBox: '0 0 360 190', class: 'figure hill', 'aria-hidden': 'true' }), told = el('p', {});
  const pick = (n: number, k: number) => { let c = 1; for (let i = 0; i < k; i++) c = (c * (n - i)) / (i + 1); return Math.round(c); };
  const set = () => {
    const n = beat.length, heavy = beat.filter(Boolean).length, code = beat.reduce((s, x, i) => s + (x ? 0 : 2 ** i), 0);
    shown.replaceChildren(...beat.map((x) => el('i', { class: x ? 'guru' : 'laghu' }, x ? 'ऽ' : '।')));
    hill.replaceChildren(); for (let r = 0; r <= 6; r++) for (let k = 0; k <= r; k++) { const x = 180 + (k - r / 2) * 50, y = 18 + r * 26, on = r === n && k === heavy; hill.append(art('rect', { x: x - 24, y: y - 12, width: 48, height: 24, class: on ? 'on' : r === n ? 'near' : '' }), art('text', { x, y: y + 5, class: on ? 'on' : '' }, String(pick(r, k)))); }
    told.textContent = n ? two(`${n} अक्षर: ${count(2 ** n)} संभव लय। इनमें ${heavy} गुरु वाली ${count(pick(n, heavy))}। यह लय क्रम में ${count(code + 1)} पर है।`, `${n} syllables: ${count(2 ** n)} possible rhythms, ${count(pick(n, heavy))} of them with ${heavy} heavy. This one is number ${count(code + 1)} in the list.`) : two('लघु और गुरु दबाकर लय बनाइए।', 'Tap light and heavy to make a rhythm.');
  };
  const add = (x: number) => { beat = beat.length >= 6 ? [x] : [...beat, x]; sound.drum(!!x); set(); };
  const play = () => { let t = 0; beat.forEach((x) => { sound.drum(!!x, 0.6, t); t += x ? 0.44 : 0.22; }); };
  const box = el('div', {}, head(two('पिंगल: लघु और गुरु', 'Pingala: light and heavy'), two('प्रत्येक अक्षर लघु है अथवा गुरु। दो चिह्नों से सब छंद गिने गए, जैसे आज संगणक 0 और 1 से गिनता है।', 'Every syllable is light or heavy. With two signs he counted every metre, as a computer now counts with 0 and 1.')), el('div', { class: 'row' }, push(two('। लघु', '। light'), () => add(0)), push(two('ऽ गुरु', 'ऽ heavy'), () => add(1)), push(two('बजाइए', 'Play'), play), push('×', () => { beat = []; set(); }, 'sq')), shown, told, hill, el('p', { class: 'soft' }, two('नीचे की आकृति मेरुप्रस्तार है। प्रत्येक ईंट अपने ऊपर की दो ईंटों का योग है। विस्तार से हलायुध की टीका में, दसवीं शताब्दी।', 'The figure is Meru-prastara, Mount Meru laid out: each brick is the sum of the two above it. Set out in full by Halayudha, tenth century.')));
  box.querySelector<HTMLElement>('button.sq')!.setAttribute('aria-label', two('मिटाइए', 'Clear')); set(); return box;
};
const SOUNDS = ['अ इ उ|ण्', 'ऋ ऌ|क्', 'ए ओ|ङ्', 'ऐ औ|च्', 'ह य व र|ट्', 'ल|ण्', 'ञ म ङ ण न|म्', 'झ भ|ञ्', 'घ ढ ध|ष्', 'ज ब ग ड द|श्', 'ख फ छ ठ थ च ट त|व्', 'क प|य्', 'श ष स|र्', 'ह|ल्'].map((s) => { const [a, m] = s.split('|') as [string, string]; return { a: a.split(' '), m }; });
const grammar = () => {
  const cells: { s: string; row: number; mark: boolean; e: HTMLButtonElement }[] = [], board = el('div', { class: 'sutras', lang: 'sa' }), told = el('p', { class: 'big mid', 'aria-live': 'polite' }), note = el('p', { class: 'soft mid' });
  let from = -1;
  const light = (a: number, z: number) => { cells.forEach((c, i) => { c.e.classList.toggle('on', i >= a && i <= z && !c.mark); c.e.classList.toggle('end', i === z); }); const got = cells.slice(a, z).filter((c) => !c.mark), name = cells[a]!.s + cells[z]!.s; told.replaceChildren(el('b', { lang: 'sa' }, name)); note.textContent = two(`दो अक्षरों का यह नाम ${got.length} ध्वनियों को समेटता है।`, `This two-letter name holds ${got.length} sounds.`); got.forEach((_, i) => i < 14 && sound.note(i % 12, 0.3, i * 0.06)); };
  const touch = (i: number) => { const c = cells[i]!; if (!c.mark) { from = i; cells.forEach((q, k) => { q.e.classList.remove('on', 'end'); q.e.classList.toggle('ready', q.mark && k > i); }); c.e.classList.add('on'); told.replaceChildren(el('b', { lang: 'sa' }, `${c.s} + …`)); note.textContent = two('अब आगे का कोई लाल चिह्न चुनिए।', 'Now choose a red marker further on.'); sound.note(2); } else if (from >= 0 && i > from) { cells.forEach((q) => q.e.classList.remove('ready')); light(from, i); } };
  SOUNDS.forEach((s, r) => { const line = el('div', {}); [...s.a, s.m].forEach((x, k) => { const i = cells.length, mark = k === s.a.length, e = el('button', { type: 'button', class: mark ? 'mark' : '', click: () => touch(i) }, x); cells.push({ s: x, row: r, mark, e }); line.append(e); }); board.append(line); });
  const end = (m: string, after: number) => cells.findIndex((c, i) => c.mark && c.s === m && i > after), start = (s: string) => cells.findIndex((c) => !c.mark && c.s === s);
  const sets = [['अ', 'च्', b('सब स्वर', 'all vowels')], ['ह', 'ल्', b('सब व्यंजन', 'all consonants')], ['इ', 'क्', b('इ उ ऋ ऌ', 'i u ṛ ḷ')], ['य', 'ण्', b('अर्धस्वर', 'semivowels')]] as const;
  const quick = choose(two('प्रत्याहार', 'Ready names'), sets.map(([a, m, w]) => el('span', {}, el('b', { lang: 'sa' }, a + m), ` ${say(w)}`)), (i) => { const [a, m] = sets[i]!; const s = start(a); light(s, a === 'ह' ? cells.length - 1 : end(m, s)); }, 0, 'chips');
  const box = el('div', {}, head(two('पाणिनि: भाषा का सूत्र', 'Panini: a formula for language'), two('डमरू से निकले माने गए ये 14 सूत्र सारी ध्वनियाँ सजाते हैं। एक ध्वनि और आगे का एक चिह्न मिलाकर पूरा समूह पुकारा जाता है। लगभग 4,000 सूत्रों का व्याकरण इसी संकेत पर चलता है।', 'These 14 lines, said to have come from Shiva’s drum, arrange every sound. One sound and a later marker together name the whole group between. A grammar of about 4,000 rules runs on this code.')), quick.row, board, told, note);
  light(start('अ'), end('च्', start('अ'))); return box;
};
const circle = () => {
  const R = 38, W = 360, k = (W - 2 * R - 24) / (Math.PI * 2 * R), pic = art('svg', { viewBox: '0 0 360 150', class: 'figure', 'aria-hidden': 'true' }), wheel = art('g', {}), track = art('path', { class: 'rope' }), told = el('p', { class: 'big', 'aria-live': 'polite' });
  const r = R * Math.min(1, k), y = 104, x0 = r + 12;
  for (let i = 0; i < 4; i++) pic.append(art('path', { class: 'thin', d: `M${x0 + i * 2 * r} ${y + 4}v12` }), art('text', { x: x0 + i * 2 * r, y: y + 32 }, String(i)));
  wheel.append(art('circle', { r, class: 'bricks' }), ...Array.from({ length: 12 }, (_, i) => art('path', { class: 'thin', d: `M0 0L${r * Math.sin((i * Math.PI) / 6)} ${r * Math.cos((i * Math.PI) / 6)}` })), art('circle', { cy: r, r: 4, class: 'dot' }));
  pic.append(art('path', { class: 'thin', d: `M0 ${y}H360` }), track, wheel);
  const set = (v: number) => { const x = x0 + v * 2 * Math.PI * r; wheel.setAttribute('transform', `translate(${x} ${y - r}) rotate(${v * 360})`); track.setAttribute('d', `M${x0} ${y}H${x}`); told.replaceChildren(v > 0.995 ? digits(3.1416, '3.141592653', 4) : el('span', { class: 'digits num' }, (v * Math.PI).toFixed(2))); };
  let done = false; const bar = slide(two('चक्र घुमाइए', 'Roll the wheel'), 1, 0, (v) => { set(v); if (v > 0.995 && !done) { done = true; sound.bell(0.3); } if (v < 0.9) done = false; }, 0, 0.005);
  const roll = () => { glide(0, 1, 2.6, (v) => { bar.value = String(v); set(v); }, () => sound.bell(0.3)); };
  const box = el('div', {}, head(two('आर्यभट: π', 'Aryabhata: π'), two('चक्र एक बार घूमे तो अपने व्यास का कितने गुना चलता है? 499 ईस्वी का उत्तर:', 'In one full turn, how many of its own diameters does a wheel travel? The answer of 499 CE:')), pic, el('div', { class: 'steps' }, bar, push(two('घुमाइए', 'Roll'), roll)), told, verse('चतुरधिकं शतमष्टगुणं द्वाषष्टिस्तथा सहस्राणाम् । अयुतद्वयविष्कम्भस्यासन्नो वृत्तपरिणाहः', two('आर्यभटीय, गणितपाद 10', 'Aryabhatiya, Ganitapada 10'), two('(100 + 4) × 8 + 62,000 = 62,832, जब व्यास 20,000 हो। उन्होंने इसे “आसन्न”, अर्थात निकट का मान कहा।', '(100 + 4) × 8 + 62,000 = 62,832, for a diameter of 20,000. He called it asanna, “approaching”.')));
  set(0); return box;
};
const zero = () => {
  let a = 4, c = -4; const field = el('div', { class: 'coins', 'aria-hidden': 'true' }), told = el('p', { class: 'big', 'aria-live': 'polite' }), what = el('p', { class: 'soft' });
  const set = () => {
    const meet = a * c < 0 ? Math.min(Math.abs(a), Math.abs(c)) : 0, coin = (v: number) => Array.from({ length: Math.abs(v) }, (_, i) => el('i', { class: `${v > 0 ? 'dhan' : 'rina'}${i < meet ? ' met' : ''}` }));
    field.replaceChildren(el('div', {}, ...coin(a)), el('div', {}, ...coin(c))); const sign = (v: number) => (v < 0 ? `(−${-v})` : String(v));
    told.replaceChildren(el('span', { class: 'num' }, `${sign(a)} + ${sign(c)} = `, el('b', {}, a + c < 0 ? `−${-(a + c)}` : String(a + c))));
    what.textContent = a + c === 0 ? two('समान धन और ऋण मिले: ख, अर्थात शून्य।', 'Equal fortune and debt have met: kha, zero.') : meet ? two('धन और ऋण एक-दूसरे को मिटाते हैं, जो बचा वही उत्तर है।', 'Fortune and debt cancel; what is left is the answer.') : two('धन में धन जुड़ता है, ऋण में ऋण।', 'Fortune adds to fortune, or debt to debt.');
  };
  const bar = (name: string, v: number, f: (v: number) => void) => el('label', { class: 'line' }, el('span', {}, name), slide(name, 6, v, (x) => { f(x); set(); if (a + c === 0) sound.bell(0.3); else sound.note(Math.abs(a + c)); }, -6));
  const box = el('div', {}, head(two('ब्रह्मगुप्त: शून्य भी एक संख्या है', 'Brahmagupta: zero is a number too'), two('628 ईस्वी में पहली बार शून्य और ऋण संख्याओं के नियम लिखे गए।', 'In 628 CE the rules for zero and for negative numbers were set down for the first time.')), field, bar(two('पहली राशि', 'First amount'), a, (v) => { a = v; }), bar(two('दूसरी राशि', 'Second amount'), c, (v) => { c = v; }), told, what, verse('धनयोर्धनमृणमृणयोर्धनर्णयोरन्तरं समैक्यं खम्', two('ब्राह्मस्फुटसिद्धांत 18.30', 'Brahmasphutasiddhanta 18.30'), two('दो धनों का योग धन, दो ऋणों का ऋण; धन और ऋण का योग उनका अंतर, और समान हों तो शून्य।', 'two fortunes make a fortune, two debts a debt; of a fortune and a debt take the difference, and if they are equal, zero.')));
  set(); return box;
};
const endless = () => {
  let fix = false, n = 12; const pic = art('svg', { viewBox: '0 0 360 150', class: 'figure', 'aria-hidden': 'true' }), told = el('p', { class: 'big', 'aria-live': 'polite' }), what = el('p', { class: 'soft' });
  const sum = (m: number) => { let s = 0; for (let i = 0; i < m; i++) s += (i % 2 ? -4 : 4) / (2 * i + 1); return s; };
  const set = () => {
    const v = sum(n) + (fix ? ((n % 2 ? -4 : 4) * n) / (4 * n * n + 1) : 0), y = (s: number) => 75 - (s - Math.PI) * 62, pts = Math.min(n, 60), x = (i: number) => 12 + (i / Math.max(8, pts - 1)) * 336;
    pic.replaceChildren(art('path', { class: 'thin', d: `M0 ${y(Math.PI)}H360` }), art('text', { x: 350, y: y(Math.PI) - 6 }, 'π'), art('path', { class: 'rope slim', d: `M${Array.from({ length: pts }, (_, i) => `${x(i).toFixed(1)} ${y(sum(i + 1)).toFixed(1)}`).join('L')}` }), art('circle', { cx: x(pts - 1), cy: y(v), r: 6, class: 'dot' }));
    told.replaceChildren(digits(v, '3.14159265358979', 9)); what.textContent = two(`${count(n)} पद${fix ? ', और माधव का संशोधन' : ''}`, `${count(n)} terms${fix ? ', with Madhava’s correction' : ''}`);
  };
  const bar = slide(two('कितने पद', 'How many terms'), 60, 12, (v) => { n = v; set(); sound.note(v % 12, 0.35); }, 1);
  const more = choose(two('संशोधन', 'Correction'), [two('केवल श्रेणी', 'The series alone'), two('माधव के संशोधन के साथ', 'With Madhava’s correction')], (i) => { fix = !!i; set(); if (i) sound.bell(0.3); }, 0);
  const box = el('div', {}, head(two('माधव: अनंत पदों का योग', 'Madhava: adding up for ever'), two('चौदहवीं शताब्दी के केरल में π को अनंत श्रेणी से पाया गया, यूरोप से लगभग तीन सौ वर्ष पहले: 4 − 4/3 + 4/5 − 4/7 + …', 'In fourteenth-century Kerala π was reached through an endless series, about three hundred years before Europe: 4 − 4/3 + 4/5 − 4/7 + …')), pic, el('div', { class: 'steps' }, bar), more.row, told, what, el('p', { class: 'soft' }, two('केवल श्रेणी बहुत धीरे चलती है। माधव ने बचे हुए भाग का अनुमान जोड़ा और दशमलव के 11 स्थान तक पहुँचे।', 'The series alone creeps along. Madhava added an estimate of what was left over, and reached 11 decimal places.')));
  set(); return box;
};
export default (host: HTMLElement) => {
  const rooms = [root, metre, grammar, circle, zero, endless], room = el('div', { class: 'ganit' });
  const tabs = choose(two('छह विचार', 'Six ideas'), ['√2', two('छंद', 'Metre'), two('सूत्र', 'Sutra'), 'π', '०', '∞'], (i) => { room.replaceChildren(rooms[i]!()); sound.note([0, 2, 4, 7, 9, 12][i]!); }, 0, 'even');
  host.append(tabs.row, room); room.append(root());
};
