/**
 * Direcciones públicas del sitio, de los portales y de los canales de contacto.
 * Las URLs de API y portales se pueden sobreescribir en el build con variables VITE_*.
 */

export const SITE_URL = 'https://helpscan.com.ar';

export const ADMIN_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';
export const HEALTH_API_URL = import.meta.env.VITE_HEALTH_API_URL || ADMIN_API_URL;

export const ADMIN_PORTAL_URL = import.meta.env.VITE_ADMIN_PORTAL_URL || 'https://admin.helpscan.com.ar';
export const HEALTH_PORTAL_URL = import.meta.env.VITE_HEALTH_PORTAL_URL || 'https://salud.helpscan.com.ar';

export const CONTACT_INFO = {
  email: 'info@helpscan.com.ar',
  phoneLabel: '+54 9 223 560-0097',
  whatsappNumber: '5492235600097',
} as const;

export const ROUTES = {
  home: '/',
  admin: '/admin/',
  health: '/salud/',
} as const;

export const SECTION_IDS = {
  hero: 'inicio',
  howItWorks: 'como-funciona',
  solutions: 'soluciones',
  about: 'nosotros',
  contact: 'contacto',
} as const;

/** Enlace a una sección de la Home que funciona desde cualquier página. */
export const homeSectionHref = (sectionId: string): string => `${ROUTES.home}#${sectionId}`;

export const buildWhatsAppUrl = (text: string): string =>
  `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const portalLoginUrl = (portalUrl: string): string => `${portalUrl.replace(/\/$/, '')}/login`;
