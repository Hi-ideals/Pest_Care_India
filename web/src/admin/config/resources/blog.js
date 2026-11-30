import { Newspaper, FolderTree } from 'lucide-react';
import { seoFields, STATUS_FIELD } from '../seoFields.js';

export const blogCategoriesConfig = {
  title: 'Blog Categories',
  icon: FolderTree,
  tint: 'orange',
  resource: 'blog-posts/categories',
  queryKey: 'admin-blog-categories',
  hasStatus: false,
  searchPlaceholder: 'Search categories...',
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'slug', label: 'Slug' },
  ],
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'slug', label: 'Slug', type: 'text', placeholder: 'auto-generated if left blank' },
  ],
};

export const blogPostsConfig = {
  title: 'Blog Posts',
  icon: Newspaper,
  tint: 'orange',
  resource: 'blog-posts',
  queryKey: 'admin-blog-posts',
  searchPlaceholder: 'Search posts...',
  columns: [
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category', render: (row) => row.category?.name || '—' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'title', label: 'Title', type: 'text', required: true },
    { name: 'slug', label: 'Slug', type: 'text', placeholder: 'auto-generated if left blank' },
    { name: 'excerpt', label: 'Excerpt', type: 'textarea', rows: 2 },
    { name: 'coverImage', label: 'Cover Image', type: 'image' },
    {
      name: 'categoryId',
      label: 'Category',
      type: 'relation',
      relation: { resource: 'blog-posts/categories' },
    },
    { name: 'content', label: 'Content (HTML)', type: 'textarea', rows: 8, help: 'Basic HTML tags are supported (p, h2, ul, a...).' },
    { name: 'tags', label: 'Tags', type: 'tags', help: 'Comma-separated' },
    STATUS_FIELD,
    ...seoFields,
  ],
  transformAfterLoad: (values) => ({ ...values, categoryId: values.categoryId || values.category?.id || '' }),
};
