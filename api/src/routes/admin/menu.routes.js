import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { listMenus, getMenuByLocation, replaceMenuItems, deleteMenuItem } from '../../controllers/menu.controller.js';
import { replaceMenuItemsSchema } from '../../validators/menu.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

const router = Router();
router.use(authenticate, authorize(...CONTENT_ROLES));

router.get('/', listMenus);
router.get('/:location', getMenuByLocation);
router.put('/:location/items', validate(replaceMenuItemsSchema), replaceMenuItems);
router.delete('/items/:itemId', deleteMenuItem);

export default router;
