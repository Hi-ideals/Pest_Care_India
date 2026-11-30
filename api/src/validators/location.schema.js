import { z } from 'zod';
import { statusEnum, seoFields, slugField } from './common.js';

export const createLocationSchema = z.object({
  name: z.string().trim().min(1).max(160),
  slug: slugField,
  state: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  image: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  featured: z.boolean().optional(),
  order: z.number().int().optional(),
  status: statusEnum.optional(),
  ...seoFields,
});

export const updateLocationSchema = createLocationSchema.partial();
