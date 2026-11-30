import { buildCrudRouter } from '../../utils/crudRouter.js';
import { faqController } from '../../controllers/faq.controller.js';
import { createFaqSchema, updateFaqSchema } from '../../validators/faq.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

export default buildCrudRouter({
  controller: faqController,
  createSchema: createFaqSchema,
  updateSchema: updateFaqSchema,
  roles: CONTENT_ROLES,
});
