import React from 'react';
import { Building2 } from 'lucide-react';
import { ROUTES } from '../../config/siteConfig';

/**
 * Logo "HelpScan by HelpCopies" que vuelve a la Home.
 * El chip sigue el estilo de los chips "Admin" y "Salud" de los portales,
 * con el degradé que mezcla los colores de ambas ediciones.
 */
export const BrandLogo: React.FC = () => (
  <a href={ROUTES.home} className="brand-logo" aria-label="HelpScan by HelpCopies, ir al inicio">
    <img src="/images/HelpScan-plano.webp" alt="" width={150} height={46} />
    <span className="brand-chip" aria-hidden="true">
      <Building2 size={11} strokeWidth={2.5} />
      HelpCopies
    </span>
  </a>
);
