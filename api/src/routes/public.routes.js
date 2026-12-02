import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { validate } from '../middlewares/validate.js';
import { createLeadSchema } from '../validators/lead.schema.js';
import { createApplicationSchema } from '../validators/career.schema.js';
import { createLeadPublic } from '../controllers/lead.controller.js';
import { createApplicationPublic } from '../controllers/career.controller.js';
import { upload } from '../lib/upload.js';
import {
  listPests,
  getPest,
  listServices,
  getService,
  listLocations,
  getLocation,
  listBlogCategories,
  listBlogPosts,
  getBlogPost,
  listFaqs,
  listTestimonials,
  listBanners,
  listGalleryImages,
  listStats,
  getMenu,
  getSiteSettings,
  getPage,
} from '../controllers/public.controller.js';

const router = Router();

const leadLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });
const careerLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });

router.get('/pests', listPests);
router.get('/pests/:slug', getPest);
router.get('/services', listServices);
router.get('/services/:slug', getService);
router.get('/locations', listLocations);
router.get('/locations/:slug', getLocation);
router.get('/blog-categories', listBlogCategories);
router.get('/blog-posts', listBlogPosts);
router.get('/blog-posts/:slug', getBlogPost);
router.get('/faqs', listFaqs);
router.get('/testimonials', listTestimonials);
router.get('/banners', listBanners);
router.get('/gallery', listGalleryImages);
router.get('/stats', listStats);
router.get('/menus/:location', getMenu);
router.get('/site-settings', getSiteSettings);
router.get('/pages/:slug', getPage);
router.post('/leads', leadLimiter, validate(createLeadSchema), createLeadPublic);
router.post(
  '/careers',
  careerLimiter,
  upload.single('resume'),
  validate(createApplicationSchema),
  createApplicationPublic
);

export default router;
