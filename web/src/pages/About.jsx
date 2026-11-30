import { Link } from 'react-router-dom';
import { ShieldCheck, Microscope, BadgeCheck, Leaf, Hotel, ShoppingBag, HeartPulse, Plane, Briefcase, Home as HomeIcon } from 'lucide-react';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import { Spinner } from '../components/ui/QueryState.jsx';
import { usePage, useStats } from '../hooks/useContent.js';
import { StatsSection } from '../components/home/StatsSection.jsx';

const WHY_US_ICONS = [Microscope, ShieldCheck, BadgeCheck, Leaf];

const INDUSTRY_ICONS = {
  'Hospitality & Hotels': Hotel,
  'Retail & Warehousing': ShoppingBag,
  'Healthcare & Hospitals': HeartPulse,
  Tourism: Plane,
  'Corporate Offices': Briefcase,
  'Residential Homes': HomeIcon,
};

export default function About() {
  const { data: page, isLoading } = usePage('about');
  const { data: stats } = useStats();

  if (isLoading) return <Spinner />;

  const content = page?.content || {};
  const whyChooseUs = content.whyChooseUs || [];
  const industries = content.industries || [];
  const guarantee = content.guarantee;

  return (
    <>
      <Seo title={page?.metaTitle || 'About Us'} description={page?.metaDescription} path="/about" />

      {/* Hero / intro */}
      <section className="section bg-gradient-to-b from-brand-blue-light/60 to-white">
        <Container className="max-w-3xl text-center">
          <Reveal variant="down">
            <span className="heading-eyebrow">{content.tagline || 'About Pest Care India'}</span>
            <h1 className="mt-2 text-3xl font-bold text-brand-blue-dark sm:text-4xl">
              {content.heading || 'Effective, Eco-Friendly, Advanced Solutions'}
            </h1>
            <p className="mt-4 text-slate-600">{content.body}</p>
            <Link to="/book-a-survey" className="btn-primary mt-8">
              Book a Free Survey
            </Link>
          </Reveal>
        </Container>
      </section>

      <StatsSection stats={stats?.items || []} />

      {/* Mission */}
      {content.missionTitle && (
        <section className="section">
          <Container className="max-w-3xl text-center">
            <Reveal variant="zoom">
              <h2 className="text-2xl font-bold text-brand-blue-dark sm:text-3xl">{content.missionTitle}</h2>
              <p className="mt-4 text-slate-600">{content.missionBody}</p>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Why choose us */}
      {whyChooseUs.length > 0 && (
        <section className="section bg-slate-50">
          <Container>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="How Pest Care India Is Different"
              description="Trained professionals, proven methods, and guarantees you can hold us to."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whyChooseUs.map((item, i) => {
                const Icon = WHY_US_ICONS[i % WHY_US_ICONS.length];
                return (
                  <Reveal
                    key={item.title}
                    variant="tilt"
                    delay={i * 0.08}
                    className="card-hover rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue-light text-brand-blue">
                      <Icon className="h-6 w-6" />
                    </span>
                    <p className="font-heading mt-4 text-lg font-bold text-brand-blue-dark">{item.title}</p>
                    <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* Termite guarantee banner */}
      {guarantee && (
        <section className="section bg-gradient-to-r from-brand-blue-dark to-brand-blue text-white">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-3">
              <Reveal variant="left" className="lg:col-span-2">
                <h2 className="font-heading text-2xl font-bold sm:text-3xl">{guarantee.title}</h2>
                <p className="mt-4 max-w-2xl text-blue-100">{guarantee.body}</p>
              </Reveal>
              <div className="flex justify-center gap-8 lg:justify-end">
                <Reveal variant="scale" delay={0.1} className="text-center">
                  <p className="font-heading text-5xl font-extrabold text-brand-orange">{guarantee.preYears}</p>
                  <p className="mt-1 text-sm text-blue-100">Years — Pre-Construction</p>
                </Reveal>
                <Reveal variant="scale" delay={0.22} className="text-center">
                  <p className="font-heading text-5xl font-extrabold text-brand-orange">{guarantee.postYears}</p>
                  <p className="mt-1 text-sm text-blue-100">Years — Post-Construction</p>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Industries served */}
      {industries.length > 0 && (
        <section className="section">
          <Container>
            <SectionHeading
              eyebrow="Who We Serve"
              title="Trusted Across Every Industry"
              description="From homes to hotels, we tailor pest management to the needs of every property type."
            />
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
              {industries.map((label, i) => {
                const Icon = INDUSTRY_ICONS[label] || Briefcase;
                return (
                  <Reveal
                    key={label}
                    variant="zoom"
                    delay={i * 0.06}
                    className="card-hover flex flex-col items-center gap-3 rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue-light text-brand-blue">
                      <Icon className="h-6 w-6" />
                    </span>
                    <p className="font-heading text-sm font-semibold text-brand-blue-dark">{label}</p>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* CTA */}
      <section className="section bg-gradient-to-r from-brand-blue to-brand-blue-dark text-center text-white">
        <Container>
          <h2 className="text-3xl font-bold">Ready for a Pest-Free Space?</h2>
          <p className="mx-auto mt-3 max-w-xl text-blue-100">
            Book a free survey and our team will get back to you within 24-48 hours.
          </p>
          <Link to="/book-a-survey" className="btn-primary mt-6">
            Book a Free Survey
          </Link>
        </Container>
      </section>
    </>
  );
}
