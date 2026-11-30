export const seoFields = [
  { type: 'section', name: 'seo-section', label: 'SEO' },
  { name: 'metaTitle', label: 'Meta Title', type: 'text' },
  { name: 'metaDescription', label: 'Meta Description', type: 'textarea', rows: 2 },
  { name: 'metaKeywords', label: 'Meta Keywords', type: 'text' },
  { name: 'canonicalUrl', label: 'Canonical URL', type: 'text' },
];

export const STATUS_FIELD = {
  name: 'status',
  label: 'Status',
  type: 'select',
  options: [
    { value: 'DRAFT', label: 'Draft' },
    { value: 'PUBLISHED', label: 'Published' },
  ],
  defaultValue: 'DRAFT',
};
