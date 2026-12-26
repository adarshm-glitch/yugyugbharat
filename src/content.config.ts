import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Every text on the site exists in both languages; an empty one stops the build. */
const both = z.object({ hi: z.string().min(1), en: z.string().min(1) });
/** One figure: [the year it is drawn at, the year as the source writes it, the value]. */
const pointsFrom = (year: number) =>
  z
    .array(z.tuple([z.number().min(year).max(2100), z.string().min(4), z.number()]))
    .min(2)
    .refine((list) => list.every((p, i) => i === 0 || p[0] > list[i - 1]![0]), 'years must rise, with no year twice');
const mark = z.object({ x: z.number(), hi: z.string().min(1), en: z.string().min(1), below: z.boolean().optional() });

/** `of` names a yearbook whose volumes are listed one by one. */
const source = z.object({ name: both, url: z.url(), of: both.optional() });
const seriesOf = (points: ReturnType<typeof pointsFrom>) => z
  .object({
    id: z.string().regex(/^[a-z-]+$/),
    name: both,
    unit: both,
    good: z.enum(['up', 'down', '']),
    shape: z.enum(['line', 'bar', 'dots']),
    change: z.enum(['times', 'diff', 'none']),
    decimals: z.number().int().min(0).max(2),
    max: z.number().optional(),
    gaps: z.boolean().optional(),
    points,
    also: z.object({ name: both, points }).optional(),
    marks: z.array(mark).optional(),
    breaks: z.array(mark).optional(),
    note: both.optional(),
    sources: z.array(source).min(1),
  })
  .strict();
const series = seriesOf(pointsFrom(1950));

const topics = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/topics' }),
  schema: z
    .object({
      id: z.string(),
      order: z.number().int(),
      icon: z.string(),
      /** The series drawn on the first page; the first one if left out. */
      headline: z.string().optional(),
      /** One of the six chapters in src/lib/chapters.ts; it gives the topic its colour. */
      chapter: z.enum(['people', 'purse', 'earth', 'wires', 'motion', 'pride']),
      /** The memorable name, the plain words for what is inside, and the one line that sums it up. */
      name: both,
      plain: both,
      line: both,
      series: z.array(series).min(1),
    })
    .strict(),
});

/** One exhibit of "पूर्वकथा", the time before 1950. It has one of three forms: a line, bars side by side, or ranges of estimates. */
const old = seriesOf(pointsFrom(1500));
const row = z.object({ hi: z.string().min(1), en: z.string().min(1), value: z.number().min(0), more: z.array(z.tuple([z.string(), z.number()])).optional() }).strict();
const range = z.object({ hi: z.string().min(1), en: z.string().min(1), year: z.string().min(4), low: z.number(), high: z.number() }).strict();
const mark2 = z.array(mark);
const before = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/before' }),
  schema: z
    .object({
      id: z.string().regex(/^[a-z0-9-]+$/),
      order: z.number().int(),
      era: z.enum(['raj', 'company', 'mughal']),
      /** The story it belongs to, and the line of that story which opens it with "इससे पहले". */
      topic: z.string(),
      line: z.string().optional(),
      /** Its name on the steps at the top of the page. Exhibits with the same name share a step. */
      step: both,
      /** The years drawn here, and on the story's own page. */
      axis: z.tuple([z.number(), z.number()]),
      long: z.tuple([z.number(), z.number()]).optional(),
      /** The land the figures cover: one of beforePage.areas in words.json. */
      area: z.string(),
      kind: z.enum(['counted', 'estimated']).default('counted'),
      take: both,
      /** The chart’s heading, where its line and the line beside it need a name of their own. */
      title: both.optional(),
      series: old.extend({ cuts: z.array(z.number()).optional() }).optional(),
      /** Added to the line on the story's own page: older estimates before it, today's figures after it. `start`: the first year that can be compared with today. */
      more: z.object({ before: z.array(z.tuple([z.number(), z.string(), z.number()])), after: z.array(z.tuple([z.number(), z.string(), z.number()])), guess: z.number(), start: z.number(), cuts: z.array(z.number()), breaks: mark2, sources: z.array(source) }).optional(),
      bars: z.object({ name: both, groups: z.array(z.object({ title: both, unit: z.string(), rows: z.array(row).min(2) })).min(1), note: both.optional(), sources: z.array(source).min(1) }).optional(),
      ranges: z.object({ name: both, unit: both, max: z.number(), rows: z.array(range).min(1), sources: z.array(source).min(1) }).optional(),
    })
    .strict()
    .refine((x) => [x.series, x.bars, x.ranges].filter(Boolean).length === 1, 'an exhibit has exactly one form'),
});

export const collections = { topics, before };
