import fs from 'node:fs/promises';
import path from 'node:path';
import { prisma } from '../lib/prisma.js';
import { uploadRoot } from '../lib/upload.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

export const listMedia = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const pageSize = Math.min(Math.max(Number(req.query.pageSize) || 24, 1), 100);
  const { search } = req.query;

  const where = search
    ? { OR: [{ filename: { contains: search, mode: 'insensitive' } }, { alt: { contains: search, mode: 'insensitive' } }] }
    : {};

  const [items, total] = await Promise.all([
    prisma.media.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
    prisma.media.count({ where }),
  ]);

  res.json({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) || 1 });
});

export const uploadMedia = asyncHandler(async (req, res) => {
  if (!req.file) throw ApiError.badRequest('No file uploaded');

  const media = await prisma.media.create({
    data: {
      url: `/uploads/${req.file.filename}`,
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      alt: req.body.alt || null,
      uploadedById: req.user.id,
    },
  });

  res.status(201).json(media);
});

export const deleteMedia = asyncHandler(async (req, res) => {
  const existing = await prisma.media.findUnique({ where: { id: req.params.id } });
  if (!existing) throw ApiError.notFound();

  await prisma.media.delete({ where: { id: req.params.id } });

  const filePath = path.join(uploadRoot, existing.filename);
  await fs.unlink(filePath).catch(() => {});

  res.status(204).end();
});
