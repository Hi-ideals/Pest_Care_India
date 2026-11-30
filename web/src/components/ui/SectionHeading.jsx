import { Reveal } from './Reveal.jsx';

export function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <Reveal as="div" className={`mx-auto mb-10 flex max-w-2xl flex-col ${alignment}`}>
      {eyebrow && <span className="heading-eyebrow">{eyebrow}</span>}
      <h2 className="mt-2 text-3xl font-bold text-brand-blue-dark sm:text-4xl">{title}</h2>
      <span className="mt-3 h-1 w-14 origin-left rounded-full bg-gradient-to-r from-brand-orange to-brand-red" />
      {description && <p className="mt-3 text-slate-600">{description}</p>}
    </Reveal>
  );
}
