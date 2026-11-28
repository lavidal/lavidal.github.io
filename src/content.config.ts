import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPIC_IDS } from './data/topics';

const topicEnum = z.enum(TOPIC_IDS);

export const WRITING_STATUSES = ['exploration', 'proof-sketch', 'verified'] as const;
export type WritingStatus = (typeof WRITING_STATUSES)[number];

export const PROJECT_STATUSES = ['active', 'shipped', 'archived'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topics: z.array(topicEnum).min(1),
    lang: z.enum(['en', 'zh']).default('en'),
    draft: z.boolean().default(false),
    status: z.enum(WRITING_STATUSES).optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    topics: z.array(topicEnum).min(1),
    stack: z.array(z.string()).min(1),
    status: z.enum(PROJECT_STATUSES),
    visibility: z.enum(['public', 'private']),
    repo: z.url().optional(),
    url: z.url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, projects };
