import { z } from 'zod';
import { statusEnum } from './common.js';

export const createTestimonialSchema = z.object({
  name: z.string().trim().min(1).max(160),
  designation: z.string().optional().nullable(),
  company: z.string().optional().nullable(),
  avatar: z.string().optional().nullable(),
  content: z.string().trim().min(1),
  rating: z.number().int().min(1).max(5).optional(),
  featured: z.boolean().optional(),
  order: z.number().int().optional(),
  status: statusEnum.optional(),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();
