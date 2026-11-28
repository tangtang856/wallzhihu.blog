// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    keywords: z.string().optional(),
    h1: z.string().optional(),
    category: z.string().default('深度专栏'),
    date: z.string().default('2026-11-28'),
    author: z.string().default('WallZhihu 评测编辑部'),
    summary: z.string().optional(),
    faqs: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })).nullable().optional().default([]),
  }),
});

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    keywords: z.string().optional(),
    h1: z.string().optional(),
    category: z.string().default('实战教程'),
    date: z.string().default('2026-11-28'),
    author: z.string().default('WallZhihu 评测编辑部'),
    summary: z.string().optional(),
    faqs: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })).nullable().optional().default([]),
  }),
});

export const collections = { blog, guides };
