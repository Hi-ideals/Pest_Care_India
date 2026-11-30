import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboardSummary = asyncHandler(async (req, res) => {
  const [pests, services, locations, blogPosts, testimonials, totalLeads, newLeads, draftContent] = await Promise.all([
    prisma.pest.count(),
    prisma.service.count(),
    prisma.location.count(),
    prisma.blogPost.count(),
    prisma.testimonial.count(),
    prisma.lead.count(),
    prisma.lead.count({ where: { status: 'NEW' } }),
    Promise.all([
      prisma.pest.count({ where: { status: 'DRAFT' } }),
      prisma.service.count({ where: { status: 'DRAFT' } }),
      prisma.location.count({ where: { status: 'DRAFT' } }),
      prisma.blogPost.count({ where: { status: 'DRAFT' } }),
    ]).then((counts) => counts.reduce((a, b) => a + b, 0)),
  ]);

  const recentLeads = await prisma.lead.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
    select: { id: true, name: true, phone: true, status: true, source: true, createdAt: true },
  });

  res.json({
    counts: { pests, services, locations, blogPosts, testimonials, totalLeads, newLeads, draftContent },
    recentLeads,
  });
});
