import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Reads the published writeups straight from the vault folder (one level up).
const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: '../writeups/published' }),
  schema: z.object({
    title: z.string(),
    platform: z.string().optional(),
    os: z.string().optional(),
    difficulty: z.string().optional(),
    status: z.string().optional(),
    date: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    summary: z.string().optional(),
  }),
});

export const collections = { writeups };
