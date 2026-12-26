import { dharaFor } from './dhara/page';
import { language, to, type Lang } from './i18n';

/** The five eras in their order. Their names are in src/data/words.json, their colours in tokens.css. */
export const ERAS = ['prachin', 'madhya', 'british', 'adhunik', 'aaj'] as const;
export type Era = (typeof ERAS)[number];
export const ADDRESS: Record<Era, string> = { prachin: '/prachin/', madhya: '/madhya/', british: '/british/', adhunik: '/adhunik/', aaj: '/today/' };

/** The way to an era. "प्राचीन भारत" is written in Hindi and English only; a reader of another language is taken to the nearer of the two. */
export const eraLink = (lang: Lang, id: Era) => {
  const its = id === 'prachin' ? dharaFor(lang) : lang;
  return { href: to(its, ADDRESS[id]), its, note: its === lang ? undefined : language(its).name };
};
/** The era that a page belongs to. */
export const eraOf = (path: string): Era | undefined =>
  /^\/(prachin|dhara)\//.test(path) ? 'prachin' : /^\/(adhunik|topics|since|states|guess)\//.test(path) ? 'adhunik' : /^\/madhya\//.test(path) ? 'madhya' : /^\/british\//.test(path) ? 'british' : ERAS.find((id) => ADDRESS[id] === path);
