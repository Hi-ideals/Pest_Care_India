import { createCrudController } from '../utils/crudFactory.js';

export const galleryImageController = createCrudController('galleryImage', {
  searchFields: ['title', 'category'],
  include: { service: { select: { id: true, name: true } } },
});
