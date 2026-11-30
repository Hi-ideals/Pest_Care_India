import { createCrudController } from '../utils/crudFactory.js';
import { slugify } from '../utils/slugify.js';

export const locationController = createCrudController('location', {
  searchFields: ['name', 'state', 'description'],
  beforeCreate: (data) => ({ ...data, slug: data.slug || slugify(data.name) }),
});
