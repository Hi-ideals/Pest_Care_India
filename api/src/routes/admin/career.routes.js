import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { listApplications, getApplication, updateApplication, deleteApplication } from '../../controllers/career.controller.js';
import { updateApplicationSchema } from '../../validators/career.schema.js';
import { LEAD_ROLES } from '../../constants/roles.js';

const router = Router();
router.use(authenticate, authorize(...LEAD_ROLES));

router.get('/', listApplications);
router.get('/:id', getApplication);
router.put('/:id', validate(updateApplicationSchema), updateApplication);
router.delete('/:id', deleteApplication);

export default router;
