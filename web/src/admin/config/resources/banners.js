import { Image } from 'lucide-react';
import { STATUS_FIELD } from '../seoFields.js';

export const bannersConfig = {
  title: 'Banners',
  icon: Image,
  tint: 'cyan',
  resource: 'banners',
  queryKey: 'admin-banners',
  searchPlaceholder: 'Search banners...',
  columns: [
    { key: 'title', label: 'Title' },
    { key: 'page', label: 'Page' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'page', label: 'Page', type: 'text', defaultValue: 'home', help: 'e.g. home' },
    { name: 'title', label: 'Title', type: 'text', required: true },
    { name: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 2 },
    { name: 'image', label: 'Image', type: 'image', required: true },
    { name: 'ctaText', label: 'Button Text', type: 'text' },
    { name: 'ctaLink', label: 'Button Link', type: 'text', placeholder: '/book-a-survey' },
    { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
    STATUS_FIELD,
  ],
};
