// Insights articles live as Markdown in src/content/insights/. Frontmatter is checked against this schema at build time.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60),
    description: z.string().max(170),
    dek: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    service: z.enum(['messaging', 'brand', 'websites', 'content', 'enablement']),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { insights };
