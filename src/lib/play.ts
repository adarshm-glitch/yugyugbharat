import events from '../data/play/events.json';
import { allExhibits, long, titleOf } from './before';
import { allTopics } from './chapters';
import { speaker, type Lang } from './i18n';

/** What the date page compares, in this order: topic/series, and a shorter name where the chart's own is long. */
const SINCE: [string, string][] = [
  ['people', 'population'], ['health', 'life-expectancy'], ['economy', 'real-income'], ['learning', 'literacy'],
  ['prices', 'dollar'], ['power', 'per-person'], ['phones', 'mobiles'], ['phones', 'internet'],
  ['people', 'children'], ['health', 'infant-deaths'], ['people', 'cities'], ['roads', 'vehicles'],
  ['roads', 'flyers'], ['railways', 'electrified'], ['farming', 'milk'], ['prices', 'tea'],
  ['industry', 'steel'], ['trade', 'goods'], ['water', 'water-person'], ['nature', 'carbon'],
  ['science', 'patents'], ['women', 'teen-births'],
];
/** What the game may ask about: lines that move a lot and need no explanation. */
const GUESS: [string, string][] = [
  ['people', 'population'], ['people', 'children'], ['people', 'cities'], ['health', 'life-expectancy'], ['health', 'infant-deaths'],
  ['health', 'vaccines'], ['learning', 'literacy'], ['learning', 'secondary'], ['women', 'women-members'], ['women', 'teen-births'],
  ['economy', 'poverty'], ['economy', 'farm-share'], ['prices', 'dollar'], ['prices', 'tea'], ['prices', 'cooking-oil'],
  ['farming', 'foodgrain'], ['farming', 'milk'], ['farming', 'land'], ['water', 'water-person'], ['water', 'open-defecation'],
  ['nature', 'tigers'], ['power', 'per-person'], ['power', 'homes'], ['power', 'clean-cooking'], ['phones', 'internet'], ['phones', 'landlines'],
  ['railways', 'passengers'], ['roads', 'flyers'], ['democracy', 'turnout'], ['democracy', 'voters'], ['industry', 'steel'], ['pride', 'asian-games'],
];

const pick = async (list: [string, string][], lang: Lang) => {
  const topics = await allTopics();
  const tr = speaker(lang);
  return list.map(([topicId, id]) => {
    const topic = topics.find((x) => x.id === topicId);
    const s = topic?.series.find((q) => q.id === id);
    if (!topic || !s) throw new Error(`play: ${topicId}/${id} is not in src/data/topics`);
    return { t: topicId, id, c: topic.chapter, name: tr(s.name), unit: tr(s.unit), d: s.decimals, max: s.max ?? 0, p: s.points as [number, string, number][] };
  });
};
/** For dates before 1950: older figures that can stand in for a line of our own time. */
const OLD: Record<string, string> = { 'people/population': 'people', 'health/life-expectancy': 'lifespan', 'learning/literacy': 'literacy' };
export const sinceData = async (lang: Lang) => {
  const exhibits = await allExhibits();
  const tr = speaker(lang);
  return (await pick(SINCE, lang)).map((l) => {
    const x = exhibits.find((q) => q.id === OLD[`${l.t}/${l.id}`]);
    if (!x) return l;
    const s = long(x).series;
    // Estimates for a wider India than today's stay out of a comparison with today.
    return { ...l, old: { name: x.id === 'lifespan' ? `${tr(titleOf(x))}, ${tr({ hi: 'महिलाएँ', en: 'Women' })}` : tr(titleOf(x)), unit: tr(s.unit), d: s.decimals, p: (s.points as [number, string, number][]).filter((p) => p[0] >= 1880) } };
  });
};
export const guessData = (lang: Lang) => pick(GUESS, lang);
export const eventList = (lang: Lang) => events.map(([day, hi, en]) => [day!, speaker(lang)({ hi: hi!, en: en! })] as const);

/** Counted between the date and today. States: each new one since 1960, by the day it was formed. */
export const counts = async () => {
  const topics = await allTopics();
  const points = (t: string, s: string) => topics.find((x) => x.id === t)!.series.find((q) => q.id === s)!.points as [number, string, number][];
  const heritage = points('pride', 'heritage');
  return {
    elections: points('democracy', 'turnout').map((p) => p[0]),
    states: ['1960-05-01', '1960-05-01', '1963-12-01', '1966-11-01', '1971-01-25', '1972-01-21', '1972-01-21', '1972-01-21', '1975-05-16', '1987-02-20', '1987-02-20', '1987-05-30', '2000-11-01', '2000-11-09', '2000-11-15', '2014-06-02'],
    satellites: points('science', 'satellites').map((p) => [p[0], p[2]]),
    medals: [...points('pride', 'olympics'), ...points('pride', 'asian-games')].map((p) => [p[0], p[2]]),
    heritage: heritage.map((p, i) => [p[0], p[2] - (heritage[i - 1]?.[2] ?? 0)]),
    hundred: points('prices', 'hundred').map((p) => [p[0], p[2]]),
  };
};
