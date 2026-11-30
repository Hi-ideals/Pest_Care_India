import { z } from 'zod';
import { statusEnum, seoFields, slugField } from './common.js';

export const createPestSchema = z.object({
  name: z.string().trim().min(1).max(160),
  slug: slugField,
  image: z.string().optional().nullable(),
  shortDescription: z.string().max(500).optional().nullable(),
  description: z.string().optional().nullable(),
  commonSigns: z.string().optional().nullable(),
  treatment: z.string().optional().nullable(),
  featured: z.boolean().optional(),
  order: z.number().int().optional(),
  status: statusEnum.optional(),
  ...seoFields,
});

export const updatePestSchema = createPestSchema.partial();
