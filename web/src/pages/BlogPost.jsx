import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { LazyImage } from '../components/ui/LazyImage.jsx';
import { Spinner, ErrorState } from '../components/ui/QueryState.jsx';
import { useBlogPost } from '../hooks/useContent.js';
import { assetUrl } from '../lib/assetUrl.js';

export default function BlogPost() {
  const { slug } = useParams();
  const { data: post, isLoading, isError } = useBlogPost(slug);

  if (isLoading) return <Spinner />;
  if (isError || !post) return <ErrorState message="We couldn't find that article." />;

  const jsonLd = post.jsonLd || {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    author: post.author?.name,
    datePublished: post.publishedAt,
  };

  return (
    <>
      <Seo
        title={post.metaTitle || post.title}
        description={post.metaDescription || post.excerpt}
        path={`/blog/${post.slug}`}
        image={assetUrl(post.coverImage)}
        jsonLd={jsonLd}
      />

      <article className="section">
        <Container className="max-w-3xl">
          <nav className="mb-6 text-sm text-slate-500">
            <Link to="/blog" className="hover:text-brand-orange">
              Blog
            </Link>{' '}
            / <span className="text-brand-blue-dark">{post.title}</span>
          </nav>

          <div className="mb-6 h-56 w-full overflow-hidden rounded-xl bg-slate-50 sm:h-80">
            <LazyImage src={assetUrl(post.coverImage)} alt={post.title} className="h-full w-full object-cover" />
          </div>

          {post.category && (
            <span className="text-xs font-semibold uppercase tracking-wide text-brand-orange">
              {post.category.name}
            </span>
          )}
          <h1 className="mt-2 text-3xl font-extrabold text-brand-blue-dark">{post.title}</h1>
          <p className="mt-2 text-sm text-slate-500">
            {post.author?.name && `By ${post.author.name}`}
            {post.publishedAt && ` · ${new Date(post.publishedAt).toLocaleDateString()}`}
          </p>

          {post.content && (
            <div className="blog-content mt-8" dangerouslySetInnerHTML={{ __html: post.content }} />
          )}

          {post.tags?.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </Container>
      </article>
    </>
  );
}
