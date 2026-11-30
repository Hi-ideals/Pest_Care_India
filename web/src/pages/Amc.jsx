import { Link } from 'react-router-dom';
import { ListChecks, Wallet, Layers, CheckCircle2 } from 'lucide-react';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import { Spinner } from '../components/ui/QueryState.jsx';
import { usePage } from '../hooks/useContent.js';

export default function Amc() {
  const { data: page, isLoading } = usePage('amc');

  if (isLoading) return <Spinner />;

  const content = page?.content || {};
  const included = content.included || [];
  const coverageOptions = content.coverageOptions || [];

  return (
    <>
      <Seo title={page?.metaTitle || 'AMC Plans'} description={page?.metaDescription} path="/amc" />

      <section className="section bg-gradient-to-b from-brand-blue-light/60 to-white">
        <Container className="max-w-3xl text-center">
          <Reveal variant="zoom">
            <span className="heading-eyebrow">Annual Maintenance Contracts</span>
            <h1 className="mt-2 text-3xl font-bold text-brand-blue-dark sm:text-4xl">{content.heading}</h1>
            <p className="mt-4 text-slate-600">{content.intro}</p>
            <Link to="/book-a-survey" className="btn-primary mt-8">
              Request a Custom AMC Quote
            </Link>
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            {included.length > 0 && (
              <Reveal variant="left" className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue-light text-brand-blue">
                  <ListChecks className="h-6 w-6" />
                </span>
                <h2 className="font-heading mt-4 text-xl font-bold text-brand-blue-dark">What's Included</h2>
                <ul className="mt-4 space-y-3">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            <div className="space-y-6">
              {coverageOptions.length > 0 && (
                <Reveal variant="right" className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-brand-orange">
                    <Layers className="h-6 w-6" />
                  </span>
                  <h2 className="font-heading mt-4 text-xl font-bold text-brand-blue-dark">Pest Coverage Options</h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {coverageOptions.map((option) => (
                      <span key={option} className="rounded-full bg-brand-blue-light px-3.5 py-1.5 text-sm font-semibold text-brand-blue">
                        {option}
                      </span>
                    ))}
                  </div>
                </Reveal>
              )}

              {content.paymentNote && (
                <Reveal variant="right" delay={0.15} className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-brand-green">
                    <Wallet className="h-6 w-6" />
                  </span>
                  <h2 className="font-heading mt-4 text-xl font-bold text-brand-blue-dark">Simple Payment Terms</h2>
                  <p className="mt-3 text-sm text-slate-600">{content.paymentNote}</p>
                </Reveal>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="section bg-slate-50">
        <Container className="max-w-2xl text-center">
          <SectionHeading eyebrow="Get Started" title="Ready for Year-Round Protection?" description={content.cta} />
          <Link to="/book-a-survey" className="btn-primary">
            Request a Custom AMC Quote
          </Link>
        </Container>
      </section>
    </>
  );
}
