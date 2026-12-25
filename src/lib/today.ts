import data from '../../public/data/today.json';
import { inEnglish } from '../dashboard';
import { number } from './chart';
import type { Lang } from './i18n';

/** The five parts of "Aaj Ka Bharat", with one live figure each for the first page. */
export const TABS = [
  { id: 'bharat', icon: 'india', colour: '#b4540d', name: { hi: 'स्पंदन', en: 'Pulse' }, plain: { hi: 'देश के प्रमुख आँकड़े', en: 'Key figures' }, stat: 'gdp-growth' },
  { id: 'inv', icon: 'factory', colour: '#0d7a60', name: { hi: 'पूँजी', en: 'Capital' }, plain: { hi: 'निवेश और उद्योग', en: 'Investment, industry' }, stat: 'fdi' },
  { id: 'gov', icon: 'gavel', colour: '#6a4bd2', name: { hi: 'राजकाज', en: 'Govern' }, plain: { hi: 'सेवा, न्याय और कर', en: 'Services, justice, tax' }, stat: 'jandhan' },
  { id: 'infra', icon: 'road', colour: '#1c6acb', name: { hi: 'निर्माण', en: 'Building' }, plain: { hi: 'सड़क, रेल और मेट्रो', en: 'Roads, rail, metro' }, stat: 'metro' },
  { id: 'tech', icon: 'cpu', colour: '#bd3a76', name: { hi: 'आविष्कार', en: 'Invent' }, plain: { hi: 'विज्ञान और तकनीक', en: 'Science, technology' }, stat: 'mob-prod' },
] as const;

export const tile = (tab: (typeof TABS)[number], lang: Lang) => {
  const s = data.stats.find((x) => x.id === tab.stat);
  if (!s) throw new Error(`today: no figure “${tab.stat}” in today.json for the first page`);
  const say = (text: string) => (lang === 'hi' ? text : inEnglish(text));
  const last = Number(s.s.split(';').at(-1)!.split('|')[1]);
  const n = number(last, 1);
  const unit = say(s.unit);
  const value = unit === 'billion dollars' ? `$${n} billion` : unit.startsWith('%') ? `${n}%` : /₹/.test(unit) ? `₹${n} ${unit.replace(/\s*₹\s*/, '')}` : `${n} ${unit}`;
  return { value, label: say(s.name) };
};
