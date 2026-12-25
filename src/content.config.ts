import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Every text on the site exists in both languages; an empty one stops the build. */
const both = z.object({ hi: z.string().min(1), en: z.string().min(1) });
/** One figure: [the year it is drawn at, the year as the source writes it, the value]. */
const point = z.tuple([z.number().min(1950).max(2100), z.string().min(4), z.number()]);
const points = z
  .array(point)
  .min(2)
  .refine((list) => list.every((p, i) => i === 0 || p[0] > list[i - 1]![0]), 'years must rise, with no year twice');
const mark = z.object({ x: z.number(), hi: z.string().min(1), en: z.string().min(1), below: z.boolean().optional() });

const series = z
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
    sources: z.array(z.object({ name: both, url: z.url() })).min(1),
  })
  .strict();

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

export const collections = { topics };
