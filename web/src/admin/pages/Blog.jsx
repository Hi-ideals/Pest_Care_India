import { useState } from 'react';
import { ResourceCrudPage } from '../components/ResourceCrudPage.jsx';
import { blogCategoriesConfig, blogPostsConfig } from '../config/resources/blog.js';

const TABS = [
  { key: 'posts', label: 'Posts', config: blogPostsConfig },
  { key: 'categories', label: 'Categories', config: blogCategoriesConfig },
];

export default function Blog() {
  const [tab, setTab] = useState('posts');
  const active = TABS.find((t) => t.key === tab);

  return (
    <div>
      <div className="mb-4 flex gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
              tab === t.key
                ? 'bg-gradient-to-r from-brand-blue to-brand-blue-dark text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <ResourceCrudPage key={tab} config={active.config} />
    </div>
  );
}
