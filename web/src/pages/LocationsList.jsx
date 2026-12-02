import { Link } from 'react-router-dom';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { LazyImage } from '../components/ui/LazyImage.jsx';
import { Spinner, ErrorState } from '../components/ui/QueryState.jsx';
import { useLocations } from '../hooks/useContent.js';
import { assetUrl } from '../lib/assetUrl.js';

export default function LocationsList() {
  const { data, isLoading, isError } = useLocations();

  return (
    <>
      <Seo
        title="Locations We Serve"
        description="Pest Care India provides residential and commercial pest control across major Indian cities."
        path="/locations"
      />
      <section className="section">
        <Container>
          <SectionHeading eyebrow="Locations" title="Cities We Serve" />
          {isLoading && <Spinner />}
          {isError && <ErrorState />}
          {data && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.items.map((location) => (
                <Link
                  key={location.id}
                  to={`/locations/${location.slug}`}
                  className="group overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-50">
                    <LazyImage
                      src={assetUrl(location.image)}
                      alt={location.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-lg font-bold text-brand-blue-dark group-hover:text-brand-orange">
                      {location.name}
                    </p>
                    {location.state && <p className="text-sm text-slate-500">{location.state}</p>}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
