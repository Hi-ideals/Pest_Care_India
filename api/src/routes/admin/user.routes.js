import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { listUsers, getUser, createUser, updateUser, deleteUser } from '../../controllers/user.controller.js';
import { createUserSchema, updateUserSchema } from '../../validators/user.schema.js';
import { ROLES } from '../../constants/roles.js';

const router = Router();
router.use(authenticate, authorize(ROLES.SUPER_ADMIN));

router.get('/', listUsers);
router.get('/:id', getUser);
router.post('/', validate(createUserSchema), createUser);
router.put('/:id', validate(updateUserSchema), updateUser);
router.delete('/:id', deleteUser);

export default router;
