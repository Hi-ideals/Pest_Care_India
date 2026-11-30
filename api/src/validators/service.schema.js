import { z } from 'zod';
import { statusEnum, seoFields, slugField } from './common.js';

export const createServiceSchema = z.object({
  name: z.string().trim().min(1).max(160),
  slug: slugField,
  type: z.enum(['RESIDENTIAL', 'COMMERCIAL', 'GENERAL']).optional(),
  icon: z.string().optional().nullable(),
  image: z.string().optional().nullable(),
  shortDescription: z.string().max(500).optional().nullable(),
  description: z.string().optional().nullable(),
  features: z.array(z.string()).optional(),
  methodology: z.any().optional().nullable(),
  featured: z.boolean().optional(),
  order: z.number().int().optional(),
  status: statusEnum.optional(),
  ...seoFields,
});

export const updateServiceSchema = createServiceSchema.partial();
