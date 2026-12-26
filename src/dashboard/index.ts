import css from './styles.css?raw';
import body from './body.html?raw';
import script from './script.js?raw';
import plates from './plates.json';
import { inCode, inPage } from './literals.js';
import { language, type Lang } from '../lib/i18n';
import { HINDI } from '../lib/phrases.js';

/** Where a language needs another word order, the line itself changes. Each must still exist, or the build stops. */
const ORDER: Record<Lang, { page?: [string, string][]; code?: [string, string][] }> = {
  en: {
    page: [
      ['<p class="bi-mut"><span data-draw="checked"', '<p class="bi-mut">As of <span data-draw="checked"'],
      ['</span> तक</p>', '</span></p>'],
    ],
    code: [
      ["c.y0+' से '+chg(r,c.v,c.v0)", "chg(r,c.v,c.v0)+' since '+c.y0"],
      ["c.at0+' से'", "'Since '+c.at0"],
      ["c.atf+' से माध्य'", "'Average since '+c.atf"],
      ["c.atf+' से'", "'Since '+c.atf"],
      ["t+', '+b.l+' से'", "t+', since '+b.l"],
    ],
  },
  // These three write "since" onto the year itself.
  as: { page: [['</span> तक</p>', '</span>तक</p>']], code: joined() },
  or: { code: joined() },
  sa: { code: joined() },
};
function joined(): [string, string][] {
  return ["c.y0+' से '", "c.at0+' से'", "c.atf+' से माध्य'", "c.atf+' से'", "b.l+' से'"].map((s) => [s, s.replace("' ", "'")]);
}
/** Other languages need more room than Hindi in the narrow columns. */
const NARROW = `
.bi-pipe span{font-size:.6875rem}
.bi-tabs button{font-size:.875rem}
.bb-nav button{font-size:.6875rem}
@media (max-width:460px){.bb-nav:not(.n4,.n5){grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (max-width:375px){.bb-nav button{font-size:.6875rem}.bb-t{font-size:.75rem}}
`;
/** Signs above and below the line need more room between lines than Latin letters. */
const INDIAN = `
@container (max-width:699.9px){.bi-r>summary{grid-template-columns:minmax(min-content,1fr) fit-content(52%)}.bi-r .v{min-width:min-content;flex-wrap:wrap;white-space:normal;text-align:end}.bi-r .v.w{display:block}}
.bs .ln2{grid-template-columns:74px minmax(0,1fr)}.bb-n small{max-width:55cqw}
.bi-r .v .vu{min-width:min-content}.bb-t,.bi-cards b,.bi-nm span{line-height:1.42}.bb-n small,.bb-nav button,.bb-c{line-height:1.32}.bi-tabs button{line-height:1.4}
`;
const swap = (text: string, list: [string, string][] = []) =>
  list.reduce((t, [from, to]) => {
    if (!t.includes(from)) throw new Error(`dashboard: this line has changed, so its word order needs a new look: ${from}`);
    return t.replaceAll(from, to);
  }, text);

export const dashboard = (lang: Lang) => {
  if (lang === 'hi') return { css, body, script, data: '/data/today.json' };
  const { find, places, page, fallback, details } = language(lang);
  const english = language('en');
  const say = (hindi: string): string => {
    const found = page?.[hindi] ?? find(hindi) ?? (fallback === 'hi' ? hindi : english.page?.[hindi] ?? english.find(hindi));
    if (found === undefined) throw new Error(`dashboard: no English for “${hindi}”, add it with tools/languages.mjs`);
    return found;
  };
  // Places are compared with the data, so they follow the data's language.
  const inData = details ? language(details) : { places, code: lang };
  const place = (hindi: string) => (inData.code === 'hi' ? hindi : inData.places[hindi] ?? english.places[hindi]!);
  const code = inCode(swap(script, ORDER[lang]?.code), (t: string) => (english.places[t] ? place(t) : say(t)), place, (t: string) => (plates as Record<string, string>)[t]!);
  // Place values wait as numbers, so a language that shares the Hindi script is not translated twice.
  const values: string[] = [];
  const html = swap(body, ORDER[lang]?.page).replace(/data-place="([^"]*)"/g, (_, t: string) => `data-place="${values.push(place(t)) - 1}"`);
  const short = language(lang).tabs ?? {};
  const tabs = (page: string) => Object.entries(short).reduce((h, [id, t]) => h.replace(new RegExp(`(data-tab="${id}".*?<b>)[^<]*(</b><small>)[^<]*`), (_: string, a: string, b: string) => `${a}${t.name}${b}${t.short}`), page);
  const said = inPage(html, (t: string) => (english.places[t] && inData.code === 'hi' ? t : say(t)));
  const out = { css: css + NARROW + (lang === 'en' ? '' : INDIAN), body: tabs(said).replace(/data-place="(\d+)"/g, (_: string, n: string) => `data-place="${values[Number(n)]}"`), script: Object.entries(short).reduce((c, [id, t]) => c.replace(new RegExp(`(\\["${id}",)"[^"]*"`), (_: string, a: string) => a + JSON.stringify(t.name)), code), data: details === 'hi' ? '/data/today.json' : `/data/today.${lang}.json` };
  if (lang === 'en' && (HINDI.test(out.body) || HINDI.test(out.script))) throw new Error('dashboard: Hindi left on the English page');
  return out;
};

/** One value of the data in another language. What has no translation yet is shown in English, or else in Hindi. */
export const inLanguage = (lang: Lang, hindi: string, missing?: Set<string>): string => {
  if (!HINDI.test(hindi)) return hindi;
  const { find, fallback } = language(lang);
  const found = find(hindi);
  if (found !== undefined) return found;
  missing?.add(hindi);
  return (fallback === 'hi' ? undefined : language('en').find(hindi)) ?? hindi;
};
