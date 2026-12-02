import { z } from 'zod';

export const createApplicationSchema = z.object({
  name: z.string().trim().min(1).max(160),
  email: z.string().trim().email(),
  phone: z.string().trim().min(6).max(20),
  position: z.string().trim().min(1).max(160),
  experience: z.string().trim().max(100).optional().or(z.literal('')).optional(),
  message: z.string().max(2000).optional().nullable(),
});

export const updateApplicationSchema = z.object({
  status: z.enum(['NEW', 'REVIEWED', 'SHORTLISTED', 'REJECTED', 'HIRED']).optional(),
});
