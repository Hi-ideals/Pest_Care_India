import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Bug, Wrench, MapPin, Newspaper } from 'lucide-react';
import { usePests, useServices, useLocations, useBlogPosts } from '../../hooks/useContent.js';

const TYPE_META = {
  pest: { icon: Bug, label: 'Pest', base: '/pests' },
  service: { icon: Wrench, label: 'Service', base: '/services' },
  location: { icon: MapPin, label: 'Location', base: '/locations' },
  blog: { icon: Newspaper, label: 'Article', base: '/blog' },
};

export function SearchOverlay({ onClose }) {
  const [query, setQuery] = useState('');
  const { data: pests } = usePests();
  const { data: services } = useServices();
  const { data: locations } = useLocations();
  const { data: posts } = useBlogPosts({ pageSize: 20 });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const items = [
      ...(pests?.items || []).map((p) => ({ type: 'pest', name: p.name, slug: p.slug })),
      ...(services?.items || []).map((s) => ({ type: 'service', name: s.name, slug: s.slug })),
      ...(locations?.items || []).map((l) => ({ type: 'location', name: l.name, slug: l.slug })),
      ...(posts?.items || []).map((b) => ({ type: 'blog', name: b.title, slug: b.slug })),
    ];

    return items.filter((item) => item.name.toLowerCase().includes(q)).slice(0, 8);
  }, [query, pests, services, locations, posts]);

  return (
    <div className="absolute inset-x-0 top-full z-50 border-b border-slate-200 bg-white shadow-lg">
      <div className="container-px flex items-center gap-3 py-4">
        <Search className="h-5 w-5 shrink-0 text-slate-400" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search pests, services, locations, articles..."
          className="w-full border-0 text-base text-slate-700 placeholder:text-slate-400 focus:outline-none"
        />
        <button type="button" onClick={onClose} className="shrink-0 rounded-full p-1.5 hover:bg-slate-100" aria-label="Close search">
          <X className="h-5 w-5 text-slate-500" />
        </button>
      </div>

      {results.length > 0 && (
        <div className="container-px max-h-80 divide-y divide-slate-100 overflow-y-auto border-t border-slate-100 pb-2">
          {results.map((item) => {
            const meta = TYPE_META[item.type];
            return (
              <Link
                key={`${item.type}-${item.slug}`}
                to={`${meta.base}/${item.slug}`}
                onClick={onClose}
                className="flex items-center gap-3 px-1 py-3 hover:bg-slate-50"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue-light text-brand-blue">
                  <meta.icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-700">{item.name}</span>
                  <span className="text-xs text-slate-400">{meta.label}</span>
                </span>
              </Link>
            );
          })}
        </div>
      )}

      {query.trim().length >= 2 && results.length === 0 && (
        <p className="container-px pb-4 text-sm text-slate-400">No results for &ldquo;{query}&rdquo;.</p>
      )}
    </div>
  );
}
