import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Mail, MessageCircle, Phone, MapPin, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useSiteSettings, useMenu } from '../../hooks/useSite.js';
import { assetUrl } from '../../lib/assetUrl.js';
import { SearchOverlay } from './SearchOverlay.jsx';

const SERVICE_LINKS = [
  { label: 'All Services', to: '/services' },
  { label: 'Residential', to: '/services/residential' },
  { label: 'Commercial', to: '/services/commercial' },
];

export function Header() {
  const { data: settings } = useSiteSettings();
  const { data: menu } = useMenu('header');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = (menu?.items || []).filter((i) => i.label.toLowerCase() !== 'residential' && i.label.toLowerCase() !== 'commercial');
  const logoSrc = assetUrl(settings?.logoUrl);

  return (
    // display:contents so each row below is its own sticky element against the FULL PAGE
    // (not against this short <header> box, which would cap how far it can stay stuck).
    <header className="contents">
      {/* Row 1: logo + utility links (sticky only on mobile/tablet, where the dark bar is hidden) */}
      <div className={`sticky top-0 z-40 border-b border-slate-100 bg-gradient-to-r from-sky-100 via-indigo-50 to-emerald-100 transition-shadow lg:static lg:bg-none lg:bg-white ${scrolled ? 'shadow-md lg:shadow-none' : ''}`}>
        <div className="h-1 bg-gradient-to-r from-brand-orange via-brand-blue to-brand-green" />
        <div className="container-px flex items-center justify-between py-2">
          <Link to="/" className="group flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={settings?.siteName || 'Pest Care India'}
                className="h-14 w-auto drop-shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-16"
              />
            ) : (
              <span className="font-heading text-2xl font-extrabold text-brand-blue">Pest Care India</span>
            )}
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-heading bg-gradient-to-r from-brand-green to-emerald-500 bg-clip-text text-2xl font-bold text-transparent">
                {settings?.siteName || 'Pest Care India'}
              </span>
              <span className="font-heading text-sm font-medium text-slate-500">{settings?.tagline}</span>
            </span>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/locations"
              className="group flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-brand-blue-light hover:text-brand-blue"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-blue-light text-brand-blue transition-colors group-hover:bg-white">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              Locations
            </Link>
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="group flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-amber-50 hover:text-brand-orange"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-50 text-brand-orange transition-colors group-hover:bg-white">
                <Search className="h-3.5 w-3.5" />
              </span>
              Search
            </button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-5 w-5 text-brand-blue-dark" /> : <Menu className="h-5 w-5 text-brand-blue-dark" />}
          </button>
        </div>
      </div>

      {/* Row 2: main nav (relative so the search dropdown anchors to this row, not the whole header) */}
      <div className="relative hidden border-b border-slate-100 bg-gradient-to-b from-white to-slate-50/70 shadow-[0_1px_3px_rgba(15,23,42,0.04)] md:block">
        <div className="container-px flex items-center justify-center gap-8 py-2.5">
          <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)}>
            About Us
          </NavLink>
          <NavLink to="/pests" className={({ isActive }) => navLinkClass(isActive)}>
            Pests
          </NavLink>

          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button
              type="button"
              className="font-heading relative flex items-center gap-1 py-1 text-base font-semibold text-brand-blue-dark after:absolute after:inset-x-0 after:-bottom-1 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-orange after:transition-transform after:duration-200 hover:text-brand-orange hover:after:scale-x-100"
            >
              Services <ChevronDown className="h-4 w-4" />
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 top-full z-50 w-52 -translate-x-1/2 rounded-lg border border-slate-100 bg-white py-2 shadow-xl">
                {SERVICE_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="font-heading block px-4 py-2 text-base font-medium text-slate-600 hover:bg-brand-blue-light hover:text-brand-blue"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/gallery" className={({ isActive }) => navLinkClass(isActive)}>
            Gallery
          </NavLink>

          {items
            .filter((i) => !['home', 'pests', 'about us', 'contact'].includes(i.label.toLowerCase()) && i.label.toLowerCase() !== 'services')
            .map((item) => (
              <NavLink key={item.id} to={item.url} className={({ isActive }) => navLinkClass(isActive)}>
                {item.label}
              </NavLink>
            ))}

          <NavLink to="/careers" className={({ isActive }) => navLinkClass(isActive)}>
            Careers
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => navLinkClass(isActive)}>
            Contact
          </NavLink>

          <Link to="/book-a-survey" className="btn-primary px-6! py-2.5! text-sm!">
            Book a Survey
          </Link>
        </div>

        {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
      </div>

      {/* Row 3: dark contact utility bar — sticky on desktop once the logo/nav rows scroll away */}
      <div
        className={`hidden bg-gradient-to-r from-brand-blue-dark via-[#0f2a66] to-brand-blue-dark lg:sticky lg:top-0 lg:z-40 lg:block transition-shadow ${scrolled ? 'shadow-md' : ''}`}
      >
        <div className="container-px flex items-center justify-center gap-10 py-2.5 text-white">
          <a href="/contact" className="group flex items-center gap-2.5 text-sm transition-colors hover:text-brand-orange">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
              <Mail className="h-4 w-4" />
            </span>
            <span>
              Click Here To <span className="font-heading block text-base font-semibold">Contact Us</span>
            </span>
          </a>
          {settings?.whatsappNumber && (
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 text-sm transition-colors hover:text-brand-orange"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span>
                Chat with us <span className="font-heading block text-base font-semibold">WhatsApp Us</span>
              </span>
            </a>
          )}
          {settings?.phonePrimary && (
            <a href={`tel:${settings.phonePrimary}`} className="group flex items-center gap-2.5 text-sm transition-colors hover:text-brand-orange">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                Call us <span className="font-heading block text-base font-semibold">{settings.phonePrimary}</span>
              </span>
            </a>
          )}
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <div className="container-px flex flex-col gap-0.5 py-3">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/pests" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
              Pests
            </NavLink>
            {SERVICE_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
                {link.label === 'All Services' ? 'Services' : `${link.label} Services`}
              </NavLink>
            ))}
            <NavLink to="/locations" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
              Locations
            </NavLink>
            <NavLink to="/gallery" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
              Gallery
            </NavLink>
            <NavLink to="/blog" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
              Blog
            </NavLink>
            <NavLink to="/careers" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
              Careers
            </NavLink>
            <NavLink to="/contact" onClick={() => setMobileOpen(false)} className={mobileLinkClass}>
              Contact
            </NavLink>

            {settings?.phonePrimary && (
              <a href={`tel:${settings.phonePrimary}`} className="font-heading mt-2 flex items-center gap-2 rounded-md bg-slate-50 px-3 py-2.5 text-base font-semibold text-brand-blue-dark">
                <Phone className="h-4 w-4" /> {settings.phonePrimary}
              </a>
            )}
            <Link to="/book-a-survey" onClick={() => setMobileOpen(false)} className="btn-primary mt-2 justify-center">
              Book a Free Survey
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function navLinkClass(isActive) {
  return `font-heading relative py-1 text-base font-semibold transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-orange after:transition-transform after:duration-200 hover:text-brand-orange hover:after:scale-x-100 ${
    isActive ? 'text-brand-orange after:scale-x-100' : 'text-brand-blue-dark'
  }`;
}

function mobileLinkClass({ isActive }) {
  return `font-heading rounded-md px-2 py-2.5 text-base font-semibold ${isActive ? 'bg-brand-blue-light text-brand-blue' : 'text-brand-blue-dark hover:bg-slate-50'}`;
}
