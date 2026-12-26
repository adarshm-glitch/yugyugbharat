// The index of /khoj/, in Hindi and English: chapters, people, places, kingdoms, figures and today's works. Fetched only when someone searches.
import type { APIRoute } from 'astro';
import today from '../../../public/data/today.json';
import { RIVERS, SPOTS, VOICES } from '../../data/dhara/places';
import { CHAPTERS as dhara } from '../../data/dhara/chapters';
import rajya from '../../data/play/rajya.json';
import { CHAPTERS as rajdharma } from '../../data/prachin/rajdharma';
import { CHAPTERS as sindhu, SITES } from '../../data/prachin/sindhu';
import { CHAPTERS as uttar, HOUSES } from '../../data/prachin/uttar';
import * as itihas from '../../data/yatra/itihas';
import * as kala from '../../data/yatra/kala';
import * as kal from '../../data/yatra/kal';
import * as nirman from '../../data/yatra/nirman';
import * as prayag from '../../data/yatra/prayag';
import * as samay from '../../data/yatra/samay';
import * as sangram from '../../data/yatra/sangram';
import * as shaurya from '../../data/yatra/shaurya';
import * as sutra from '../../data/yatra/sutra';
import * as veer from '../../data/yatra/veer';
import * as vidya from '../../data/yatra/vidya';
import { allTopics } from '../../lib/chapters';
import { language, type Both } from '../../lib/i18n';
interface Named { name: Both; what?: Both; line?: Both; when?: Both | string; from?: unknown; y?: unknown; kind?: unknown; home?: Both; place?: Both }
type Row = [hi: string, en: string, lineHi: string, lineEn: string, url: string, where: number, also?: string];
export const GET: APIRoute = async () => {
  const rows: Row[] = [], places: [string, string][] = [];
  const page = (hi: string, en: string) => places.push([hi, en]) - 1;
  const add = (list: readonly Named[], url: string | ((x: Named & { id?: string }) => string), at: number) => list.forEach((x) => { const s = x.what ?? x.line, day = x.when ?? (typeof x.y === 'string' ? x.y : undefined) ?? (typeof x.from === 'number' ? (x.from < 0 ? { hi: `${-x.from} ई.पू.`, en: `${-x.from} BCE` } : String(x.from)) : undefined);
    const say = (l: 'hi' | 'en') => [typeof day === 'string' ? day : day?.[l], x.home?.[l] ?? (typeof x.place === 'object' ? x.place[l] : undefined), s?.[l]].filter(Boolean).join(' | ');
    rows.push([x.name.hi, x.name.en, say('hi'), say('en'), typeof url === 'string' ? url : url(x), at]); });
  /** A page with its chapters, then what stands inside each of them. */
  const book = (hi: string, en: string, path: string, chapters: readonly Named[], inside: Record<string, readonly Named[]> = {}) => { const at = page(hi, en); rows.push([hi, en, '', '', path, at]); add(chapters, (x) => `${path}#${x.id}`, at); for (const [id, list] of Object.entries(inside)) add(list, `${path}#${id}`, at); };
  book('सिंधु-सरस्वती सभ्यता', 'Sindhu-Saraswati Civilisation', '/prachin/sindhu/', sindhu, { nadi: SITES });
  book('सनातन धारा', 'Sanatana Dhara', '/dhara/', dhara, { tirth: [...RIVERS.map((r) => ({ name: r.name, what: r.to })), ...SPOTS], bhakti: VOICES.map((v) => ({ name: v.name, what: 'work' in v ? (v as unknown as { work: Both }).work : (v as unknown as { what?: Both }).what })) });
  book('राजधर्म', 'Rajadharma', '/prachin/rajdharma/', rajdharma);
  book('रामायण और महाभारत', 'Ramayana and Mahabharata', '/prachin/itihas/', itihas.CHAPTERS, { 'van-path': itihas.PATH, kand: itihas.BOOKS, kurukshetra: itihas.REALMS, gita: itihas.TALKS.map((t, i) => ({ name: { hi: `गीता अध्याय ${i + 1}: ${t.name.hi}`, en: `Gita chapter ${i + 1}: ${t.name.en}` }, what: t.what })) });
  book('उत्तर-वैदिक काल', 'After the Vedas', '/prachin/uttar/', uttar, { vansh: HOUSES });
  book('विद्या और विज्ञान', 'Learning and Science', '/prachin/vidya/', vidya.CHAPTERS, { shalya: vidya.EIGHT, bhatti: vidya.HEAT, gurukul: vidya.SEATS });
  book('मध्यकालीन भारत', 'Madhyakalin Bharat', '/madhya/', rajya.map((r) => ({ name: r.name, what: { hi: `${r.from}–${r.to}, ${r.seat.hi}`, en: `${r.from}–${r.to}, ${r.seat.en}` } })).map((x) => ({ ...x, id: '' })));
  book('शौर्य और पुनर्निर्माण', 'Valour and Rebuilding', '/madhya/shaurya/', shaurya.CHAPTERS, { 'veer-bhumi': shaurya.HEROES, 'durg-mala': shaurya.FORTS, punar: shaurya.SHRINES, ahilya: shaurya.WORKS });
  book('स्वाधीनता संग्राम', 'The Fight for Freedom', '/british/sangram/', sangram.CHAPTERS, { vidroh: sangram.RISINGS, deepmala: sangram.LAMPS, andolan: sangram.WAVES, dandi: sangram.MARCH, 'azad-hind': sangram.DELHI });
  book('राष्ट्र का जन्म', 'The Birth of a Nation', '/adhunik/nirman/', nirman.CHAPTERS, { ekikaran: nirman.JOINED, samvidhan: nirman.PICTURES.map((p, i) => ({ name: p.name, what: { hi: `संविधान, भाग ${i + 1}: ${p.part.hi}`, en: `Constitution, part ${i + 1}: ${p.part.en}` } })) });
  book('वीर गाथा', 'Saga of the Brave', '/adhunik/veer/', veer.CHAPTERS, { yuddh: veer.WARS.flatMap((w) => w.list), 'param-vir': veer.TWENTY_ONE });
  book('एक सूत्र, पाँच युग', 'One Thread, Five Eras', '/sutra/', sutra.CHAPTERS, { sutra: sutra.THREADS.flatMap((t) => [{ name: t.name }, ...t.beads.map((q) => ({ name: q.name, when: q.when, what: q.what }))]) });
  book('कला और भाषा', 'Art and Language', '/kala/', kala.CHAPTERS, { 'lipi-vriksha': kala.TREE, nritya: kala.DANCES, raga: kala.RAGAS.map((r) => ({ name: { hi: `राग ${r.hi}`, en: `Raga ${r.en}` }, what: r.what })), vastra: kala.CLOTHS, megh: kala.CLOUD, tinai: kala.LANDS });
  book('प्रयागराज', 'Prayagraj', '/nagar/prayagraj/', prayag.CHAPTERS, { sangam: prayag.TOWN });
  book('समय-यात्रा', 'Journey through Time', '/samay/', samay.CHAPTERS, { vishva: samay.SPANS });
  book('कल का भारत', 'Kal Ka Bharat', '/kal/', kal.CHAPTERS, { 'kal-path': kal.GOALS });
  const figures = page('आधुनिक भारत', 'Adhunik Bharat'); for (const t of await allTopics()) { rows.push([t.name.hi, t.name.en, t.plain.hi, t.plain.en, `/topics/${t.id}/`, figures]); for (const s of t.series) rows.push([s.name.hi, s.name.en, t.name.hi, t.name.en, `/topics/${t.id}/`, figures]); }
  const en = (hi: string) => language('en').find(hi);
  const now = page('आज का भारत', 'Aaj Ka Bharat'), TAB: Record<string, string> = Object.fromEntries([['gov', 'court land digi gsys bldg welf taxx griev cyber'], ['inv', 'umit dcor park natl'], ['tech', 'plant jet mis chip pharma matl space quan pel schm mob aiq tel chem mach nrg']].flatMap(([tab, all]) => all!.split(' ').map((c) => [c, tab!])));
  for (const r of [...today.projects, ...today.pending] as { name: string; en?: string; place?: string; cat: string; stage?: string }[]) rows.push([r.name, en(r.name) ?? r.en ?? '', [r.stage, r.place].filter(Boolean).join(', '), [r.stage, r.place].map((x) => x && en(x)).filter(Boolean).join(', '), `/today/#${TAB[r.cat] ?? 'infra'}`, now, r.en]);
  for (const r of today.stats as { name: string; en?: string }[]) rows.push([r.name, en(r.name) ?? r.en ?? '', '', '', '/today/#bharat', now]);
  return new Response(JSON.stringify({ places, rows }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
