import { buildCrudRouter } from '../../utils/crudRouter.js';
import { galleryImageController } from '../../controllers/galleryImage.controller.js';
import { createGalleryImageSchema, updateGalleryImageSchema } from '../../validators/galleryImage.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

export default buildCrudRouter({
  controller: galleryImageController,
  createSchema: createGalleryImageSchema,
  updateSchema: updateGalleryImageSchema,
  roles: CONTENT_ROLES,
});
