import { useLocation } from 'react-router-dom';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { ServicesGrid } from '../components/home/ServicesSection.jsx';
import { Spinner, ErrorState, EmptyState } from '../components/ui/QueryState.jsx';
import { useServices } from '../hooks/useContent.js';

const TYPE_CONFIG = {
  '/services/residential': {
    type: 'RESIDENTIAL',
    title: 'Residential Pest Control Services',
    description: 'Family-safe pest control plans for apartments, villas and independent homes.',
  },
  '/services/commercial': {
    type: 'COMMERCIAL',
    title: 'Commercial Pest Control Services',
    description: 'Compliance-ready pest management programmes for offices, hotels and factories.',
  },
};

export default function ServicesList() {
  const location = useLocation();
  const config = TYPE_CONFIG[location.pathname];
  const { data, isLoading, isError } = useServices(config ? { type: config.type } : undefined);

  return (
    <>
      <Seo
        title={config?.title || 'Our Services'}
        description={config?.description || 'Explore Pest Care India’s residential and commercial pest control services.'}
        path={location.pathname}
      />
      <section className="section">
        <Container>
          <SectionHeading eyebrow="Services" title={config?.title || 'All Services'} description={config?.description} />
          {isLoading && <Spinner />}
          {isError && <ErrorState />}
          {data && data.items.length === 0 && <EmptyState message="No services found." />}
          {data && data.items.length > 0 && <ServicesGrid services={data.items} />}
        </Container>
      </section>
    </>
  );
}
