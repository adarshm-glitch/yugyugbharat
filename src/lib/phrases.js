// Finds the words of one language. Used by the site while it builds and by tools/languages.mjs, so both always agree.
//
// Every text on the site starts in Hindi. A language file lists those Hindi phrases with their translation:
//   "# स्टेशन": "# ಸ್ಟೇಷನ್‌ಗಳು"      # stands for any number, @ for a month: one line covers "12 स्टेशन" and "31 स्टेशन"
//   "@ # तक": "{1} @ ഓടെ"             {1} {2} … name the numbers, for a language that puts them in another order
// A phrase that is not listed whole is looked up in its parts: cells between | and ;, sentences, items between commas.

export const HINDI = /[\u0900-\u097f]/;
const MONTHS = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
const ALSO = { फरवरी: 1 };
const MONTH = new RegExp(`(?<![\\u0900-\\u097f])(${[...MONTHS, ...Object.keys(ALSO)].join('|')})(?![\\u0900-\\u097f])`, 'g');
const NUMBER = /\d+(?:[.,]\d+)*/g;

/** The phrase as language files list it. */
export const key = (hindi) => hindi.trim().replace(MONTH, '@').replace(NUMBER, '#');

const fill = (pattern, hindi, months) => {
  const numbers = hindi.match(NUMBER) ?? [];
  const named = (hindi.match(MONTH) ?? []).map((m) => months?.[MONTHS.indexOf(m) < 0 ? ALSO[m] : MONTHS.indexOf(m)] ?? m);
  let n = 0;
  let m = 0;
  return pattern.replace(/\{(\d)\}|#|@/g, (s, i) => (i ? numbers[i - 1] : s === '#' ? numbers[n++] : named[m++]) ?? s);
};

const SIGN = /^([✓◐✗?–]\s+)(.*)$/s;
/** Ways to cut a phrase into parts, tried in this order: [separator kept, how to split]. */
const CUTS = [/([|;]\s*)/, /((?<=[।?])\s+)/, /(,\s+)/, /( ?– ?)/];

/** @returns {(hindi: string, lost?: (part: string) => void) => string | undefined} */
export const finder = ({ phrases = {}, places = {}, months }) => {
  const whole = (t) => {
    if (!HINDI.test(t)) return t;
    if (places[t] !== undefined) return places[t];
    if (phrases[t] !== undefined) return phrases[t];
    // Dates and figures alone need no translation beyond the month.
    const k = key(t);
    const pattern = phrases[k] ?? (HINDI.test(k) ? undefined : k);
    return pattern === undefined ? undefined : fill(pattern, t, months);
  };
  const find = (text, lost) => {
    const [, before, t, after] = text.match(/^(\s*)(.*?)(\s*)$/s);
    let found = whole(t);
    if (found === undefined) {
      const sign = t.match(SIGN);
      if (sign) {
        const rest = find(sign[2], lost);
        found = rest === undefined ? undefined : sign[1] + rest;
      } else {
        for (const cut of CUTS) {
          const parts = t.split(cut);
          if (parts.length < 2) continue;
          const said = parts.map((p, i) => (i % 2 ? p : p && find(p, () => {})));
          if (said.every((p) => p !== undefined)) { found = said.join(''); break; }
          // Cells never read as one phrase, so only the missing cell is reported.
          if (cut === CUTS[0]) { parts.forEach((p, i) => i % 2 || !p || find(p, lost)); return undefined; }
          if (cut === CUTS[1]) { parts.forEach((p, i) => i % 2 || !p || find(p, lost)); return undefined; }
        }
      }
      if (found === undefined && !sign) lost?.(t);
    }
    return found === undefined ? undefined : before + found + after;
  };
  return find;
};

/** Calls each({hi, en}) for every text written in both languages inside any piece of data. */
export const pairs = (value, each) => {
  if (Array.isArray(value)) value.forEach((v) => pairs(v, each));
  else if (value && typeof value === 'object') {
    if (typeof value.hi === 'string' && typeof value.en === 'string') each(value);
    Object.values(value).forEach((v) => typeof v === 'object' && pairs(v, each));
  }
};
