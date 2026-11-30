import { z } from 'zod';
import { statusEnum, seoFields, slugField } from './common.js';

export const createBlogCategorySchema = z.object({
  name: z.string().trim().min(1).max(160),
  slug: slugField,
});

export const updateBlogCategorySchema = createBlogCategorySchema.partial();

export const createBlogPostSchema = z.object({
  title: z.string().trim().min(1).max(200),
  slug: slugField,
  excerpt: z.string().max(500).optional().nullable(),
  content: z.string().optional().nullable(),
  coverImage: z.string().optional().nullable(),
  tags: z.array(z.string()).optional(),
  status: statusEnum.optional(),
  publishedAt: z.coerce.date().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  authorId: z.string().optional().nullable(),
  ...seoFields,
});

export const updateBlogPostSchema = createBlogPostSchema.partial();
