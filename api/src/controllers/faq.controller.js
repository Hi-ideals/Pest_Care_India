import { createCrudController } from '../utils/crudFactory.js';

export const faqController = createCrudController('faq', {
  searchFields: ['question', 'answer', 'group'],
  include: { pest: { select: { id: true, name: true } }, service: { select: { id: true, name: true } } },
});
