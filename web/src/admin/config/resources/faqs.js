import { HelpCircle } from 'lucide-react';
import { STATUS_FIELD } from '../seoFields.js';

export const faqsConfig = {
  title: 'FAQs',
  icon: HelpCircle,
  tint: 'purple',
  resource: 'faqs',
  queryKey: 'admin-faqs',
  searchPlaceholder: 'Search FAQs...',
  columns: [
    { key: 'question', label: 'Question' },
    { key: 'group', label: 'Group' },
    { key: 'status', label: 'Status' },
  ],
  fields: [
    { name: 'question', label: 'Question', type: 'text', required: true },
    { name: 'answer', label: 'Answer', type: 'textarea', rows: 3, required: true },
    { name: 'group', label: 'Group', type: 'text', placeholder: 'home, general, termite-control...', defaultValue: 'general' },
    {
      name: 'pestId',
      label: 'Related Pest',
      type: 'relation',
      relation: { resource: 'pests' },
      placeholder: 'None',
    },
    {
      name: 'serviceId',
      label: 'Related Service',
      type: 'relation',
      relation: { resource: 'services' },
      placeholder: 'None',
    },
    { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
    STATUS_FIELD,
  ],
};
