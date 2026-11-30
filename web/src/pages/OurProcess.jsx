import { Link } from 'react-router-dom';
import { Search, SprayCan, ShieldCheck, ClipboardCheck, PhoneCall } from 'lucide-react';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import { Spinner } from '../components/ui/QueryState.jsx';
import { usePage } from '../hooks/useContent.js';

const STEP_ICONS = [Search, SprayCan, ShieldCheck, ClipboardCheck, PhoneCall];

export default function OurProcess() {
  const { data: page, isLoading } = usePage('our-process');

  if (isLoading) return <Spinner />;

  const content = page?.content || {};
  const steps = content.steps || [];

  return (
    <>
      <Seo title={page?.metaTitle || 'Our Process'} description={page?.metaDescription} path="/our-process" />

      <section className="section bg-gradient-to-b from-brand-blue-light/60 to-white">
        <Container className="max-w-3xl text-center">
          <Reveal variant="up">
            <span className="heading-eyebrow">How We Work</span>
            <h1 className="mt-2 text-3xl font-bold text-brand-blue-dark sm:text-4xl">{content.heading}</h1>
            <p className="mt-4 text-slate-600">{content.intro}</p>
          </Reveal>
        </Container>
      </section>

      {steps.length > 0 && (
        <section className="section">
          <Container>
            <div className="mx-auto max-w-3xl space-y-6">
              {steps.map((step, i) => {
                const Icon = STEP_ICONS[i % STEP_ICONS.length];
                return (
                  <Reveal
                    key={step.title}
                    variant={i % 2 === 0 ? 'left' : 'right'}
                    className="card-hover flex gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-col items-center">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white shadow-md">
                        <Icon className="h-6 w-6" />
                      </span>
                      {i < steps.length - 1 && <span className="mt-2 h-full w-0.5 flex-1 bg-brand-blue-light" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-brand-green">Step {i + 1}</p>
                      <h2 className="font-heading mt-1 text-lg font-bold text-brand-blue-dark">{step.title}</h2>
                      <p className="mt-1.5 text-sm text-slate-600">{step.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {content.commitment && (
        <section className="section bg-gradient-to-r from-brand-blue-dark to-brand-blue text-center text-white">
          <Container className="max-w-2xl">
            <Reveal variant="zoom">
              <h2 className="text-2xl font-bold">Our Commitment to You</h2>
              <p className="mt-3 text-blue-100">{content.commitment}</p>
              <Link to="/book-a-survey" className="btn-primary mt-6">
                Book a Free Survey
              </Link>
            </Reveal>
          </Container>
        </section>
      )}
    </>
  );
}
