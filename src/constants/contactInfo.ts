// Datos de contacto únicos para toda la landing (antes el WhatsApp del CTA era un placeholder distinto).
const WHATSAPP_NUMBER = '5492235600097';
const WHATSAPP_GREETING = 'Hola, quisiera solicitar una demostración de Help Scan de HelpCopies SRL';

export const CONTACT_INFO = {
  email: 'info@helpscan.com.ar',
  phoneDisplay: '+54 9 223 560-0097',
  phoneHref: `tel:+${WHATSAPP_NUMBER}`,
  whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING)}`,
} as const;

export const PORTAL_LOGIN_URL = `${import.meta.env.VITE_PORTAL_URL || 'http://localhost:3000'}/login`;

export const NAV_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'HelpCopies SRL', href: '#nosotros' },
  { label: 'Soluciones', href: '#por-que-elegirnos' },
  { label: 'Demos', href: '#demos' },
  { label: 'Contacto', href: '#contacto' },
];
