import type { APIRoute } from 'astro';
import today from '../../../public/data/today.json';
import { inLanguage } from '../../dashboard';
import { language, LANGUAGES } from '../../lib/i18n';

export const getStaticPaths = () => LANGUAGES.filter((l) => l.code !== 'hi' && !l.details).map((l) => ({ params: { lang: l.code } }));

/** The dashboard's data in one language, made from today.json and the language's file. */
export const GET: APIRoute = ({ params }) => {
  const lang = params.lang!;
  const missing = new Set<string>();
  const data = Object.fromEntries(
    Object.entries(today).map(([table, rows]) => [
      table,
      (rows as Record<string, unknown>[]).map((row) =>
        Object.fromEntries(Object.entries(row).map(([k, v]) => [k, typeof v === 'string' ? inLanguage(lang, v, missing) : v])),
      ),
    ]),
  );
  if (missing.size) console.warn(`${language(lang).english}: ${missing.size} phrases of today.json have no translation yet (npm run languages)`);
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
