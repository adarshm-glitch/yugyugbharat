import type { Both } from '../../lib/i18n';
export const b = (hi: string, en: string): Both => ({ hi, en });
export interface Source { name: Both; url: string }
export interface Chapter {
  id: string; name: Both; line: Both;
  /** The ground it stands on; the colours are in src/styles/prachin.css. */
  ground: 'mitti' | 'ret' | 'haldi' | 'kumkum' | 'patta' | 'shila';
  verse: { text: string; means: Both; from: Both };
  /** What the texts say, and what the spade, the stone or the laboratory shows. */
  held: Both; proof: Both; sources: Source[];
}
export const src = (hi: string, en: string, url: string): Source => ({ name: b(hi, en), url });
export const dcs = (hi: string, en: string) => src(hi, en, 'http://www.sanskrit-linguistics.org/dcs/');
