import { FileText } from 'lucide-react';
import { seoFields, STATUS_FIELD } from '../seoFields.js';

export const pagesConfig = {
  title: 'Pages',
  icon: FileText,
  tint: 'teal',
  resource: 'pages',
  queryKey: 'admin-pages',
  searchPlaceholder: 'Search pages...',
  columns: [
    { key: 'title', label: 'Title' },
    { key: 'slug', label: 'Slug' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'title', label: 'Title', type: 'text', required: true },
    { name: 'slug', label: 'Slug', type: 'text', placeholder: 'home, about, contact...' },
    {
      name: 'content',
      label: 'Content (JSON)',
      type: 'textarea',
      rows: 8,
      help: 'Free-form JSON content blocks for this page, e.g. {"heading": "...", "body": "..."}',
    },
    STATUS_FIELD,
    ...seoFields,
  ],
  transformAfterLoad: (values) => ({ ...values, content: JSON.stringify(values.content ?? {}, null, 2) }),
  transformBeforeSubmit: (values) => {
    try {
      return { ...values, content: values.content ? JSON.parse(values.content) : {} };
    } catch {
      throw new Error('Content must be valid JSON');
    }
  },
};
