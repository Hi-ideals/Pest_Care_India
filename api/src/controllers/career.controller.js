import fs from 'node:fs';
import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { sendJobApplicationNotification } from '../lib/mailer.js';

export const listApplications = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const pageSize = Math.min(Math.max(Number(req.query.pageSize) || 20, 1), 100);
  const { status, search } = req.query;

  const where = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { position: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [items, total] = await Promise.all([
    prisma.jobApplication.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
    prisma.jobApplication.count({ where }),
  ]);

  res.json({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) || 1 });
});

export const getApplication = asyncHandler(async (req, res) => {
  const application = await prisma.jobApplication.findUnique({ where: { id: req.params.id } });
  if (!application) throw ApiError.notFound();
  res.json(application);
});

export const updateApplication = asyncHandler(async (req, res) => {
  const existing = await prisma.jobApplication.findUnique({ where: { id: req.params.id } });
  if (!existing) throw ApiError.notFound();
  const application = await prisma.jobApplication.update({ where: { id: req.params.id }, data: req.body });
  res.json(application);
});

export const deleteApplication = asyncHandler(async (req, res) => {
  const existing = await prisma.jobApplication.findUnique({ where: { id: req.params.id } });
  if (!existing) throw ApiError.notFound();
  await prisma.jobApplication.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

// Public endpoint: careers page application form submission.
export const createApplicationPublic = asyncHandler(async (req, res) => {
  if (req.file && req.file.mimetype !== 'application/pdf') {
    fs.unlink(req.file.path, () => {});
    throw ApiError.badRequest('Resume must be a PDF file');
  }

  const resumeUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
  const application = await prisma.jobApplication.create({ data: { ...req.body, resumeUrl } });

  sendJobApplicationNotification(application, req.file?.path).catch((err) =>
    console.error('[mailer] failed to send job application notification', err)
  );

  res.status(201).json({ id: application.id, message: 'Thank you for applying. Our team will review your application.' });
});
