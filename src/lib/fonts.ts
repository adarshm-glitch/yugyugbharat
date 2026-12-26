import scripts from '../fonts/scripts.json';
import { language, type Lang } from './i18n';

const urls = import.meta.glob<string>('../fonts/*.woff2', { eager: true, query: '?url', import: 'default' });
const file = (name: string) => {
  const url = urls[`../fonts/${name}.woff2`];
  if (!url) throw new Error(`no src/fonts/${name}.woff2, run tools/fonts.mjs`);
  return url;
};
const inter = file('inter-latin');
/** The letters of the names of the eras; a script that has none yet uses those of its titles. */
const nameOf = (script: string) => file(urls[`../fonts/name-${script}.woff2`] ? `name-${script}` : `title-${script}`);

/** What titles need in one script: room from line to line, since Indian scripts hang signs above and below the letters,
 *  and a smaller size where words run long. */
export const titleOf = (lang: Lang) => {
  const { script } = language(lang);
  const { lines = 1.38, size = 1 } = (scripts as Record<string, { lines?: number; size?: number }>)[script] ?? { lines: 1.18 };
  return { lines, size };
};

/** The letters of one language's script. Pages carry only their own script, so more languages never make a page heavier. */
export const fontsOf = (lang: Lang) => {
  const { script } = language(lang);
  if (script === 'latin') return { css: `@font-face{font-family:Name;src:url('${file('name-latin')}') format('woff2');font-display:swap}`, name: file('name-latin'), preload: [inter] };
  const range = (scripts as Record<string, { range: string }>)[script]?.range;
  if (!range) throw new Error(`no script “${script}” in src/fonts/scripts.json`);
  const face = (family: string, url: string, more: string) =>
    `@font-face{font-family:${family};src:url('${url}') format('woff2');${more};font-display:swap;unicode-range:${range}}`;
  return {
    css: face('Letters', file(`text-${script}`), 'font-weight:400 760') + face('Display', file(`title-${script}`), 'font-weight:700') + face('Name', nameOf(script), 'font-weight:400'),
    name: nameOf(script),
    preload: [file(`text-${script}`), inter],
  };
};
