import { buildCrudRouter } from '../../utils/crudRouter.js';
import { pestController } from '../../controllers/pest.controller.js';
import { createPestSchema, updatePestSchema } from '../../validators/pest.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

export default buildCrudRouter({
  controller: pestController,
  createSchema: createPestSchema,
  updateSchema: updatePestSchema,
  roles: CONTENT_ROLES,
});
