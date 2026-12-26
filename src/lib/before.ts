import { getCollection, type CollectionEntry } from 'astro:content';
import type { Drawing, Point, Span } from './chart';

/** The three layers of the time before 1950, from 1950 downwards. Their names are in src/data/words.json. */
export const ERAS = [
  { id: 'raj', from: 1858, to: 1947 },
  { id: 'company', from: 1757, to: 1858 },
  { id: 'mughal', from: 1595, to: 1757 },
] as const;
/** The exhibits of one layer. Income is told on both sides of 1757, since its line falls through the whole of British rule. */
export const exhibitsOf = (list: Exhibit[], era: (typeof ERAS)[number]['id']) => [...list.filter((x) => x.era === era), ...(era === 'company' ? list.filter((x) => x.id === 'income') : [])];
/** The page an exhibit is on. */
export const pageOf = (x: Exhibit) => (x.era === 'mughal' && x.id !== 'income' ? '/madhya/' : '/british/');
export const DEEP: Span = { from: 1590, to: 1950 };

export type Exhibit = CollectionEntry<'before'>['data'];
type Series = CollectionEntry<'topics'>['data']['series'][number];

export const allExhibits = async (): Promise<Exhibit[]> => {
  const list = (await getCollection('before')).map((x) => x.data);
  return ERAS.flatMap((era) => list.filter((x) => x.era === era.id).sort((a, b) => a.order - b.order));
};

/** The heading of its chart. */
export const titleOf = (x: Exhibit) => x.title ?? (x.series ?? x.bars ?? x.ranges)!.name;

const span = ([from, to]: readonly [number, number]): Span => ({ from, to });
/** Lines from ten-yearly censuses may cross ten years; elsewhere a gap in the years is shown as one. */
const gapOf = (points: Point[], gaps?: boolean) => (points.length <= 24 && !gaps ? 11 : undefined);

export interface Drawn { series: Series; span: Span; drawing: Omit<Drawing, 'span'>; kind: 'counted' | 'estimated' | 'both'; start?: number }

/** The line as drawn on "पूर्वकथा" itself: it ends where the republic begins. */
export const short = (x: Exhibit): Drawn => {
  const { cuts, ...s } = x.series!;
  const at = span(x.axis);
  const inside = (p: Point) => p[0] <= at.to;
  const points = (s.points as Point[]).filter(inside);
  const series = { ...s, points, also: s.also && { ...s.also, points: (s.also.points as Point[]).filter(inside) }, breaks: s.breaks?.filter((b) => b.x <= at.to) } as Series;
  const estimated = x.kind === 'estimated';
  return { series, span: at, kind: x.kind, drawing: { gap: gapOf(points, s.gaps), cuts, guess: estimated ? at.to : undefined } };
};

/** The line as drawn on the page of its own story, joined to our own time where the figures allow it. */
export const long = (x: Exhibit): Drawn => {
  if (!x.long) return short(x);
  const { cuts = [], ...s } = x.series!;
  const { more } = x;
  const points = [...(more?.before ?? []), ...s.points, ...(more?.after ?? [])] as Point[];
  const series = { ...s, points, breaks: more?.breaks ?? s.breaks, sources: more?.sources ?? s.sources } as Series;
  const guess = more?.guess ?? (x.kind === 'estimated' ? 1950 : undefined);
  return { series, span: span(x.long), kind: guess ? 'both' : x.kind, drawing: { gap: gapOf(s.points as Point[], s.gaps), cuts: more?.cuts ?? cuts, guess }, start: more?.start };
};

/** The first and last year an exhibit has figures for. */
export const years = (x: Exhibit): [number, number] => (x.series ? [x.series.points[0]![0], Math.min(1950, x.series.points.at(-1)![0])] : [x.axis[0], x.axis[1]]);

/** The steps at the top of the page: one for each name, the shallowest first. */
export const steps = (list: Exhibit[]) => {
  const named = new Map<string, Exhibit[]>();
  for (const x of list) named.set(x.step.hi, [...(named.get(x.step.hi) ?? []), x]);
  return [...named.values()]
    .map((group) => {
      const deepest = group.reduce((a, b) => (years(b)[0] < years(a)[0] ? b : a));
      const from = years(deepest)[0];
      // 1901-02 is drawn where it ends but called 1901.
      const called = +(deepest.series?.points[0]![1] ?? deepest.ranges?.rows.at(-1)!.year ?? `${from}`).slice(0, 4);
      return { step: group[0]!.step, topic: group[0]!.topic, from, called: from - called === 1 ? called : from, to: group[0]!.id, parts: group.flatMap((x) => (x.ranges ? x.ranges.rows.map((r) => ({ from: +r.year.slice(0, 4), to: +r.year.slice(0, 4), kind: x.kind })) : [{ from: years(x)[0], to: years(x)[1], kind: x.kind }])) };
    })
    .sort((a, b) => b.from - a.from);
};
