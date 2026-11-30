import { Link } from 'react-router-dom';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" noIndex />
      <section className="section">
        <Container className="text-center">
          <p className="text-6xl font-extrabold text-brand-orange">404</p>
          <h1 className="mt-4 text-2xl font-bold text-brand-blue-dark">Page not found</h1>
          <p className="mt-2 text-slate-600">The page you're looking for doesn't exist or has moved.</p>
          <Link to="/" className="btn-primary mt-6">
            Back to Home
          </Link>
        </Container>
      </section>
    </>
  );
}
