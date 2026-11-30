import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.js';
import { getDashboardSummary } from '../../controllers/dashboard.controller.js';
import { ROLES } from '../../constants/roles.js';

const router = Router();
router.use(authenticate, authorize(ROLES.SUPER_ADMIN, ROLES.EDITOR, ROLES.SALES));

router.get('/', getDashboardSummary);

export default router;
