import type { APIRoute } from 'astro';
import { allExhibits } from '../../lib/before';

const cell = (v: string | number) => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : String(v));

/** Every figure of "पूर्वकथा", one row each, with the land it covers and whether it was counted or estimated. */
export const GET: APIRoute = async () => {
  const rows: (string | number)[][] = [['series', 'name_hi', 'name_en', 'year', 'value', 'value_high', 'unit_en', 'land', 'kind', 'source']];
  for (const x of await allExhibits()) {
    const end = (s: { url: string }[]) => [x.area, x.kind, s.map((q) => q.url).join(' ')];
    if (x.series) {
      const s = x.series;
      for (const [, year, v] of s.points) rows.push([x.id, s.name.hi, s.name.en, year, v, '', s.unit.en, ...end(s.sources)]);
      for (const [, year, v] of s.also?.points ?? []) rows.push([`${x.id}-2`, s.also!.name.hi, s.also!.name.en, year, v, '', s.unit.en, ...end(s.sources)]);
    }
    for (const g of x.bars?.groups ?? []) for (const r of g.rows) {
      rows.push([x.id, r.hi, r.en, x.axis[0], r.value, '', g.title.en, ...end(x.bars!.sources)]);
      for (const [k, v] of r.more ?? []) rows.push([`${x.id}-${k}`, r.hi, r.en, x.axis[0], v, '', k, ...end(x.bars!.sources)]);
    }
    for (const r of x.ranges?.rows ?? []) rows.push([x.id, r.hi, r.en, r.year, r.low, r.high, x.ranges!.unit.en, ...end(x.ranges!.sources)]);
  }
  return new Response('\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\n') + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
