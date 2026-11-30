import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { LazyImage } from '../components/ui/LazyImage.jsx';
import { Spinner, ErrorState } from '../components/ui/QueryState.jsx';
import { useLocation as useLocationContent } from '../hooks/useContent.js';
import { assetUrl } from '../lib/assetUrl.js';

export default function LocationDetail() {
  const { slug } = useParams();
  const { data: location, isLoading, isError } = useLocationContent(slug);

  if (isLoading) return <Spinner />;
  if (isError || !location) return <ErrorState message="We couldn't find that location." />;

  const jsonLd = location.jsonLd || {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `Pest Care India - ${location.name}`,
    address: location.address,
    telephone: location.phone,
  };

  return (
    <>
      <Seo
        title={location.metaTitle || `Pest Control in ${location.name}`}
        description={location.metaDescription || location.description}
        path={`/locations/${location.slug}`}
        image={assetUrl(location.image)}
        jsonLd={jsonLd}
      />

      <section className="section">
        <Container>
          <nav className="mb-6 text-sm text-slate-500">
            <Link to="/locations" className="hover:text-brand-orange">
              Locations
            </Link>{' '}
            / <span className="text-brand-blue-dark">{location.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-6 h-56 w-full overflow-hidden rounded-xl bg-slate-50 sm:h-72">
                <LazyImage src={assetUrl(location.image)} alt={location.name} className="h-full w-full object-cover" />
              </div>

              <h1 className="text-3xl font-extrabold text-brand-blue-dark">Pest Control in {location.name}</h1>
              {location.description && <p className="mt-4 text-slate-700">{location.description}</p>}
            </div>

            <aside className="rounded-xl border border-slate-100 bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-brand-blue-dark">Our {location.name} Office</h2>
              {location.address && <p className="mt-2 text-sm text-slate-600">{location.address}</p>}
              {location.phone && (
                <p className="mt-2 text-sm font-semibold text-brand-blue-dark">
                  <a href={`tel:${location.phone}`}>{location.phone}</a>
                </p>
              )}
              <Link to="/book-a-survey" className="btn-primary mt-4 w-full">
                Book a Free Survey
              </Link>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
