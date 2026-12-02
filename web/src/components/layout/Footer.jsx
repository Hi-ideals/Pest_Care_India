import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Youtube, ShieldCheck } from 'lucide-react';
import { useSiteSettings, useMenu } from '../../hooks/useSite.js';
import { assetUrl } from '../../lib/assetUrl.js';
import { Container } from '../ui/Container.jsx';

const SOCIAL_META = {
  facebookUrl: { label: 'Facebook', Icon: Facebook },
  instagramUrl: { label: 'Instagram', Icon: Instagram },
  twitterUrl: { label: 'Twitter', Icon: Twitter },
  linkedinUrl: { label: 'LinkedIn', Icon: Linkedin },
  youtubeUrl: { label: 'YouTube', Icon: Youtube },
};

export function Footer() {
  const { data: settings } = useSiteSettings();
  const { data: menu } = useMenu('footer');
  const items = menu?.items || [];
  const logoSrc = assetUrl(settings?.logoUrl);
  const socialLinks = Object.entries(SOCIAL_META).filter(([key]) => settings?.[key]);

  return (
    <footer className="relative bg-brand-blue-dark text-slate-300">
      <div className="h-1.5 bg-gradient-to-r from-brand-red via-brand-orange to-brand-green" />

      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="inline-block transition-opacity hover:opacity-90">
            <div className="mb-4 inline-flex items-center gap-2 rounded-xl bg-white p-3 shadow-lg">
              {logoSrc && <img src={logoSrc} alt={settings?.siteName} className="h-20 w-auto" />}
            </div>
            <p className="font-heading text-lg font-bold text-white">{settings?.siteName || 'Pest Care India'}</p>
            <p className="mt-1 text-sm text-slate-400">{settings?.tagline}</p>
          </Link>
          {socialLinks.length > 0 && (
            <div className="mt-5 flex gap-2">
              {socialLinks.map(([key, { label, Icon }]) => (
                <a
                  key={key}
                  href={settings[key]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-orange"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wide text-white">Quick Links</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {items.map((item) => (
              <li key={item.id}>
                <Link to={item.url} className="transition-colors hover:text-brand-orange">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wide text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            {settings?.address && (
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span>{settings.address}</span>
              </li>
            )}
            {settings?.phonePrimary && (
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-orange" />
                <a href={`tel:${settings.phonePrimary}`} className="hover:text-brand-orange">
                  {settings.phonePrimary}
                  {settings?.phoneSecondary && `, ${settings.phoneSecondary}`}
                </a>
              </li>
            )}
            {settings?.email && (
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-orange" />
                <a href={`mailto:${settings.email}`} className="hover:text-brand-orange">
                  {settings.email}
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wide text-white">Why Pest Care India</h3>
          <ul className="space-y-3 text-sm">
            {['Licensed & BBMP-registered', 'Eco-friendly treatments', '10-year termite guarantee', 'Trained technicians', 'Same-week scheduling'].map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-brand-green" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {settings?.siteName || 'Pest Care India'}. All rights reserved.
      </div>
    </footer>
  );
}
