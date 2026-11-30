import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { LazyImage } from '../components/ui/LazyImage.jsx';
import { FaqAccordion } from '../components/home/FaqAccordion.jsx';
import { Spinner, ErrorState } from '../components/ui/QueryState.jsx';
import { usePest } from '../hooks/useContent.js';
import { assetUrl } from '../lib/assetUrl.js';

export default function PestDetail() {
  const { slug } = useParams();
  const { data: pest, isLoading, isError } = usePest(slug);

  if (isLoading) return <Spinner />;
  if (isError || !pest) return <ErrorState message="We couldn't find that pest page." />;

  const jsonLd = pest.jsonLd || {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${pest.name} Control`,
    description: pest.shortDescription,
  };

  return (
    <>
      <Seo
        title={pest.metaTitle || `${pest.name} Control`}
        description={pest.metaDescription || pest.shortDescription}
        path={`/pests/${pest.slug}`}
        image={assetUrl(pest.image)}
        jsonLd={jsonLd}
      />

      <section className="section">
        <Container>
          <nav className="mb-6 text-sm text-slate-500">
            <Link to="/pests" className="hover:text-brand-orange">
              Pests
            </Link>{' '}
            / <span className="text-brand-blue-dark">{pest.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-6 flex aspect-square w-full max-w-sm overflow-hidden rounded-xl bg-slate-50 sm:max-w-md">
                <LazyImage src={assetUrl(pest.image)} alt={pest.name} className="h-full w-full object-cover" />
              </div>

              <h1 className="text-3xl font-extrabold text-brand-blue-dark">{pest.name}</h1>
              {pest.shortDescription && <p className="mt-2 text-lg text-slate-600">{pest.shortDescription}</p>}

              {pest.description && (
                <div className="mt-6 space-y-4 text-slate-700">
                  <p>{pest.description}</p>
                </div>
              )}

              {pest.commonSigns && (
                <div className="mt-8">
                  <h2 className="text-xl font-bold text-brand-blue-dark">Common Signs</h2>
                  <p className="mt-2 text-slate-700">{pest.commonSigns}</p>
                </div>
              )}

              {pest.treatment && (
                <div className="mt-8">
                  <h2 className="text-xl font-bold text-brand-blue-dark">Our Treatment Approach</h2>
                  <p className="mt-2 text-slate-700">{pest.treatment}</p>
                </div>
              )}

              {pest.faqs?.length > 0 && (
                <div className="mt-10">
                  <h2 className="mb-4 text-xl font-bold text-brand-blue-dark">FAQs</h2>
                  <FaqAccordion faqs={pest.faqs} />
                </div>
              )}
            </div>

            <aside className="rounded-xl border border-slate-100 bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-brand-blue-dark">Have a {pest.name} problem?</h2>
              <p className="mt-2 text-sm text-slate-600">
                Book a free survey and our specialists will design a treatment plan for you.
              </p>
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
