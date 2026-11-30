import { Router } from 'express';
import pestRoutes from './pest.routes.js';
import serviceRoutes from './service.routes.js';
import locationRoutes from './location.routes.js';
import blogRoutes from './blog.routes.js';
import faqRoutes from './faq.routes.js';
import testimonialRoutes from './testimonial.routes.js';
import bannerRoutes from './banner.routes.js';
import galleryImageRoutes from './galleryImage.routes.js';
import statRoutes from './stat.routes.js';
import pageRoutes from './page.routes.js';
import siteSettingRoutes from './siteSetting.routes.js';
import menuRoutes from './menu.routes.js';
import mediaRoutes from './media.routes.js';
import userRoutes from './user.routes.js';
import leadRoutes from './lead.routes.js';
import dashboardRoutes from './dashboard.routes.js';

const router = Router();

router.use('/pests', pestRoutes);
router.use('/services', serviceRoutes);
router.use('/locations', locationRoutes);
router.use('/blog-posts', blogRoutes);
router.use('/faqs', faqRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/banners', bannerRoutes);
router.use('/gallery', galleryImageRoutes);
router.use('/stats', statRoutes);
router.use('/pages', pageRoutes);
router.use('/site-settings', siteSettingRoutes);
router.use('/menus', menuRoutes);
router.use('/media', mediaRoutes);
router.use('/users', userRoutes);
router.use('/leads', leadRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
