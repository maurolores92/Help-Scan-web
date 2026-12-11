import React from 'react';
import { MessageSquare } from 'lucide-react';
import { PORTAL_MENU, SECTION_LINKS, SOLUTION_MENU } from '../../content/navigationContent';
import { ROUTES } from '../../config/siteConfig';

interface MobileMenuProps {
  id: string;
  contactHref: string;
  onNavigate: () => void;
}

/** Menú desplegado en pantallas chicas: secciones, soluciones, portales y consulta. */
export const MobileMenu: React.FC<MobileMenuProps> = ({ id, contactHref, onNavigate }) => (
  <nav id={id} className="mobile-menu" aria-label="Menú principal">
    <a href={ROUTES.home} className="mobile-menu__link" onClick={onNavigate}>
      Inicio
    </a>
    <span className="mobile-menu__group">Soluciones</span>
    {SOLUTION_MENU.map((item) => (
      <a key={item.href} href={item.href} className="mobile-menu__link" onClick={onNavigate}>
        {item.title}
      </a>
    ))}
    <span className="mobile-menu__group">HelpScan</span>
    {SECTION_LINKS.map((link) => (
      <a key={link.href} href={link.href} className="mobile-menu__link" onClick={onNavigate}>
        {link.label}
      </a>
    ))}
    <span className="mobile-menu__group">Portales de clientes</span>
    {PORTAL_MENU.map((item) => (
      <a key={item.href} href={item.href} className="mobile-menu__link" style={{ color: 'var(--color-primary-hover)' }}>
        {item.title} →
      </a>
    ))}
    <a href={contactHref} className="btn-primary" style={{ marginTop: '1rem' }} onClick={onNavigate}>
      <MessageSquare size={16} aria-hidden="true" />
      Consultar
    </a>
  </nav>
);
