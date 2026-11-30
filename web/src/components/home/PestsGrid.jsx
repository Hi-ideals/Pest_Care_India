import { Link } from 'react-router-dom';
import { Bug, ArrowRight } from 'lucide-react';
import { LazyImage } from '../ui/LazyImage.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import { assetUrl } from '../../lib/assetUrl.js';

export function PestsGrid({ pests = [] }) {
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      {pests.map((pest, i) => (
        <Reveal key={pest.id} variant="scale" delay={i * 0.05}>
          <Link
            to={`/pests/${pest.slug}`}
            className="card-hover group relative block overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm"
          >
            <div className="mx-auto mb-3 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-brand-blue-light ring-4 ring-white sm:h-32 sm:w-32">
              {pest.image ? (
                <LazyImage src={assetUrl(pest.image)} alt={pest.name} className="h-full w-full object-cover" />
              ) : (
                <Bug className="h-12 w-12 text-brand-blue" />
              )}
            </div>
            <p className="font-heading font-semibold text-brand-blue-dark group-hover:text-brand-orange">{pest.name}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-orange opacity-0 transition-opacity group-hover:opacity-100">
              Learn more <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
