import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { getSiteSettings, updateSiteSettings } from '../../controllers/siteSetting.controller.js';
import { updateSiteSettingSchema } from '../../validators/siteSetting.schema.js';
import { ROLES } from '../../constants/roles.js';

const router = Router();
router.use(authenticate, authorize(ROLES.SUPER_ADMIN));

router.get('/', getSiteSettings);
router.put('/', validate(updateSiteSettingSchema), updateSiteSettings);

export default router;
