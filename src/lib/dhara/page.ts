import type { Lang } from '../i18n';
/** The languages this page is written in. A reader of another language is taken to the nearer of the two. */
export const DHARA: Lang[] = ['hi', 'en'];
export const dharaFor = (lang: Lang): Lang => (['hi', 'mr', 'sa'].includes(lang) ? 'hi' : 'en');
const files = import.meta.glob<string>('../../fonts/dhara/*.woff2', { eager: true, query: '?url', import: 'default' });
const url = (name: string) => files[`../../fonts/dhara/${name}.woff2`] ?? (() => { throw new Error(`no src/fonts/dhara/${name}.woff2, run tools/dhara-fonts.py`); })();
const RANGE: Record<string, string> = { tamil: 'U+0B80-0BFF', kannada: 'U+0C80-0CFF', telugu: 'U+0C00-0C7F', malayalam: 'U+0D00-0D7F', gujarati: 'U+0A80-0AFF', gurmukhi: 'U+0A00-0A7F', odia: 'U+0B00-0B7F', bangla: 'U+0980-09FF' };
/** Tiro for verses and names; a few letters each of eight scripts for the lines of the saints, fetched only when shown. */
export const dharaFonts = `@font-face{font-family:Tiro;src:url('${url('tiro')}') format('woff2');font-display:swap}` + Object.entries(RANGE).map(([s, r]) => `@font-face{font-family:Lines;src:url('${url(s)}') format('woff2');font-display:swap;unicode-range:${r},U+200C-200D}`).join('');
