import { createCrudController } from '../utils/crudFactory.js';
import { slugify } from '../utils/slugify.js';

export const pestController = createCrudController('pest', {
  searchFields: ['name', 'shortDescription'],
  beforeCreate: (data) => ({ ...data, slug: data.slug || slugify(data.name) }),
});
