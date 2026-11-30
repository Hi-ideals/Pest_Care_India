import { createCrudController } from '../utils/crudFactory.js';
import { slugify } from '../utils/slugify.js';

export const pageController = createCrudController('page', {
  searchFields: ['title', 'slug'],
  defaultOrderBy: { title: 'asc' },
  beforeCreate: (data) => ({ ...data, slug: data.slug || slugify(data.title) }),
});
