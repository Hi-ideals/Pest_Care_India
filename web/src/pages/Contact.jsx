import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { LeadForm } from '../components/forms/LeadForm.jsx';
import { usePage } from '../hooks/useContent.js';
import { useSiteSettings } from '../hooks/useSite.js';

export default function Contact() {
  const { data: page } = usePage('contact');
  const { data: settings } = useSiteSettings();

  return (
    <>
      <Seo title={page?.metaTitle || 'Contact Us'} description={page?.metaDescription} path="/contact" />

      <section className="section">
        <Container>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="heading-eyebrow">Get in Touch</span>
            <h1 className="mt-2 text-3xl font-bold text-brand-blue-dark sm:text-4xl">
              {page?.content?.heading || 'Contact Us'}
            </h1>
            <p className="mt-3 text-slate-600">{page?.content?.body}</p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <LeadForm source="CONTACT_PAGE" compact />
            </div>
            <div className="space-y-4 rounded-xl border border-slate-100 bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-brand-blue-dark">Contact Details</h2>
              {settings?.address && <p className="text-sm text-slate-700">{settings.address}</p>}
              {settings?.phonePrimary && (
                <p className="text-sm text-slate-700">
                  <a href={`tel:${settings.phonePrimary}`} className="font-semibold text-brand-blue">
                    {settings.phonePrimary}
                  </a>
                  {settings?.phoneSecondary && (
                    <>
                      ,{' '}
                      <a href={`tel:${settings.phoneSecondary}`} className="font-semibold text-brand-blue">
                        {settings.phoneSecondary}
                      </a>
                    </>
                  )}
                </p>
              )}
              {settings?.email && (
                <p className="text-sm text-slate-700">
                  <a href={`mailto:${settings.email}`} className="font-semibold text-brand-blue">
                    {settings.email}
                  </a>
                </p>
              )}
              {settings?.mapEmbedUrl && (
                <iframe
                  title="Location map"
                  src={settings.mapEmbedUrl}
                  className="h-64 w-full rounded-lg border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
