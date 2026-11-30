import { Wrench } from 'lucide-react';
import { seoFields, STATUS_FIELD } from '../seoFields.js';

export const servicesConfig = {
  title: 'Services',
  icon: Wrench,
  tint: 'sky',
  resource: 'services',
  queryKey: 'admin-services',
  searchPlaceholder: 'Search services...',
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'type', label: 'Type' },
    { key: 'featured', label: 'Featured', render: (row) => (row.featured ? 'Yes' : 'No') },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'slug', label: 'Slug', type: 'text', placeholder: 'auto-generated if left blank' },
    {
      name: 'type',
      label: 'Type',
      type: 'select',
      options: [
        { value: 'GENERAL', label: 'General' },
        { value: 'RESIDENTIAL', label: 'Residential' },
        { value: 'COMMERCIAL', label: 'Commercial' },
      ],
      defaultValue: 'GENERAL',
    },
    { name: 'image', label: 'Image', type: 'image' },
    { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 2 },
    { name: 'description', label: 'Description', type: 'textarea', rows: 4 },
    { name: 'features', label: 'Features', type: 'tags', help: 'Comma-separated bullet points' },
    {
      name: 'methodology',
      label: 'Methodology Steps (JSON)',
      type: 'textarea',
      rows: 8,
      help: 'Optional numbered process steps shown on the service page, e.g. [{"title": "Inspection", "description": "..."}]',
    },
    { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
    { name: 'featured', label: 'Show on Homepage', type: 'switch' },
    STATUS_FIELD,
    ...seoFields,
  ],
  transformAfterLoad: (values) => ({
    ...values,
    methodology: values.methodology ? JSON.stringify(values.methodology, null, 2) : '',
  }),
  transformBeforeSubmit: (values) => {
    if (!values.methodology) return { ...values, methodology: null };
    try {
      return { ...values, methodology: JSON.parse(values.methodology) };
    } catch {
      throw new Error('Methodology must be valid JSON');
    }
  },
};
