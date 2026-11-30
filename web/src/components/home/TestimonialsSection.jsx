import { Quote, Star, UserRound } from 'lucide-react';
import { LazyImage } from '../ui/LazyImage.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import { assetUrl } from '../../lib/assetUrl.js';

function Stars({ rating = 5 }) {
  return (
    <div className="mb-3 flex gap-0.5 text-brand-orange">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4" fill={i < rating ? 'currentColor' : 'none'} strokeWidth={1.5} />
      ))}
    </div>
  );
}

export function TestimonialsGrid({ testimonials = [] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((t, i) => (
        <Reveal
          key={t.id}
          as="blockquote"
          variant={i % 2 === 0 ? 'left' : 'right'}
          delay={i * 0.08}
          className="card-hover relative rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
        >
          <Quote className="absolute right-5 top-5 h-8 w-8 text-brand-blue-light" />
          <Stars rating={t.rating} />
          <p className="relative text-sm italic text-slate-600">&ldquo;{t.content}&rdquo;</p>
          <footer className="mt-5 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-blue-light">
              {t.avatar ? (
                <LazyImage src={assetUrl(t.avatar)} alt={t.name} className="h-full w-full object-cover" />
              ) : (
                <UserRound className="h-5 w-5 text-brand-blue" />
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-blue-dark">{t.name}</p>
              <p className="text-xs text-slate-500">{[t.designation, t.company].filter(Boolean).join(', ')}</p>
            </div>
          </footer>
        </Reveal>
      ))}
    </div>
  );
}
