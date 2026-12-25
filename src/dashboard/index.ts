import css from './styles.css?raw';
import body from './body.html?raw';
import script from './script.js?raw';
import book from './english.json';
import * as english from './english-page';
import type { Lang } from '../lib/i18n';

const HINDI = /[\u0900-\u097f]/;
const places: Record<string, string> = book.places;
const phrases: Record<string, string> = book.phrases;

const swap = (text: string, pairs: [string, string][]) =>
  pairs.reduce((t, [from, to]) => {
    if (!t.includes(from)) throw new Error(`dashboard: this line has changed, so its English needs a new look: ${from}`);
    return t.replaceAll(from, to);
  }, text);

const word = (hindi: string) => {
  const found = english.words[hindi] ?? places[hindi];
  if (found === undefined) throw new Error(`dashboard: no English for “${hindi}”, add it to src/dashboard/english-page.ts`);
  return found;
};

const bodyInEnglish = () =>
  swap(body, english.page)
    .replace(/>([^<]*[\u0900-\u097f][^<]*)</g, (_, t: string) => `>${english.words[t] ?? t.replace(/^(\s*)([\s\S]*?)(\s*)$/, (_m, a, b, c) => a + word(b) + c)}<`)
    .replace(/([\w-]+)="([^"]*[\u0900-\u097f][^"]*)"/g, (_, name: string, t: string) => `${name}="${name === 'data-place' ? places[t] : word(t)}"`);

const scriptInEnglish = () => {
  const code = script
    .replace(/^\/\/.*$/gm, '')
    .replace(/title:'[^']*',description:'[^']*',/g, '')
    .replace(/const TILE=.*?;\n/, (line) => line.replace(/\['([^']+)','[^']+'/g, (_, name: string) => `['${places[name]}','${english.plates[name]}'`));
  const out = swap(code, english.lines).replace(/'([^'\n]*[\u0900-\u097f][^'\n]*)'|"([^"\n]*[\u0900-\u097f][^"\n]*)"/g, (_, a?: string, b?: string) =>
    JSON.stringify(places[(a ?? b)!] ?? word((a ?? b)!)),
  );
  const left = out.split('\n').find((l) => HINDI.test(l));
  if (left) throw new Error(`dashboard: Hindi left in the English script: ${left.slice(0, 200)}`);
  return out;
};

export const dashboard = (lang: Lang) =>
  lang === 'hi'
    ? { css, body, script, data: '/data/today.json' }
    : { css: css + english.css, body: bodyInEnglish(), script: scriptInEnglish(), data: '/data/today.en.json' };

const MONTHS: Record<string, string> = {
  जनवरी: 'January', फ़रवरी: 'February', फरवरी: 'February', मार्च: 'March', अप्रैल: 'April', मई: 'May', जून: 'June', जुलाई: 'July',
  अगस्त: 'August', सितंबर: 'September', अक्टूबर: 'October', नवंबर: 'November', दिसंबर: 'December',
};
const UNITS: Record<string, string> = { करोड़: 'crore', लाख: 'lakh', एकड़: 'acres', हेक्टेयर: 'hectares', स्टेशन: 'stations' };

/** One value of the data in English. A phrase nobody has translated yet stays in Hindi and is reported in the build log. */
export const inEnglish = (hindi: string, missing?: Set<string>): string => {
  if (!HINDI.test(hindi)) return hindi;
  if (phrases[hindi]) return phrases[hindi];
  const list = hindi.split(',').map((x) => x.trim());
  if (list.every((x) => places[x])) return list.map((x) => places[x]).join(', ');
  const simple = hindi.replace(/[\u0900-\u097f]+/g, (w) => MONTHS[w] ?? UNITS[w] ?? w);
  if (!HINDI.test(simple)) return simple;
  missing?.add(hindi);
  return hindi;
};
