import { Link } from 'react-router-dom';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { HeroBanner } from '../components/home/HeroBanner.jsx';
import { StatsSection } from '../components/home/StatsSection.jsx';
import { PestsGrid } from '../components/home/PestsGrid.jsx';
import { ServicesGrid } from '../components/home/ServicesSection.jsx';
import { TestimonialsGrid } from '../components/home/TestimonialsSection.jsx';
import { FaqAccordion } from '../components/home/FaqAccordion.jsx';
import { ProcessSection } from '../components/home/ProcessSection.jsx';
import { Spinner } from '../components/ui/QueryState.jsx';
import { useBanners, usePests, useServices, useTestimonials, useFaqs, useStats, usePage } from '../hooks/useContent.js';
import { useSiteSettings } from '../hooks/useSite.js';

export default function Home() {
  const { data: banners } = useBanners('home');
  const { data: stats } = useStats();
  const { data: pests } = usePests({ featured: true });
  const { data: services } = useServices();
  const { data: testimonials } = useTestimonials({ featured: true });
  const { data: faqs } = useFaqs({ group: 'home' });
  const { data: page } = usePage('home');
  const { data: settings } = useSiteSettings();

  const featuredServices = (services?.items || []).filter((s) => s.featured).slice(0, 6);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: settings?.siteName || 'Pest Care India',
    description: settings?.defaultMetaDescription,
    telephone: settings?.phonePrimary,
    email: settings?.email,
    address: settings?.address,
  };

  return (
    <>
      <Seo
        title={page?.metaTitle}
        description={page?.metaDescription || settings?.defaultMetaDescription}
        path="/"
        jsonLd={jsonLd}
      />

      <HeroBanner banners={banners?.items || []} />
      <StatsSection stats={stats?.items || []} />

      {page?.content?.introHeading && (
        <section className="section">
          <Container className="max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-brand-blue-dark">{page.content.introHeading}</h2>
            <p className="mt-4 text-slate-600">{page.content.introBody}</p>
          </Container>
        </section>
      )}

      <section className="section bg-slate-50">
        <Container>
          <SectionHeading
            eyebrow="How We Work"
            title="Our Pest-Free Process"
            description="A simple, proven flow from the first call to a fully pest-free property."
          />
          <ProcessSection />
          <div className="mt-10 text-center">
            <Link to="/our-process" className="btn-outline">
              See Our Full Process
            </Link>
          </div>
        </Container>
      </section>

      <section className="section bg-slate-50">
        <Container>
          <SectionHeading
            eyebrow="Pests We Treat"
            title="Complete Protection From Every Pest"
            description="From cockroaches to termites, our specialists handle it all with eco-friendly, proven treatments."
          />
          {!pests ? <Spinner /> : <PestsGrid pests={pests.items} />}
          <div className="mt-8 text-center">
            <Link to="/pests" className="btn-outline">
              View All Pests
            </Link>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Our Services"
            title="Residential &amp; Commercial Pest Management"
            description="Tailored programmes for homes, offices, hotels, warehouses and more."
          />
          {!services ? <Spinner /> : <ServicesGrid services={featuredServices} />}
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/services/residential" className="btn-outline">
              Residential
            </Link>
            <Link to="/services/commercial" className="btn-outline">
              Commercial
            </Link>
          </div>
        </Container>
      </section>

      <section className="section bg-slate-50">
        <Container>
          <SectionHeading eyebrow="Testimonials" title="What Our Customers Say" />
          {!testimonials ? <Spinner /> : <TestimonialsGrid testimonials={testimonials.items} />}
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeading eyebrow="FAQs" title="Frequently Asked Questions" />
          {!faqs ? <Spinner /> : <FaqAccordion faqs={faqs.items} />}
        </Container>
      </section>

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
