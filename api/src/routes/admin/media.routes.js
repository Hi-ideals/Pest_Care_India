import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.js';
import { listMedia, uploadMedia, deleteMedia } from '../../controllers/media.controller.js';
import { upload } from '../../lib/upload.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

const router = Router();
router.use(authenticate, authorize(...CONTENT_ROLES));

router.get('/', listMedia);
router.post('/', upload.single('file'), uploadMedia);
router.delete('/:id', deleteMedia);

export default router;
