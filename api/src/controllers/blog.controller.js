import { createCrudController } from '../utils/crudFactory.js';
import { slugify } from '../utils/slugify.js';

export const blogCategoryController = createCrudController('blogCategory', {
  searchFields: ['name'],
  defaultOrderBy: { name: 'asc' },
  supportsStatus: false,
  beforeCreate: (data) => ({ ...data, slug: data.slug || slugify(data.name) }),
});

export const blogPostController = createCrudController('blogPost', {
  searchFields: ['title', 'excerpt', 'content'],
  defaultOrderBy: { createdAt: 'desc' },
  include: { author: { select: { id: true, name: true } }, category: true },
  beforeCreate: (data, req) => ({
    ...data,
    slug: data.slug || slugify(data.title),
    authorId: data.authorId || req.user.id,
  }),
});
