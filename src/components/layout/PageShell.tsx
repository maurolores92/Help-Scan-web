import React from 'react';
import { SitePage } from '../../content/navigationContent';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { TechBackgroundCanvas } from './TechBackgroundCanvas';

interface PageShellProps {
  currentPage: SitePage;
  contactHref: string;
  children: React.ReactNode;
}

/** Estructura común de cada página: fondo animado, menú, contenido y pie. */
export const PageShell: React.FC<PageShellProps> = ({ currentPage, contactHref, children }) => (
  <div className="page-shell">
    <TechBackgroundCanvas />
    <SiteHeader currentPage={currentPage} contactHref={contactHref} />
    <main className="page-shell__main">{children}</main>
    <SiteFooter />
  </div>
);
