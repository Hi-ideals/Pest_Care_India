import { z } from 'zod';

export const createStatSchema = z.object({
  label: z.string().trim().min(1).max(120),
  value: z.string().trim().min(1).max(40),
  icon: z.string().optional().nullable(),
  order: z.number().int().optional(),
});

export const updateStatSchema = createStatSchema.partial();
