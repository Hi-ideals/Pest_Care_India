import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';

export function buildCrudRouter({ controller, createSchema, updateSchema, roles }) {
  const router = Router();
  router.use(authenticate, authorize(...roles));
  router.get('/', controller.list);
  router.get('/:id', controller.getOne);
  router.post('/', validate(createSchema), controller.create);
  router.put('/:id', validate(updateSchema), controller.update);
  router.delete('/:id', controller.remove);
  return router;
}
