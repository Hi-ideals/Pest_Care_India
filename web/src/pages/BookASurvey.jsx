import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { LeadForm } from '../components/forms/LeadForm.jsx';

export default function BookASurvey() {
  return (
    <>
      <Seo
        title="Book a Free Survey"
        description="Schedule a free pest control survey with Pest Care India. Our team will contact you within 24-48 hours."
        path="/book-a-survey"
      />

      <section className="section">
        <Container className="max-w-2xl">
          <div className="mb-10 text-center">
            <span className="heading-eyebrow">Book a Survey</span>
            <h1 className="mt-2 text-3xl font-bold text-brand-blue-dark sm:text-4xl">
              Schedule Your Free Pest Control Survey
            </h1>
            <p className="mt-3 text-slate-600">
              Tell us a bit about your property and our team will get back to you within 24-48 hours.
            </p>
          </div>

          <LeadForm source="BOOK_A_SURVEY" />
        </Container>
      </section>
    </>
  );
}
