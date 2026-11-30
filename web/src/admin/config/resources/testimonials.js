import { Quote } from 'lucide-react';
import { STATUS_FIELD } from '../seoFields.js';

export const testimonialsConfig = {
  title: 'Testimonials',
  icon: Quote,
  tint: 'pink',
  resource: 'testimonials',
  queryKey: 'admin-testimonials',
  searchPlaceholder: 'Search testimonials...',
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'company', label: 'Company' },
    { key: 'rating', label: 'Rating' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'designation', label: 'Designation', type: 'text' },
    { name: 'company', label: 'Company / City', type: 'text' },
    { name: 'avatar', label: 'Avatar', type: 'image' },
    { name: 'content', label: 'Testimonial', type: 'textarea', rows: 3, required: true },
    {
      name: 'rating',
      label: 'Rating',
      type: 'select',
      options: [1, 2, 3, 4, 5].map((n) => ({ value: n, label: `${n} star${n > 1 ? 's' : ''}` })),
      defaultValue: 5,
    },
    { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
    { name: 'featured', label: 'Show on Homepage', type: 'switch' },
    STATUS_FIELD,
  ],
};
