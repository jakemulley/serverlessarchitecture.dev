import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const pages = defineCollection({
  loader: glob({
    base: './src/content',
    pattern: '**/*.md',
  }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    type: z.enum(['home', 'list', 'page']).default('page'),
  }),
});

export const collections = { pages };
