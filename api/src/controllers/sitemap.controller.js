import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { env } from '../config/env.js';

const STATIC_PATHS = [
  '/',
  '/about',
  '/contact',
  '/pests',
  '/services',
  '/locations',
  '/blog',
  '/gallery',
  '/our-process',
  '/amc',
  '/careers',
  '/book-a-survey',
];

function urlEntry(loc, lastmod) {
  return `  <url>\n    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod.toISOString()}</lastmod>` : ''}\n  </url>`;
}

export const getSitemap = asyncHandler(async (req, res) => {
  const base = env.siteUrl.replace(/\/$/, '');

  const [pests, services, locations, posts] = await Promise.all([
    prisma.pest.findMany({ where: { status: 'PUBLISHED' }, select: { slug: true, updatedAt: true } }),
    prisma.service.findMany({ where: { status: 'PUBLISHED' }, select: { slug: true, updatedAt: true } }),
    prisma.location.findMany({ where: { status: 'PUBLISHED' }, select: { slug: true, updatedAt: true } }),
    prisma.blogPost.findMany({ where: { status: 'PUBLISHED' }, select: { slug: true, updatedAt: true } }),
  ]);

  const entries = [
    ...STATIC_PATHS.map((p) => urlEntry(`${base}${p}`)),
    ...pests.map((p) => urlEntry(`${base}/pests/${p.slug}`, p.updatedAt)),
    ...services.map((s) => urlEntry(`${base}/services/${s.slug}`, s.updatedAt)),
    ...locations.map((l) => urlEntry(`${base}/locations/${l.slug}`, l.updatedAt)),
    ...posts.map((b) => urlEntry(`${base}/blog/${b.slug}`, b.updatedAt)),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>`;

  res.header('Content-Type', 'application/xml');
  res.send(xml);
});

export const getRobots = asyncHandler(async (req, res) => {
  const base = env.siteUrl.replace(/\/$/, '');
  const body = ['User-agent: *', 'Allow: /', `Sitemap: ${base}/sitemap.xml`].join('\n');
  res.header('Content-Type', 'text/plain');
  res.send(body);
});
