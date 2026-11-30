import { buildCrudRouter } from '../../utils/crudRouter.js';
import { testimonialController } from '../../controllers/testimonial.controller.js';
import { createTestimonialSchema, updateTestimonialSchema } from '../../validators/testimonial.schema.js';
import { CONTENT_ROLES } from '../../constants/roles.js';

export default buildCrudRouter({
  controller: testimonialController,
  createSchema: createTestimonialSchema,
  updateSchema: updateTestimonialSchema,
  roles: CONTENT_ROLES,
});
