import { Bug } from 'lucide-react';
import { seoFields, STATUS_FIELD } from '../seoFields.js';

export const pestsConfig = {
  title: 'Pests',
  icon: Bug,
  tint: 'red',
  resource: 'pests',
  queryKey: 'admin-pests',
  searchPlaceholder: 'Search pests...',
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'slug', label: 'Slug' },
    { key: 'featured', label: 'Featured', render: (row) => (row.featured ? 'Yes' : 'No') },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'slug', label: 'Slug', type: 'text', placeholder: 'auto-generated if left blank' },
    { name: 'image', label: 'Image', type: 'image' },
    { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 2 },
    { name: 'description', label: 'Description', type: 'textarea', rows: 4 },
    { name: 'commonSigns', label: 'Common Signs', type: 'textarea', rows: 3 },
    { name: 'treatment', label: 'Treatment Approach', type: 'textarea', rows: 3 },
    { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
    { name: 'featured', label: 'Show on Homepage', type: 'switch' },
    STATUS_FIELD,
    ...seoFields,
  ],
};
