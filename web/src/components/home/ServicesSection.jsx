import { Link } from 'react-router-dom';
import { Wrench, ArrowRight } from 'lucide-react';
import { LazyImage } from '../ui/LazyImage.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import { assetUrl } from '../../lib/assetUrl.js';

export function ServicesGrid({ services = [] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, i) => (
        <Reveal key={service.id} delay={i * 0.07}>
          <Link
            to={`/services/${service.slug}`}
            className="card-hover group block overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
          >
            <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-brand-blue-light to-white">
              {service.image ? (
                <LazyImage
                  src={assetUrl(service.image)}
                  alt={service.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <Wrench className="h-14 w-14 text-brand-blue/30" />
              )}
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-blue shadow">
                {service.type}
              </span>
            </div>
            <div className="p-5">
              <p className="font-heading text-lg font-bold text-brand-blue-dark group-hover:text-brand-orange">{service.name}</p>
              <p className="mt-2 text-sm text-slate-600">{service.shortDescription}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-orange">
                Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
