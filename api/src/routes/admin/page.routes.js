import { buildCrudRouter } from '../../utils/crudRouter.js';
import { pageController } from '../../controllers/page.controller.js';
import { createPageSchema, updatePageSchema } from '../../validators/page.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

export default buildCrudRouter({
  controller: pageController,
  createSchema: createPageSchema,
  updateSchema: updatePageSchema,
  roles: CONTENT_ROLES,
});
