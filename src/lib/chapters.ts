import { getCollection, type CollectionEntry } from 'astro:content';

/** The six chapters of the history half, each with its own dye (see tokens.css) and a face: the story that stands for it. Their names are in src/data/words.json. */
export const CHAPTERS = [
  { id: 'people', face: 'people' },
  { id: 'purse', face: 'economy' },
  { id: 'earth', face: 'farming' },
  { id: 'wires', face: 'power' },
  { id: 'motion', face: 'railways' },
  { id: 'pride', face: 'democracy' },
] as const;

export type Topic = CollectionEntry<'topics'>['data'];
export const allTopics = async (): Promise<Topic[]> => (await getCollection('topics')).map((x) => x.data).sort((a, b) => a.order - b.order);
export const headline = (t: Topic) => t.series.find((s) => s.id === t.headline) ?? t.series[0]!;
export const dye = (t: Topic) => `--dye:var(--${t.chapter})`;
