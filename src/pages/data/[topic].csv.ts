import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const getStaticPaths = async () => (await getCollection('topics')).map(({ data }) => ({ params: { topic: data.id }, props: { topic: data } }));

const cell = (v: string | number) => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : String(v));

/** One row per figure, with both names, the unit and the sources beside it. */
export const GET: APIRoute = ({ props }) => {
  const rows: (string | number)[][] = [['series', 'name_hi', 'name_en', 'year', 'value', 'unit_en', 'source']];
  for (const s of props.topic.series) {
    const source = s.sources.map((q: { url: string }) => q.url).join(' ');
    for (const [, year, value] of s.points) rows.push([s.id, s.name.hi, s.name.en, year, value, s.unit.en, source]);
    for (const [, year, value] of s.also?.points ?? [])
      rows.push([`${s.id}-2`, s.also.name.hi, s.also.name.en, year, value, s.unit.en, source]);
  }
  return new Response('\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\n') + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
