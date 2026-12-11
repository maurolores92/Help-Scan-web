import React, { useState } from 'react';
import { Menu, MessageSquare, X } from 'lucide-react';
import { useScrolled } from '../../hooks/useScrolled';
import { PORTAL_MENU, SECTION_LINKS, SOLUTION_MENU, SitePage } from '../../content/navigationContent';
import { ROUTES } from '../../config/siteConfig';
import { BrandLogo } from './BrandLogo';
import { NavDropdown } from './NavDropdown';
import { MobileMenu } from './MobileMenu';

interface SiteHeaderProps {
  currentPage: SitePage;
  /** A dónde lleva "Consultar" (en /admin y /salud llega con el producto elegido). */
  contactHref: string;
}

const MOBILE_MENU_ID = 'mobile-menu';

/** Menú superior fijo, común a las tres páginas. */
export const SiteHeader: React.FC<SiteHeaderProps> = ({ currentPage, contactHref }) => {
  const scrolled = useScrolled();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isProductPage = currentPage !== 'home';
  const ctaClass = currentPage === 'health' ? 'btn-health' : 'btn-primary';

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__bar">
        <BrandLogo />

        <nav className="site-nav" aria-label="Menú principal">
          <a href={ROUTES.home} className={`site-nav__link ${currentPage === 'home' ? 'site-nav__link--active' : ''}`}>
            Inicio
          </a>
          <NavDropdown label="Soluciones" items={SOLUTION_MENU} isActive={isProductPage} />
          {SECTION_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="site-nav__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <NavDropdown label="Ingresar" items={PORTAL_MENU} alignEnd buttonClassName="btn-secondary" />
          <a href={contactHref} className={ctaClass} style={{ padding: '0.62rem 1.25rem', fontSize: '0.9rem' }}>
            <MessageSquare size={15} aria-hidden="true" />
            Consultar
          </a>
        </div>

        <button
          type="button"
          className="site-header__toggle"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
          aria-controls={MOBILE_MENU_ID}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && <MobileMenu id={MOBILE_MENU_ID} contactHref={contactHref} onNavigate={() => setMobileOpen(false)} />}
    </header>
  );
};
