import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getSiteSettings = asyncHandler(async (req, res) => {
  const settings = await prisma.siteSetting.upsert({
    where: { id: 'singleton' },
    update: {},
    create: { id: 'singleton' },
  });
  res.json(settings);
});

export const updateSiteSettings = asyncHandler(async (req, res) => {
  const settings = await prisma.siteSetting.upsert({
    where: { id: 'singleton' },
    update: req.body,
    create: { id: 'singleton', ...req.body },
  });
  res.json(settings);
});
