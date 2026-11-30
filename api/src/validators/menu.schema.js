import { z } from 'zod';

const menuItemSchema = z.object({
  id: z.string().optional(),
  label: z.string().trim().min(1).max(120),
  url: z.string().trim().min(1),
  order: z.number().int().optional(),
  openInNewTab: z.boolean().optional(),
  parentId: z.string().optional().nullable(),
});

export const replaceMenuItemsSchema = z.object({
  items: z.array(menuItemSchema),
});
