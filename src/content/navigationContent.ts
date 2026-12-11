import { ADMIN_PORTAL_URL, HEALTH_PORTAL_URL, ROUTES, SECTION_IDS, homeSectionHref, portalLoginUrl } from '../config/siteConfig';

export type SitePage = 'home' | 'admin' | 'health';

export interface NavMenuItem {
  title: string;
  text: string;
  href: string;
  /** Página propia del ítem, para marcarlo como activo. */
  page?: SitePage;
}

export const SOLUTION_MENU: ReadonlyArray<NavMenuItem> = [
  { title: 'HelpScan Admin', text: 'Facturas, remitos y comprobantes listos para tu sistema.', href: ROUTES.admin, page: 'admin' },
  { title: 'HelpScan Salud', text: 'Historias clínicas y expedientes listos para presentar.', href: ROUTES.health, page: 'health' },
];

export const PORTAL_MENU: ReadonlyArray<NavMenuItem> = [
  { title: 'Ingresar a HelpScan Admin', text: 'admin.helpscan.com.ar', href: portalLoginUrl(ADMIN_PORTAL_URL) },
  { title: 'Ingresar a HelpScan Salud', text: 'salud.helpscan.com.ar', href: portalLoginUrl(HEALTH_PORTAL_URL) },
];

/** Links simples del menú (los que no son desplegables). Llevan a secciones de la Home. */
export const SECTION_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Cómo funciona', href: homeSectionHref(SECTION_IDS.howItWorks) },
  { label: 'Nosotros', href: homeSectionHref(SECTION_IDS.about) },
  { label: 'Contacto', href: homeSectionHref(SECTION_IDS.contact) },
];
