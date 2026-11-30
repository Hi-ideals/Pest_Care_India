import { buildCrudRouter } from '../../utils/crudRouter.js';
import { bannerController } from '../../controllers/banner.controller.js';
import { createBannerSchema, updateBannerSchema } from '../../validators/banner.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

export default buildCrudRouter({
  controller: bannerController,
  createSchema: createBannerSchema,
  updateSchema: updateBannerSchema,
  roles: CONTENT_ROLES,
});
