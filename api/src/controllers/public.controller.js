import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

const PUBLISHED = { status: 'PUBLISHED' };

export const listPests = asyncHandler(async (req, res) => {
  const where = { ...PUBLISHED, ...(req.query.featured === 'true' ? { featured: true } : {}) };
  const pests = await prisma.pest.findMany({ where, orderBy: { order: 'asc' } });
  res.json({ items: pests });
});

export const getPest = asyncHandler(async (req, res) => {
  const pest = await prisma.pest.findFirst({
    where: { slug: req.params.slug, ...PUBLISHED },
    include: { faqs: { where: PUBLISHED, orderBy: { order: 'asc' } } },
  });
  if (!pest) throw ApiError.notFound();
  res.json(pest);
});

export const listServices = asyncHandler(async (req, res) => {
  const where = { ...PUBLISHED, ...(req.query.type ? { type: req.query.type } : {}) };
  const services = await prisma.service.findMany({ where, orderBy: { order: 'asc' } });
  res.json({ items: services });
});

export const getService = asyncHandler(async (req, res) => {
  const service = await prisma.service.findFirst({
    where: { slug: req.params.slug, ...PUBLISHED },
    include: { faqs: { where: PUBLISHED, orderBy: { order: 'asc' } } },
  });
  if (!service) throw ApiError.notFound();
  res.json(service);
});

export const listLocations = asyncHandler(async (req, res) => {
  const locations = await prisma.location.findMany({ where: PUBLISHED, orderBy: { order: 'asc' } });
  res.json({ items: locations });
});

export const getLocation = asyncHandler(async (req, res) => {
  const location = await prisma.location.findFirst({ where: { slug: req.params.slug, ...PUBLISHED } });
  if (!location) throw ApiError.notFound();
  res.json(location);
});

export const listBlogCategories = asyncHandler(async (req, res) => {
  const categories = await prisma.blogCategory.findMany({ orderBy: { name: 'asc' } });
  res.json({ items: categories });
});

export const listBlogPosts = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const pageSize = Math.min(Math.max(Number(req.query.pageSize) || 10, 1), 50);
  const where = { ...PUBLISHED, ...(req.query.category ? { category: { slug: req.query.category } } : {}) };

  const [items, total] = await Promise.all([
    prisma.blogPost.findMany({
      where,
      include: { author: { select: { id: true, name: true } }, category: true },
      orderBy: { publishedAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.blogPost.count({ where }),
  ]);

  res.json({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) || 1 });
});

export const getBlogPost = asyncHandler(async (req, res) => {
  const post = await prisma.blogPost.findFirst({
    where: { slug: req.params.slug, ...PUBLISHED },
    include: { author: { select: { id: true, name: true } }, category: true },
  });
  if (!post) throw ApiError.notFound();
  res.json(post);
});

export const listFaqs = asyncHandler(async (req, res) => {
  const where = { ...PUBLISHED, ...(req.query.group ? { group: req.query.group } : {}) };
  const faqs = await prisma.faq.findMany({ where, orderBy: { order: 'asc' } });
  res.json({ items: faqs });
});

export const listTestimonials = asyncHandler(async (req, res) => {
  const where = { ...PUBLISHED, ...(req.query.featured === 'true' ? { featured: true } : {}) };
  const testimonials = await prisma.testimonial.findMany({ where, orderBy: { order: 'asc' } });
  res.json({ items: testimonials });
});

export const listBanners = asyncHandler(async (req, res) => {
  const where = { ...PUBLISHED, page: req.query.page || 'home' };
  const banners = await prisma.banner.findMany({ where, orderBy: { order: 'asc' } });
  res.json({ items: banners });
});

export const listGalleryImages = asyncHandler(async (req, res) => {
  const where = { ...PUBLISHED, ...(req.query.category ? { category: req.query.category } : {}) };
  const items = await prisma.galleryImage.findMany({
    where,
    include: { service: { select: { id: true, name: true, slug: true } } },
    orderBy: { order: 'asc' },
  });
  res.json({ items });
});

export const listStats = asyncHandler(async (req, res) => {
  const stats = await prisma.stat.findMany({ orderBy: { order: 'asc' } });
  res.json({ items: stats });
});

export const getMenu = asyncHandler(async (req, res) => {
  const location = req.params.location.toUpperCase();
  const menu = await prisma.menu.findUnique({
    where: { location },
    include: {
      items: {
        where: { parentId: null },
        orderBy: { order: 'asc' },
        include: { children: { orderBy: { order: 'asc' } } },
      },
    },
  });
  res.json(menu || { location, items: [] });
});

export const getSiteSettings = asyncHandler(async (req, res) => {
  const settings = await prisma.siteSetting.findUnique({ where: { id: 'singleton' } });
  res.json(settings || {});
});

export const getPage = asyncHandler(async (req, res) => {
  const page = await prisma.page.findFirst({ where: { slug: req.params.slug, ...PUBLISHED } });
  if (!page) throw ApiError.notFound();
  res.json(page);
});
