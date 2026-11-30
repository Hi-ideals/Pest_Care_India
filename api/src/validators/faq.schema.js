import { z } from 'zod';
import { statusEnum } from './common.js';

export const createFaqSchema = z.object({
  question: z.string().trim().min(1).max(300),
  answer: z.string().trim().min(1),
  group: z.string().optional(),
  order: z.number().int().optional(),
  status: statusEnum.optional(),
  pestId: z.string().optional().nullable(),
  serviceId: z.string().optional().nullable(),
});

export const updateFaqSchema = createFaqSchema.partial();
