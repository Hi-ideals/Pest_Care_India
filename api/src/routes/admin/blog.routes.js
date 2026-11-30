import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { blogCategoryController, blogPostController } from '../../controllers/blog.controller.js';
import {
  createBlogCategorySchema,
  updateBlogCategorySchema,
  createBlogPostSchema,
  updateBlogPostSchema,
} from '../../validators/blog.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

const router = Router();
router.use(authenticate, authorize(...CONTENT_ROLES));

router.get('/categories', blogCategoryController.list);
router.get('/categories/:id', blogCategoryController.getOne);
router.post('/categories', validate(createBlogCategorySchema), blogCategoryController.create);
router.put('/categories/:id', validate(updateBlogCategorySchema), blogCategoryController.update);
router.delete('/categories/:id', blogCategoryController.remove);

router.get('/', blogPostController.list);
router.get('/:id', blogPostController.getOne);
router.post('/', validate(createBlogPostSchema), blogPostController.create);
router.put('/:id', validate(updateBlogPostSchema), blogPostController.update);
router.delete('/:id', blogPostController.remove);

export default router;
