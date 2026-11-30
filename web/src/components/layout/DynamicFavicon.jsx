import { Helmet } from 'react-helmet-async';
import { useSiteSettings } from '../../hooks/useSite.js';
import { assetUrl } from '../../lib/assetUrl.js';

export function DynamicFavicon() {
  const { data: settings } = useSiteSettings();
  if (!settings?.faviconUrl) return null;

  const href = assetUrl(settings.faviconUrl);

  return (
    <Helmet>
      <link rel="icon" type="image/png" href={href} />
    </Helmet>
  );
}
