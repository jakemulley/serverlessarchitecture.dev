import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const pages = defineCollection({
  loader: glob({
    base: './src/content',
    pattern: '**/*.{md,mdx}'
  }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    type: z.enum(['home', 'list', 'page']).default('page')
  })
})

export const collections = { pages }
