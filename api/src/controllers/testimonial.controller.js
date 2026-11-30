import { createCrudController } from '../utils/crudFactory.js';

export const testimonialController = createCrudController('testimonial', {
  searchFields: ['name', 'company', 'content'],
});
