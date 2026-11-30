import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { PestsGrid } from '../components/home/PestsGrid.jsx';
import { Spinner, ErrorState } from '../components/ui/QueryState.jsx';
import { usePests } from '../hooks/useContent.js';

export default function PestsList() {
  const { data, isLoading, isError } = usePests();

  return (
    <>
      <Seo
        title="Pests We Treat"
        description="Browse the full list of pests Pest Care India treats, from cockroaches and termites to mosquitoes and bed bugs."
        path="/pests"
      />
      <section className="section">
        <Container>
          <SectionHeading eyebrow="Pest Library" title="Pests We Treat" />
          {isLoading && <Spinner />}
          {isError && <ErrorState />}
          {data && <PestsGrid pests={data.items} />}
        </Container>
      </section>
    </>
  );
}
