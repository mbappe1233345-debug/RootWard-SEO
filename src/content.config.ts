import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    keyword: z.string(),
    topic: z.enum(['daycare', 'cleaning']),
    answer: z.string(),
    updated: z.coerce.date(),
    product: z.object({
      name: z.string(),
      url: z.string().url(),
      blurb: z.string(),
      cta: z.string(),
    }),
    related: z.array(z.string()).min(2).max(3),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(4).max(6),
    sources: z.array(z.object({ title: z.string(), url: z.string().url(), note: z.string().optional() })).min(1),
  }),
});

export const collections = { guides };
