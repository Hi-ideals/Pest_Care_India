import { GraduationCap, HeartHandshake, TrendingUp, ShieldCheck } from 'lucide-react';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import { CareersForm } from '../components/forms/CareersForm.jsx';

const PERKS = [
  { icon: GraduationCap, title: 'Hands-On Training', description: 'Learn proven pest management techniques from experienced field supervisors.' },
  { icon: TrendingUp, title: 'Room to Grow', description: 'Clear paths from field technician to supervisor and beyond as you gain experience.' },
  { icon: ShieldCheck, title: 'Safety First', description: 'Proper protective gear and training on every job, every time.' },
  { icon: HeartHandshake, title: 'Supportive Team', description: 'Join a team that values reliability, honesty and taking care of customers.' },
];

const PERK_TINTS = [
  { bg: 'bg-sky-50', text: 'text-sky-600' },
  { bg: 'bg-emerald-50', text: 'text-emerald-600' },
  { bg: 'bg-amber-50', text: 'text-amber-600' },
  { bg: 'bg-rose-50', text: 'text-rose-600' },
];

export default function Careers() {
  return (
    <>
      <Seo
        title="Careers at Pest Care India"
        description="Join the Pest Care India team. Explore open roles and apply online — field technicians, supervisors and support staff across our locations."
        path="/careers"
      />

      <section className="section bg-gradient-to-b from-brand-blue-light/60 to-white">
        <Container className="max-w-3xl text-center">
          <Reveal variant="down">
            <span className="heading-eyebrow">Careers</span>
            <h1 className="mt-2 text-3xl font-bold text-brand-blue-dark sm:text-4xl">Join the Pest Care India Team</h1>
            <p className="mt-4 text-slate-600">
              We're always looking for reliable, hard-working people to join our pest control teams across India.
              Fill out the form below and our HR team will get in touch if there's a fit.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section bg-slate-50">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((perk, i) => {
              const Icon = perk.icon;
              const tint = PERK_TINTS[i % PERK_TINTS.length];
              return (
                <Reveal
                  key={perk.title}
                  variant="tilt"
                  delay={i * 0.08}
                  className="card-hover rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${tint.bg} ${tint.text}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="font-heading mt-4 text-lg font-bold text-brand-blue-dark">{perk.title}</p>
                  <p className="mt-2 text-sm text-slate-600">{perk.description}</p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container className="max-w-2xl">
          <div className="mb-8 text-center">
            <span className="heading-eyebrow">Apply Now</span>
            <h2 className="mt-2 text-2xl font-bold text-brand-blue-dark sm:text-3xl">Submit Your Application</h2>
            <p className="mt-3 text-slate-600">Tell us a bit about yourself and we'll be in touch.</p>
          </div>
          <Reveal variant="up">
            <CareersForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
