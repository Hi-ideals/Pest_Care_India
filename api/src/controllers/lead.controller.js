import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { toCsv } from '../utils/csv.js';
import { sendLeadNotification } from '../lib/mailer.js';

const include = {
  service: { select: { id: true, name: true } },
  location: { select: { id: true, name: true } },
  assignedTo: { select: { id: true, name: true } },
  notes: { orderBy: { createdAt: 'desc' }, include: { author: { select: { id: true, name: true } } } },
};

export const listLeads = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const pageSize = Math.min(Math.max(Number(req.query.pageSize) || 20, 1), 100);
  const { status, search, assignedToId } = req.query;

  const where = {};
  if (status) where.status = status;
  if (assignedToId) where.assignedToId = assignedToId;
  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { phone: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [items, total] = await Promise.all([
    prisma.lead.findMany({ where, include, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
    prisma.lead.count({ where }),
  ]);

  res.json({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) || 1 });
});

export const getLead = asyncHandler(async (req, res) => {
  const lead = await prisma.lead.findUnique({ where: { id: req.params.id }, include });
  if (!lead) throw ApiError.notFound();
  res.json(lead);
});

export const updateLead = asyncHandler(async (req, res) => {
  const existing = await prisma.lead.findUnique({ where: { id: req.params.id } });
  if (!existing) throw ApiError.notFound();
  const lead = await prisma.lead.update({ where: { id: req.params.id }, data: req.body, include });
  res.json(lead);
});

export const addLeadNote = asyncHandler(async (req, res) => {
  const lead = await prisma.lead.findUnique({ where: { id: req.params.id } });
  if (!lead) throw ApiError.notFound();

  await prisma.leadNote.create({
    data: { leadId: lead.id, note: req.body.note, authorId: req.user.id },
  });

  const updated = await prisma.lead.findUnique({ where: { id: lead.id }, include });
  res.status(201).json(updated);
});

export const deleteLead = asyncHandler(async (req, res) => {
  const existing = await prisma.lead.findUnique({ where: { id: req.params.id } });
  if (!existing) throw ApiError.notFound();
  await prisma.lead.delete({ where: { id: req.params.id } });
  res.status(204).end();
});

export const exportLeadsCsv = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const where = status ? { status } : {};

  const leads = await prisma.lead.findMany({
    where,
    include: { service: true, location: true, assignedTo: true },
    orderBy: { createdAt: 'desc' },
  });

  const csv = toCsv(leads, [
    { label: 'Name', value: 'name' },
    { label: 'Phone', value: 'phone' },
    { label: 'Email', value: 'email' },
    { label: 'Property Type', value: 'propertyType' },
    { label: 'Service', value: (l) => l.service?.name || '' },
    { label: 'Location', value: (l) => l.location?.name || '' },
    { label: 'Source', value: 'source' },
    { label: 'Status', value: 'status' },
    { label: 'Assigned To', value: (l) => l.assignedTo?.name || '' },
    { label: 'Message', value: 'message' },
    { label: 'Created At', value: (l) => l.createdAt.toISOString() },
  ]);

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="leads.csv"');
  res.send(csv);
});

// Public endpoint: "Book a survey" / contact form submission.
export const createLeadPublic = asyncHandler(async (req, res) => {
  const lead = await prisma.lead.create({ data: req.body });
  sendLeadNotification(lead).catch((err) => console.error('[mailer] failed to send lead notification', err));
  res.status(201).json({ id: lead.id, message: 'Thank you, our team will contact you shortly.' });
});
