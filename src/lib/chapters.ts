import { getCollection, type CollectionEntry } from 'astro:content';

/** The six chapters of the history half, each with its own dye (see tokens.css). */
export const CHAPTERS = [
  { id: 'people', face: 'people', name: { hi: 'जन', en: 'People' }, plain: { hi: 'परिवार, स्वास्थ्य, शिक्षा और महिलाएँ', en: 'Families, health, schools and women' } },
  { id: 'purse', face: 'economy', name: { hi: 'धन', en: 'Purse' }, plain: { hi: 'आय, महँगाई, व्यापार और उद्योग', en: 'Income, prices, trade and industry' } },
  { id: 'earth', face: 'farming', name: { hi: 'धरा', en: 'Earth' }, plain: { hi: 'खेती, जल और प्रकृति', en: 'Farms, water and nature' } },
  { id: 'wires', face: 'power', name: { hi: 'तरंग', en: 'Waves' }, plain: { hi: 'बिजली और फ़ोन', en: 'Electricity and phones' } },
  { id: 'motion', face: 'railways', name: { hi: 'गति', en: 'Motion' }, plain: { hi: 'रेल, सड़क और उड़ान', en: 'Rail, road and air' } },
  { id: 'pride', face: 'democracy', name: { hi: 'गौरव', en: 'Pride' }, plain: { hi: 'चुनाव, विज्ञान, खेल और सेना', en: 'Elections, science, sport and defence' } },
] as const;

export type Topic = CollectionEntry<'topics'>['data'];
export const allTopics = async (): Promise<Topic[]> => (await getCollection('topics')).map((x) => x.data).sort((a, b) => a.order - b.order);
export const headline = (t: Topic) => t.series.find((s) => s.id === t.headline) ?? t.series[0]!;
export const dye = (t: Topic) => `--dye:var(--${t.chapter})`;
