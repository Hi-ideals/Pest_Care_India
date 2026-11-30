import { MapPin } from 'lucide-react';
import { seoFields, STATUS_FIELD } from '../seoFields.js';

export const locationsConfig = {
  title: 'Locations',
  icon: MapPin,
  tint: 'green',
  resource: 'locations',
  queryKey: 'admin-locations',
  searchPlaceholder: 'Search locations...',
  columns: [
    { key: 'name', label: 'City' },
    { key: 'state', label: 'State' },
    { key: 'featured', label: 'Featured', render: (row) => (row.featured ? 'Yes' : 'No') },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'name', label: 'City Name', type: 'text', required: true },
    { name: 'slug', label: 'Slug', type: 'text', placeholder: 'auto-generated if left blank' },
    { name: 'state', label: 'State', type: 'text' },
    { name: 'address', label: 'Office Address', type: 'text' },
    { name: 'phone', label: 'Local Phone', type: 'text' },
    { name: 'image', label: 'Image', type: 'image' },
    { name: 'description', label: 'Description', type: 'textarea', rows: 4 },
    { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
    { name: 'featured', label: 'Show on Homepage', type: 'switch' },
    STATUS_FIELD,
    ...seoFields,
  ],
};
