import { z } from 'zod';
import { statusEnum } from './common.js';

export const createBannerSchema = z.object({
  page: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1).max(200),
  subtitle: z.string().optional().nullable(),
  image: z.string().trim().min(1),
  ctaText: z.string().optional().nullable(),
  ctaLink: z.string().optional().nullable(),
  order: z.number().int().optional(),
  status: statusEnum.optional(),
});

export const updateBannerSchema = createBannerSchema.partial();
