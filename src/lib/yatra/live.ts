// Figures of today for the story pages, read from the dashboard's data at every build, so that the weekly update renews them too.
import today from '../../../public/data/today.json';
import phones from '../../data/topics/phones.json';
import { language, type Both } from '../i18n';
interface Row { id: string; name: string; en?: string; val?: string; s?: string; pct?: number; pct_label?: string; phase?: string; stage?: string; parts?: string; as_of?: string; next?: string; target?: string; url?: string; src?: string; kind?: string; place?: string }
const all = [...(today.projects as Row[]), ...(today.stats as Row[])], row = (id: string) => all.find((r) => r.id === id);
const last = (id: string) => row(id)?.s?.split(';').at(-1)?.split('|')[1];
/** A phrase of the dashboard with its English, which src/languages/en.json holds. */
const both = (hi: string, en = hi): Both => ({ hi, en: language('en').find(hi) ?? en });
const net = phones.series.find((x) => x.id === 'internet');
export const LIVE = { upi: row('upi-month')?.val, tap: last('tap'), solar: last('solar'), nuclear: last('nuclear'), nonfossil: last('nonfossil'), net: net ? String(Math.round(net.points.at(-1)![2] as number)) : undefined, bullet: String(row('mahsr')?.pct ?? '') };
/** The works in and around a city, with the stage of each: 1 idea, 2 plan and land, 3 contract, 4 being built, 5 open. */
export const works = (place: string) => (today.projects as Row[]).filter((r) => r.place?.includes(place) && r.kind === 'infra').map((r) => {
  const said = both(r.parts ?? ''), cells = (s: string) => s.split(';').map((x) => x.split('|')).filter((x) => x.length > 2), english = cells(said.en);
  const parts = cells(said.hi).map(([n, , , t], i) => ({ n, what: { hi: `${n} ${t}`, en: `${english[i]?.[0] ?? n} ${english[i]?.[3] ?? t}` } }));
  const part = parts.find((x) => x.n!.includes(place)) ?? parts[0];
  return { id: r.id, name: both(r.name, r.en), phase: r.phase, stage: r.phase === 'done' ? 5 : r.phase === 'on' ? 4 : /टेंडर|ठेका/.test(r.stage ?? '') ? 3 : /DPR|भूमि|सर्वेक्षण|विक्रय/.test(`${r.stage ?? ''}${(r as { land?: string }).land?.startsWith('◐') ? 'भूमि' : ''}`) ? 2 : 1, pct: r.pct, what: r.pct ? r.pct_label && both(r.pct_label) : part?.what, as_of: r.as_of, url: r.url };
}).sort((a, b) => a.stage - b.stage);
