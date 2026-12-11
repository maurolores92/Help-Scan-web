import React from 'react';
import { CONTACT_INFO, SECTION_IDS, homeSectionHref } from '../../config/siteConfig';
import { PORTAL_MENU, SOLUTION_MENU } from '../../content/navigationContent';

/** Pie de página común con soluciones, empresa, portales y contacto. */
export const SiteFooter: React.FC = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <img src="/images/HelpScan.webp" alt="HelpScan" width={66} height={44} loading="lazy" />
          <p>
            Escaneo inteligente de documentos para administración y salud, con el respaldo de <strong>HelpCopies SRL</strong>.
          </p>
        </div>

        <div>
          <p className="site-footer__title">Soluciones</p>
          <ul className="site-footer__links">
            {SOLUTION_MENU.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="site-footer__title">Empresa</p>
          <ul className="site-footer__links">
            <li><a href={homeSectionHref(SECTION_IDS.howItWorks)}>Cómo funciona</a></li>
            <li><a href={homeSectionHref(SECTION_IDS.about)}>Nosotros</a></li>
            <li><a href={homeSectionHref(SECTION_IDS.contact)}>Contacto</a></li>
          </ul>
        </div>

        <div>
          <p className="site-footer__title">Clientes</p>
          <ul className="site-footer__links">
            {PORTAL_MENU.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.title}</a>
              </li>
            ))}
            <li><a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a></li>
          </ul>
        </div>
      </div>

      <p className="site-footer__bottom">
        © {new Date().getFullYear()} HelpScan by HelpCopies SRL. Todos los derechos reservados.
      </p>
    </div>
  </footer>
);
