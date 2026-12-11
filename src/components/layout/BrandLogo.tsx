import React from 'react';
import { ROUTES } from '../../config/siteConfig';

/** Logo "HelpScan by HelpCopies" que vuelve a la Home. */
export const BrandLogo: React.FC = () => (
  <a href={ROUTES.home} className="brand-logo" aria-label="HelpScan by HelpCopies, ir al inicio">
    <img src="/images/HelpScan-plano.webp" alt="" width={150} height={46} />
    <span className="brand-logo__tagline">
      by <strong>HelpCopies</strong>
    </span>
  </a>
);
