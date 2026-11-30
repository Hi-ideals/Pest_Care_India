import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { LazyImage } from '../components/ui/LazyImage.jsx';
import { Spinner, ErrorState, EmptyState } from '../components/ui/QueryState.jsx';
import { useBlogPosts, useBlogCategories } from '../hooks/useContent.js';
import { assetUrl } from '../lib/assetUrl.js';

export default function Blog() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('');
  const { data, isLoading, isError } = useBlogPosts({ page, category });
  const { data: categories } = useBlogCategories();

  return (
    <>
      <Seo
        title="Blog"
        description="Pest prevention tips, seasonal guides and advice from the Pest Care India team."
        path="/blog"
      />
      <section className="section">
        <Container>
          <SectionHeading eyebrow="Blog" title="Pest Prevention Tips &amp; Guides" />

          {categories?.items?.length > 0 && (
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCategory('');
                  setPage(1);
                }}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                  category === '' ? 'bg-brand-orange text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                All
              </button>
              {categories.items.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCategory(c.slug);
                    setPage(1);
                  }}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                    category === c.slug ? 'bg-brand-orange text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}

          {isLoading && <Spinner />}
          {isError && <ErrorState />}
          {data && data.items.length === 0 && <EmptyState message="No posts yet." />}

          {data && data.items.length > 0 && (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.items.map((post) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className="group overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="h-40 w-full overflow-hidden bg-slate-50">
                      <LazyImage
                        src={assetUrl(post.coverImage)}
                        alt={post.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      {post.category && (
                        <span className="text-xs font-semibold uppercase tracking-wide text-brand-orange">
                          {post.category.name}
                        </span>
                      )}
                      <p className="mt-1 text-lg font-bold text-brand-blue-dark group-hover:text-brand-orange">
                        {post.title}
                      </p>
                      <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>

              {data.totalPages > 1 && (
                <div className="mt-10 flex justify-center gap-3">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="btn-outline disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="self-center text-sm text-slate-500">
                    Page {data.page} of {data.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= data.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="btn-outline disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </Container>
      </section>
    </>
  );
}
