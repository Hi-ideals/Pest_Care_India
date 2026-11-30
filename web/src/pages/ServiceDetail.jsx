import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { LazyImage } from '../components/ui/LazyImage.jsx';
import { FaqAccordion } from '../components/home/FaqAccordion.jsx';
import { Spinner, ErrorState } from '../components/ui/QueryState.jsx';
import { useService } from '../hooks/useContent.js';
import { assetUrl } from '../lib/assetUrl.js';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { data: service, isLoading, isError } = useService(slug);

  if (isLoading) return <Spinner />;
  if (isError || !service) return <ErrorState message="We couldn't find that service." />;

  const jsonLd = service.jsonLd || {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.shortDescription,
  };

  return (
    <>
      <Seo
        title={service.metaTitle || service.name}
        description={service.metaDescription || service.shortDescription}
        path={`/services/${service.slug}`}
        image={assetUrl(service.image)}
        jsonLd={jsonLd}
      />

      <section className="section">
        <Container>
          <nav className="mb-6 text-sm text-slate-500">
            <Link to="/services" className="hover:text-brand-orange">
              Services
            </Link>{' '}
            / <span className="text-brand-blue-dark">{service.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-6 flex aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl bg-slate-50 sm:max-w-md">
                <LazyImage src={assetUrl(service.image)} alt={service.name} className="h-full w-full object-cover" />
              </div>

              <h1 className="text-3xl font-extrabold text-brand-blue-dark">{service.name}</h1>
              {service.shortDescription && <p className="mt-2 text-lg text-slate-600">{service.shortDescription}</p>}
              {service.description && <p className="mt-6 text-slate-700">{service.description}</p>}

              {service.features?.length > 0 && (
                <ul className="mt-8 space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-slate-700">
                      <span className="mt-1 text-brand-green">✔</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {service.faqs?.length > 0 && (
                <div className="mt-10">
                  <h2 className="mb-4 text-xl font-bold text-brand-blue-dark">FAQs</h2>
                  <FaqAccordion faqs={service.faqs} />
                </div>
              )}
            </div>

            <aside className="rounded-xl border border-slate-100 bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-brand-blue-dark">Interested in {service.name}?</h2>
              <p className="mt-2 text-sm text-slate-600">Book a free survey to get a tailored quote.</p>
              <Link to="/book-a-survey" className="btn-primary mt-4 w-full">
                Book a Free Survey
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      {Array.isArray(service.methodology) && service.methodology.length > 0 && (
        <section className="section bg-slate-50">
          <Container>
            <SectionHeading eyebrow="Our Methodology" title={`How We Handle ${service.name}`} />
            <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div className="absolute left-0 top-9 hidden h-0.5 w-full bg-gradient-to-r from-brand-green via-brand-blue to-brand-green opacity-30 lg:block" />
              {service.methodology.map((step, i) => (
                <div key={step.title} className="relative flex flex-col items-center text-center">
                  <span className="relative z-10 flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-full border-4 border-slate-50 bg-gradient-to-br from-brand-blue to-brand-blue-dark text-lg font-bold text-white shadow-lg">
                    {i + 1}
                  </span>
                  <h3 className="font-heading mt-4 text-base font-bold text-brand-blue-dark">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
