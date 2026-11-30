import { z } from 'zod';
import { statusEnum, seoFields, slugField } from './common.js';

export const createPageSchema = z.object({
  slug: slugField,
  title: z.string().trim().min(1).max(200),
  content: z.any().optional().nullable(),
  status: statusEnum.optional(),
  ...seoFields,
});

export const updatePageSchema = createPageSchema.partial();
