import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** <title> tag, used as-is (brand included); falls back to `title · Pal Art` */
      seoTitle: z.string().optional(),
      date: z.coerce.date(),
      excerpt: z.string(),
      cover: image(),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({ title: z.string() }),
});

export const collections = { blog, legal };
