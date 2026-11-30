import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Menu, Sparkles } from 'lucide-react';
import { NAV_LINKS, PORTAL_LOGIN_URL } from '../constants/contactInfo';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useHeaderScrollFallback } from '../hooks/useHeaderScrollFallback';

interface NavbarProps {
  onRequestDemo: () => void;
}

const MENU_ID = 'site-menu';

/** Atributos de Popover API aún no tipados en @types/react 18. */
const popoverAttrs = (enabled: boolean) => (enabled ? ({ popover: 'auto' } as Record<string, string>) : {});
const popoverTargetAttrs = { popovertarget: MENU_ID } as Record<string, string>;

const hideMenu = () => {
  const menu = document.getElementById(MENU_ID);
  if (!menu?.hasAttribute('popover') || !('hidePopover' in menu)) return;
  try {
    menu.hidePopover();
  } catch {
    // Ya estaba cerrado: hidePopover() lanza InvalidStateError en algunos navegadores
  }
};

export const Navbar: React.FC<NavbarProps> = ({ onRequestDemo }) => {
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const isCompact = useMediaQuery('(max-width: 960px)');

  useScrollSpy(navRef);
  useHeaderScrollFallback(headerRef);

  // Al pasar a desktop se quita el atributo popover; cerrar evita un estado abierto huérfano
  useEffect(() => {
    if (!isCompact) hideMenu();
  }, [isCompact]);

  const handleRequestDemo = () => {
    hideMenu();
    onRequestDemo();
  };

  return (
    <header ref={headerRef} className={`site-header${isCompact ? ' is-compact' : ''}`}>
      <div className="container site-header__inner">
        <a href="#inicio" className="brand" aria-label="HelpScan, ir al inicio">
          <img
            className="brand__logo"
            src="/images/optimized/helpscan-logo-128.webp"
            srcSet="/images/optimized/helpscan-logo-64.webp 1x, /images/optimized/helpscan-logo-128.webp 2x"
            width={285}
            height={64}
            alt=""
          />
          <span className="brand__tagline">
            <span className="brand__cloud">CLOUD</span>
            <span>
              por <strong>HelpCopies SRL</strong>
            </span>
          </span>
        </a>

        <nav ref={navRef} className="site-nav" aria-label="Principal">
          <button type="button" className="menu-button" aria-controls={MENU_ID} {...popoverTargetAttrs}>
            <Menu size={18} aria-hidden="true" />
            <span>Menú</span>
          </button>

          <ul id={MENU_ID} className="nav-menu" {...popoverAttrs(isCompact)}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link" onClick={hideMenu}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav-menu__mobile-actions">
              <a href={PORTAL_LOGIN_URL} className="btn btn--secondary btn--block">
                <span>Ingresar al Portal</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <button type="button" onClick={handleRequestDemo} className="btn btn--primary btn--block">
                <Sparkles size={16} aria-hidden="true" />
                <span>Solicitar demostración</span>
              </button>
            </li>
          </ul>
        </nav>

        <div className="nav-actions nav-actions--desktop">
          <a href={PORTAL_LOGIN_URL} className="btn btn--secondary btn--sm">
            <span>Portal Clientes</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button type="button" onClick={onRequestDemo} className="btn btn--primary btn--sm">
            <Sparkles size={15} aria-hidden="true" />
            <span>Solicitar demostración</span>
          </button>
        </div>
      </div>
    </header>
  );
};
