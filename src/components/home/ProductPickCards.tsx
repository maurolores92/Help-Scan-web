import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../../config/siteConfig';

const PRODUCT_PICKS = [
  {
    href: ROUTES.admin,
    eyebrow: 'HELPSCAN ADMIN',
    title: 'Facturas y comprobantes',
    text: 'Administración, contabilidad y estudios',
    modifier: '',
  },
  {
    href: ROUTES.health,
    eyebrow: 'HELPSCAN SALUD',
    title: 'Historias clínicas y expedientes',
    text: 'Clínicas, sanatorios y prestadores',
    modifier: 'product-pick--health',
  },
];

/** Las dos puertas de entrada del hero: una por solución. */
export const ProductPickCards: React.FC = () => (
  <div className="product-pick-grid">
    {PRODUCT_PICKS.map((pick) => (
      <a key={pick.href} href={pick.href} className={`tech-card product-pick ${pick.modifier}`}>
        <span className="mono product-pick__eyebrow">{pick.eyebrow}</span>
        <span className="product-pick__title">{pick.title}</span>
        <span className="product-pick__text">
          {pick.text} <ArrowRight size={14} aria-hidden="true" />
        </span>
      </a>
    ))}
  </div>
);
