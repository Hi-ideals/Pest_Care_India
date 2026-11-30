import { z } from 'zod';
import { statusEnum } from './common.js';

export const createGalleryImageSchema = z.object({
  title: z.string().trim().optional().nullable(),
  image: z.string().trim().min(1),
  category: z.string().trim().optional().nullable(),
  serviceId: z.string().trim().optional().nullable(),
  order: z.number().int().optional(),
  status: statusEnum.optional(),
});

export const updateGalleryImageSchema = createGalleryImageSchema.partial();
