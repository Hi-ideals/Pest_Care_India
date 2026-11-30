import { createCrudController } from '../utils/crudFactory.js';
import { slugify } from '../utils/slugify.js';

export const serviceController = createCrudController('service', {
  searchFields: ['name', 'shortDescription'],
  beforeCreate: (data) => ({ ...data, slug: data.slug || slugify(data.name) }),
});
