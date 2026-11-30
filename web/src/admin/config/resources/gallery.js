import { createElement } from 'react';
import { GalleryHorizontal } from 'lucide-react';
import { STATUS_FIELD } from '../seoFields.js';
import { assetUrl } from '../../../lib/assetUrl.js';

export const galleryConfig = {
  title: 'Gallery',
  icon: GalleryHorizontal,
  tint: 'teal',
  resource: 'gallery',
  queryKey: 'admin-gallery',
  searchPlaceholder: 'Search gallery images...',
  columns: [
    {
      key: 'image',
      label: 'Image',
      render: (row) =>
        row.image
          ? createElement('img', { src: assetUrl(row.image), alt: '', className: 'h-12 w-16 rounded-md object-cover' })
          : '—',
    },
    { key: 'title', label: 'Title', render: (row) => row.title || '—' },
    { key: 'category', label: 'Category', render: (row) => row.category || '—' },
    { key: 'service', label: 'Related Service', render: (row) => row.service?.name || '—' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'image', label: 'Image', type: 'image', required: true },
    { name: 'title', label: 'Title / Caption', type: 'text', placeholder: 'e.g. Termite treatment at residential villa' },
    { name: 'category', label: 'Category', type: 'text', placeholder: 'e.g. Residential, Commercial, Termite Control' },
    {
      name: 'serviceId',
      label: 'Related Service',
      type: 'relation',
      relation: { resource: 'services', labelKey: 'name' },
      placeholder: 'None',
    },
    { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
    STATUS_FIELD,
  ],
};
