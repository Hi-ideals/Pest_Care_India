import { useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Seo } from '../components/seo/Seo.jsx';
import { Container } from '../components/ui/Container.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { LazyImage } from '../components/ui/LazyImage.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import { Spinner, ErrorState, EmptyState } from '../components/ui/QueryState.jsx';
import { useGalleryImages } from '../hooks/useContent.js';
import { assetUrl } from '../lib/assetUrl.js';

export default function Gallery() {
  const { data, isLoading, isError } = useGalleryImages();
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const items = data?.items || [];
  const categories = useMemo(() => {
    const unique = [...new Set(items.map((i) => i.category).filter(Boolean))];
    return ['All', ...unique];
  }, [items]);

  const filtered = category === 'All' ? items : items.filter((i) => i.category === category);

  function openAt(index) {
    setActiveIndex(index);
  }

  function close() {
    setActiveIndex(null);
  }

  function step(delta) {
    setActiveIndex((i) => (i + delta + filtered.length) % filtered.length);
  }

  const active = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <>
      <Seo
        title="Gallery"
        description="See our pest control work in action — before/after photos from residential and commercial projects across India."
        path="/gallery"
      />

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Our Work"
            title="Gallery"
            description="A look at our completed pest control jobs across homes and businesses."
          />

          {categories.length > 2 && (
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                    category === cat
                      ? 'bg-gradient-to-r from-brand-blue to-brand-blue-dark text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {isLoading && <Spinner />}
          {isError && <ErrorState />}
          {!isLoading && !isError && filtered.length === 0 && (
            <EmptyState message="No gallery images yet. Check back soon." />
          )}

          {filtered.length > 0 && (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {filtered.map((item, i) => (
                <Reveal
                  key={item.id}
                  as="button"
                  variant="scale"
                  delay={(i % 6) * 0.06}
                  type="button"
                  onClick={() => openAt(i)}
                  className="card-hover group mb-4 block w-full overflow-hidden rounded-xl border border-slate-100 bg-white text-left shadow-sm"
                >
                  <div className="relative overflow-hidden">
                    <LazyImage
                      src={assetUrl(item.image)}
                      alt={item.title || 'Pest control work'}
                      className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  {(item.title || item.category) && (
                    <div className="p-3">
                      {item.title && <p className="font-heading text-sm font-semibold text-brand-blue-dark">{item.title}</p>}
                      {item.category && <p className="text-xs text-slate-500">{item.category}</p>}
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>

      {active && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4" onClick={close}>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-4"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-4"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="max-h-[85vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <LazyImage
              src={assetUrl(active.image)}
              alt={active.title || 'Pest control work'}
              className="max-h-[75vh] w-auto rounded-lg object-contain"
            />
            {(active.title || active.category) && (
              <div className="mt-3 text-center text-white">
                {active.title && <p className="font-heading text-lg font-semibold">{active.title}</p>}
                {active.category && <p className="text-sm text-white/70">{active.category}</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
