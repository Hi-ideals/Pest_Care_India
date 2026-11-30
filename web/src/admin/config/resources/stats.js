import { BarChart3 } from 'lucide-react';

export const statsConfig = {
  title: 'Stats',
  icon: BarChart3,
  tint: 'amber',
  resource: 'stats',
  queryKey: 'admin-stats',
  hasStatus: false,
  searchPlaceholder: 'Search stats...',
  columns: [
    { key: 'label', label: 'Label' },
    { key: 'value', label: 'Value' },
  ],
  fields: [
    { name: 'label', label: 'Label', type: 'text', required: true, placeholder: 'Years of Experience' },
    { name: 'value', label: 'Value', type: 'text', required: true, placeholder: '15+' },
    { name: 'icon', label: 'Icon', type: 'text', placeholder: 'optional icon name' },
    { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
  ],
};
