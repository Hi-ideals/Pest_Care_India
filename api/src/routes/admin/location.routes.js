import { buildCrudRouter } from '../../utils/crudRouter.js';
import { locationController } from '../../controllers/location.controller.js';
import { createLocationSchema, updateLocationSchema } from '../../validators/location.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

export default buildCrudRouter({
  controller: locationController,
  createSchema: createLocationSchema,
  updateSchema: updateLocationSchema,
  roles: CONTENT_ROLES,
});
