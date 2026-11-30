import { buildCrudRouter } from '../../utils/crudRouter.js';
import { statController } from '../../controllers/stat.controller.js';
import { createStatSchema, updateStatSchema } from '../../validators/stat.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

export default buildCrudRouter({
  controller: statController,
  createSchema: createStatSchema,
  updateSchema: updateStatSchema,
  roles: CONTENT_ROLES,
});
