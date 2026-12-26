import all from '../data/words.json';
import names from '../fonts/names.json';
import { finder } from './phrases.js';

/** One file of src/languages. A new file there is a new language on every page; docs/languages.md says how. */
export interface LanguageFile {
  language: {
    /** Its own name, and its name in English. */
    name: string; english: string;
    /** Its place in the language menu. */
    order: number;
    /** One of the scripts in src/fonts/scripts.json. */
    script: string;
    locale: string;
    /** Shown where a phrase is missing: "en" or "hi". */
    fallback?: 'en' | 'hi';
    /** The language of the project details on "Aaj Ka Bharat", if they are not translated. */
    details?: string;
    /** True until a fluent reader has checked it: the foot of every page says so. */
    review?: boolean;
    months: string[]; weekdays: string[];
    /** Short names for any of the five tabs of "Aaj Ka Bharat", where the usual word is too long for a phone. */
    tabs?: Record<string, { name: string; short: string }>;
  };
  places: Record<string, string>;
  /** Words of the dashboard itself that differ from the same Hindi phrase elsewhere. */
  page?: Record<string, string>;
  phrases: Record<string, string>;
}
export type Lang = string;
export interface Both { hi: string; en: string }

const files = import.meta.glob<LanguageFile>('../languages/*.json', { eager: true, import: 'default' });
export const LANGUAGES = Object.entries(files)
  .map(([path, file]) => ({ code: path.match(/([\w-]+)\.json$/)![1]!, ...file.language, places: file.places, page: file.page, find: finder({ ...file, months: file.language.months }) }))
  .sort((a, b) => a.order - b.order);
export const LANGS: Lang[] = LANGUAGES.map((l) => l.code);
export const language = (lang: Lang) => {
  const found = LANGUAGES.find((l) => l.code === lang);
  if (!found) throw new Error(`no src/languages/${lang}.json`);
  return found;
};

/** The address of a page in one language: Hindi at the root, the others under their code. */
export const to = (lang: Lang, path = '/') => (lang === 'hi' ? path : `/${lang}${path}`);

/** getStaticPaths for a page that exists in every language. */
export const everyLanguage = () => LANGS.map((lang) => ({ params: { lang: lang === 'hi' ? undefined : lang }, props: { lang } }));

/** Says a text that exists in Hindi and English in any language. */
export const speaker = (lang: Lang) => {
  const { find, fallback = 'en' } = language(lang);
  return (both: Both): string => (lang === 'hi' ? both.hi : lang === 'en' ? both.en : find(both.hi) ?? both[fallback]);
};

type Said<T> = T extends Both ? string : T extends readonly (infer U)[] ? Said<U>[] : { [K in keyof T]: Said<T[K]> };
const said = (value: unknown, say: (b: Both) => string): unknown => {
  if (Array.isArray(value)) return value.map((v) => said(v, say));
  const o = value as Record<string, unknown>;
  return typeof o.hi === 'string' ? say(o as unknown as Both) : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, said(v, say)]));
};
const made = new Map<Lang, Said<typeof all>>();
/** Every word of src/data/words.json in one language. */
export const words = (lang: Lang) => {
  if (!made.has(lang)) {
    const own = said(all, speaker(lang)) as Said<typeof all>;
    for (const [id, tab] of Object.entries(language(lang).tabs ?? {})) own.tabs[id as keyof typeof own.tabs].name = tab.name;
    made.set(lang, own);
  }
  return made.get(lang)!;
};

/** Puts values into a sentence: fill('{n} days', { n: 3 }). */
export const fill = (sentence: string, values: Record<string, string | number>) => sentence.replace(/\{(\w+)\}/g, (s, k: string) => String(values[k] ?? s));

/** 2026-12-25 → 25 December 2026, with the language's own month. */
export const sayDate = (lang: Lang, iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${language(lang).months[m! - 1]} ${y}`;
};

/** The site's name is set in one line, so a longer name is set smaller. tools/fonts.mjs measures it in its own letters;
 *  5.9 letter heights is what the narrowest phone has room for. */
export const nameSize = (lang: Lang) => +Math.min(1, 5.9 / ((names as Record<string, number>)[lang] ?? 8.5)).toFixed(3);
