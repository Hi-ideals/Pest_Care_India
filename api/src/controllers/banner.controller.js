import { createCrudController } from '../utils/crudFactory.js';

export const bannerController = createCrudController('banner', {
  searchFields: ['title', 'page'],
});
