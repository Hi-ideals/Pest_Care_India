import { buildCrudRouter } from '../../utils/crudRouter.js';
import { serviceController } from '../../controllers/service.controller.js';
import { createServiceSchema, updateServiceSchema } from '../../validators/service.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

export default buildCrudRouter({
  controller: serviceController,
  createSchema: createServiceSchema,
  updateSchema: updateServiceSchema,
  roles: CONTENT_ROLES,
});
