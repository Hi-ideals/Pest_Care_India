import { createCrudController } from '../utils/crudFactory.js';

export const statController = createCrudController('stat', {
  searchFields: ['label', 'value'],
  supportsStatus: false,
});
