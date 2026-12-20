import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const docsLoader = (productId: string) =>
  glob({
    pattern: '**/[^_]*.{md,mdx}',
    base: `./src/content/${productId}`,
    generateId: ({ entry }) => entry,
  });

const baseDocSchema = z.object({
  title: z.string().min(1, 'Title cannot be empty'),
  navTitle: z.string().optional(),
  description: z.string().optional().default('Documentation'),
  keywords: z.array(z.string()).optional().default([]),
  lastUpdated: z.date().optional(),
  category: z.string().optional(),
});

const moatCollection = defineCollection({
  loader: docsLoader('moat'),
  schema: baseDocSchema.extend({
    // Moat-specific fields can go here
  }),
});

const keepCollection = defineCollection({
  loader: docsLoader('keep'),
  schema: baseDocSchema.extend({
    // Keep-specific fields can go here
  }),
});

const gatekeeperCollection = defineCollection({
  loader: docsLoader('gatekeeper'),
  schema: baseDocSchema.extend({
    // Gatekeeper-specific fields can go here
  }),
});

export const collections = {
  moat: moatCollection,
  keep: keepCollection,
  gatekeeper: gatekeeperCollection,
};
