// The presenter's own recordings: src/audio/vani/<language>/<page>/<chapter>.mp3, made by tools/vani.py. A chapter without one has no button.
import type { Lang } from './i18n';
const files = import.meta.glob<string>('../audio/vani/**/*.mp3', { eager: true, query: '?url&no-inline', import: 'default' });
/** The recording of a chapter; a reader of English hears the Hindi one while there is none in English. */
export const vani = (lang: Lang, path: string, chapter: string) => {
  const of = (l: string) => files[`../audio/vani/${l}${path}${chapter}.mp3`], own = of(lang);
  return own ? { url: own, hindi: false } : of('hi') ? { url: of('hi')!, hindi: true } : undefined;
};
