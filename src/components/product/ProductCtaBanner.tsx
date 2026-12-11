import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { contactHrefFor } from '../../config/contactProducts';
import { ROUTES, buildWhatsAppUrl } from '../../config/siteConfig';

interface ProductCtaBannerProps {
  variant: 'admin' | 'health';
  title: string;
  text: string;
}

const CROSS_SELL = {
  admin: { question: '¿Trabajás en salud?', label: 'Conocé HelpScan Salud', href: ROUTES.health, className: 'cross-sell--health' },
  health: { question: '¿Buscás ordenar facturas y comprobantes?', label: 'Conocé HelpScan Admin', href: ROUTES.admin, className: '' },
} as const;

/** Cierre de cada página de producto: consulta (formulario o WhatsApp) y enlace a la otra solución. */
export const ProductCtaBanner: React.FC<ProductCtaBannerProps> = ({ variant, title, text }) => {
  const product = variant === 'health' ? 'health' : 'admin';
  const productName = variant === 'health' ? 'HelpScan Salud' : 'HelpScan Admin';
  const crossSell = CROSS_SELL[variant];

  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container">
        <div className={`cta-band ${variant === 'health' ? 'cta-band--health' : ''}`}>
          <div className="cta-band__copy">
            <h2 id="cta-title">{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-band__actions">
            <a href={contactHrefFor(product)} className="btn-light">
              Solicitar demostración
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(`Hola, quiero consultar por ${productName}.`)}
              className="btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
        <p className={`cross-sell ${crossSell.className}`}>
          {crossSell.question} <a href={crossSell.href}>{crossSell.label} →</a>
        </p>
      </div>
    </section>
  );
};
