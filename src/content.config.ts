import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: z.object({
    order: z.number(),
    code: z.string(),
    tier: z.enum(['plenary', 'sectional']),
    tierLabelZh: z.string(),
    tierLabelEn: z.string(),
    sectionZh: z.string(),
    sectionEn: z.string(),
    titleZh: z.string(),
    titleEn: z.string(),
    speakerZh: z.string(),
    speakerEn: z.string(),
    track: z.enum(['math', 'pedagogy', 'games', 'liberal']),
    statusZh: z.string(),
    statusEn: z.string(),
    abstractZh: z.string(),
    abstractEn: z.string(),
    formula: z.string().optional(),
  }),
});

export const collections = { talks };
