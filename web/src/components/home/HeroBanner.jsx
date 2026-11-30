import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import { useSiteSettings } from '../../hooks/useSite.js';
import { assetUrl } from '../../lib/assetUrl.js';
import { Typewriter } from '../ui/Typewriter.jsx';

const heroBtnBase =
  'font-heading grid grid-cols-[auto_1fr] items-center gap-3 rounded-lg px-8 py-4 text-lg font-bold shadow-lg transition-all hover:-translate-y-0.5';

// Icon gets its own fixed-size grid column on the left; the label gets the
// rest of the button as a column and centers within it — so icon and label
// always keep a clean gap, on both full-width (mobile) and auto-width (desktop)
// buttons, instead of centering icon+label as one shifted-left group.
function HeroBtnContent({ icon: Icon, children }) {
  return (
    <>
      <Icon className="h-6 w-6 shrink-0 justify-self-start" />
      <span className="text-center">{children}</span>
    </>
  );
}

// Each button pops in on its own, staggered, with a little flip/bounce —
// deliberately different from the fade-up used for the rest of the site.
const MotionLink = motion(Link);

function HeroButton({ i, show, as = 'a', className, ...props }) {
  const Component = as === Link ? MotionLink : motion.a;
  return (
    <Component
      initial={{ opacity: 0, scale: 0.6, rotate: -8, y: 16 }}
      animate={show ? { opacity: 1, scale: 1, rotate: 0, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 16, delay: i * 0.14 }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={className}
      {...props}
    />
  );
}

function useImageLoads(src) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!src) return setOk(false);
    let active = true;
    const img = new Image();
    img.onload = () => active && setOk(true);
    img.onerror = () => active && setOk(false);
    img.src = src;
    return () => {
      active = false;
    };
  }, [src]);
  return ok;
}

function HeroContent({ title, subtitle, ctaText, ctaLink, settings }) {
  const [titleDone, setTitleDone] = useState(false);

  return (
    <motion.div exit={{ opacity: 0, transition: { duration: 0.2 } }} className="flex flex-col items-center">
      <h1 className="font-heading mx-auto max-w-3xl text-4xl font-extrabold leading-tight text-white drop-shadow-sm sm:text-5xl">
        <Typewriter text={title} onComplete={() => setTitleDone(true)} />
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={titleDone ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-5 max-w-2xl text-lg text-amber-50/90"
      >
        {subtitle}
      </motion.p>

      <div className="mt-9 flex w-full max-w-sm flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
        <HeroButton
          i={0}
          show={titleDone}
          as={Link}
          to={ctaLink}
          className={`${heroBtnBase} w-full bg-brand-blue text-white hover:bg-brand-blue-dark sm:w-auto sm:min-w-[220px]`}
        >
          <HeroBtnContent icon={CalendarCheck}>{ctaText}</HeroBtnContent>
        </HeroButton>
        {settings?.phonePrimary && (
          <HeroButton
            i={1}
            show={titleDone}
            href={`tel:${settings.phonePrimary}`}
            className={`${heroBtnBase} w-full bg-white text-brand-blue hover:bg-slate-50 sm:w-auto sm:min-w-[220px]`}
          >
            <HeroBtnContent icon={Phone}>{settings.phonePrimary}</HeroBtnContent>
          </HeroButton>
        )}
        {settings?.whatsappNumber && (
          <HeroButton
            i={2}
            show={titleDone}
            href={`https://wa.me/${settings.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className={`${heroBtnBase} w-full bg-white text-brand-blue hover:bg-slate-50 sm:w-auto sm:min-w-[220px]`}
          >
            <HeroBtnContent icon={MessageCircle}>WhatsApp Now</HeroBtnContent>
          </HeroButton>
        )}
      </div>
    </motion.div>
  );
}

export function HeroBanner({ banners = [] }) {
  const { data: settings } = useSiteSettings();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (banners.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % banners.length), 7000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const banner = banners[index];
  const imageSrc = assetUrl(banner?.image);
  const imageLoaded = useImageLoads(imageSrc);

  const title = banner?.title || 'Total Freedom From Pests!';
  const subtitle = banner?.subtitle || 'Fast & reliable pest control for homes and businesses across India.';
  const ctaText = banner?.ctaText || 'Book Online';
  const ctaLink = banner?.ctaLink || '/book-a-survey';

  return (
    // Fixed min-height (instead of letting padding+content size the box) so switching between a
    // one-line and two-line banner title never changes the section's height — that height change
    // was what made the background image appear to "jump"/resize on every slide transition.
    <div className="relative isolate flex min-h-[580px] flex-col overflow-hidden bg-gradient-to-br from-[#2b1507] via-[#6b3a12] to-[#9a5a1c] sm:min-h-[600px] lg:min-h-[640px]">
      {imageLoaded ? (
        <>
          {/* A wide landscape photo in a tall mobile box gets cropped hard by object-cover — a
              shorter box (above) + a right-of-center focal point keeps the flowers/sweets/roach
              in frame instead of zooming into a bare patch of table. */}
          <img src={imageSrc} alt="" className="absolute inset-0 h-full w-full object-cover object-[65%_center] sm:object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
        </>
      ) : (
        <div className="absolute inset-0">
          <div className="absolute -left-10 top-6 h-56 w-56 rounded-full bg-brand-red/40 blur-3xl" />
          <div className="absolute left-1/3 top-0 h-40 w-40 rounded-full bg-amber-300/30 blur-3xl" />
          <div className="absolute right-10 top-10 h-72 w-72 rounded-full bg-brand-orange/40 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-52 w-52 rounded-full bg-amber-500/30 blur-3xl" />
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />
        </div>
      )}

      <div className="container-px relative flex flex-1 flex-col items-center justify-center py-10 text-center">
        <AnimatePresence mode="wait">
          <HeroContent
            key={banner?.id || index}
            title={title}
            subtitle={subtitle}
            ctaText={ctaText}
            ctaLink={ctaLink}
            settings={settings}
          />
        </AnimatePresence>
      </div>

      {banners.length > 1 && (
        <div className="relative flex justify-center gap-2 pb-4">
          {banners.map((b, i) => (
            <button
              key={b.id}
              type="button"
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-brand-orange' : 'w-4 bg-white/40'}`}
            />
          ))}
        </div>
      )}

      <div className="relative flex justify-center pb-5 text-white/70">
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </div>
    </div>
  );
}
