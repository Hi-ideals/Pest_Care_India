import { z } from 'zod';

export const createLeadSchema = z.object({
  name: z.string().trim().min(1).max(160),
  phone: z.string().trim().min(6).max(20),
  email: z.string().email().optional().or(z.literal('')).optional(),
  propertyType: z.enum(['RESIDENTIAL', 'COMMERCIAL', 'GENERAL']).optional(),
  message: z.string().max(2000).optional().nullable(),
  source: z.enum(['BOOK_A_SURVEY', 'CONTACT_PAGE', 'WHATSAPP', 'PHONE', 'OTHER']).optional(),
  serviceId: z.string().optional().nullable(),
  locationId: z.string().optional().nullable(),
});

export const updateLeadSchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST']).optional(),
  assignedToId: z.string().optional().nullable(),
});

export const createLeadNoteSchema = z.object({
  note: z.string().trim().min(1).max(2000),
});
