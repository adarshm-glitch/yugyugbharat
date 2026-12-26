import type { Both } from '../../lib/i18n';
export const b = (hi: string, en: string): Both => ({ hi, en });
export interface Source { name: Both; url: string }
export interface Chapter {
  id: string; name: Both; line: Both;
  /** The ground it stands on; the colours are in src/styles/prachin.css. */
  ground: 'mitti' | 'ret' | 'haldi' | 'kumkum' | 'patta' | 'shila' | 'neel' | 'khadi' | 'fauji' | 'bhor' | 'raat' | 'sagar';
  verse: { text: string; means: Both; from: Both; lang?: string };
  /** What the texts say, and what the spade, the stone or the laboratory shows. */
  held: Both; proof: Both; sources: Source[];
  /** Names for those two, where "परंपरा" and "साक्ष्य" do not fit. */
  marks?: readonly [Both, Both];
}
export const src = (hi: string, en: string, url: string): Source => ({ name: b(hi, en), url });
export const dcs = (hi: string, en: string) => src(hi, en, 'http://www.sanskrit-linguistics.org/dcs/');
export const WHY = [b('महत्व', 'Why it matters'), b('प्रमाण', 'The record')] as const;
export const wiki = (hi: string, en: string, page: string) => src(hi, en, `https://en.wikipedia.org/wiki/${page}`);
