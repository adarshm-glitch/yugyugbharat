import data from '../../public/data/today.json';
import { inLanguage } from '../dashboard';
import { number } from './chart';
import type { Lang } from './i18n';

/** The five parts of "Aaj Ka Bharat", with one live figure each for the first page. Their names are in src/data/words.json. */
export const TABS = [
  { id: 'bharat', icon: 'india', colour: '#b4540d', stat: 'gdp-growth' },
  { id: 'inv', icon: 'factory', colour: '#0d7a60', stat: 'fdi' },
  { id: 'gov', icon: 'gavel', colour: '#6a4bd2', stat: 'jandhan' },
  { id: 'infra', icon: 'road', colour: '#1c6acb', stat: 'metro' },
  { id: 'tech', icon: 'cpu', colour: '#bd3a76', stat: 'mob-prod' },
] as const;

export const tile = (tab: (typeof TABS)[number], lang: Lang) => {
  const s = data.stats.find((x) => x.id === tab.stat);
  if (!s) throw new Error(`today: no figure “${tab.stat}” in today.json for the first page`);
  const say = (text: string) => (lang === 'hi' ? text : inLanguage(lang, text));
  const last = Number(s.s.split(';').at(-1)!.split('|')[1]);
  const n = number(last, 1);
  const unit = say(s.unit);
  const value = unit === 'billion dollars' ? `$${n} billion` : unit.startsWith('%') ? `${n}%` : /₹/.test(unit) ? `₹${n} ${unit.replace(/\s*₹\s*/, '')}` : `${n} ${unit}`;
  return { value, label: say(s.name) };
};
