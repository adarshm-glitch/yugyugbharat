import type { APIRoute } from 'astro';
import today from '../../../public/data/today.json';
import { inEnglish } from '../../dashboard';

/** The dashboard's data in English, made from today.json and the phrase book. */
export const GET: APIRoute = () => {
  const missing = new Set<string>();
  const data = Object.fromEntries(
    Object.entries(today).map(([table, rows]) => [
      table,
      (rows as Record<string, unknown>[]).map((row) =>
        Object.fromEntries(Object.entries(row).map(([k, v]) => [k, typeof v === 'string' ? inEnglish(v, missing) : v])),
      ),
    ]),
  );
  if (missing.size) console.warn(`\nEnglish missing for ${missing.size} phrases in today.json, shown in Hindi:\n${[...missing].map((m) => `  ${m}`).join('\n')}`);
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
