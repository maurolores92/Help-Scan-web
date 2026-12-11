import { ADMIN_API_URL, HEALTH_API_URL, ROUTES, SECTION_IDS } from './siteConfig';

/** Producto por el que consulta el visitante en el formulario único de la Home. */
export type ContactProduct = 'admin' | 'health' | 'both' | 'unsure';

interface ContactProductOption {
  id: ContactProduct;
  label: string;
  /** Valor en la URL (?producto=...), en español porque es público. */
  queryValue: string;
  /** Texto que se guarda como "demo seleccionada" para que el equipo comercial sepa qué pidió. */
  leadLabel: string;
  /** Backends que reciben la consulta. */
  apiUrls: string[];
}

export const CONTACT_PRODUCT_OPTIONS: ReadonlyArray<ContactProductOption> = [
  { id: 'admin', label: 'HelpScan Admin', queryValue: 'admin', leadLabel: 'HelpScan Admin', apiUrls: [ADMIN_API_URL] },
  { id: 'health', label: 'HelpScan Salud', queryValue: 'salud', leadLabel: 'HelpScan Salud', apiUrls: [HEALTH_API_URL] },
  {
    id: 'both',
    label: 'Las dos',
    queryValue: 'ambos',
    leadLabel: 'HelpScan Admin + Salud',
    apiUrls: Array.from(new Set([ADMIN_API_URL, HEALTH_API_URL])),
  },
  { id: 'unsure', label: 'No estoy seguro', queryValue: 'consulta', leadLabel: 'HelpScan (sin definir)', apiUrls: [ADMIN_API_URL] },
];

export const DEFAULT_CONTACT_PRODUCT: ContactProduct = 'unsure';

export const findContactProduct = (id: ContactProduct): ContactProductOption =>
  CONTACT_PRODUCT_OPTIONS.find((option) => option.id === id) ?? CONTACT_PRODUCT_OPTIONS[0];

/** Lee el producto preseleccionado desde ?producto=... (los botones de /admin y /salud lo envían). */
export const readContactProductFromUrl = (search: string): ContactProduct => {
  const queryValue = new URLSearchParams(search).get('producto');
  const match = CONTACT_PRODUCT_OPTIONS.find((option) => option.queryValue === queryValue);
  return match ? match.id : DEFAULT_CONTACT_PRODUCT;
};

/** Enlace al formulario de la Home con el producto ya elegido. */
export const contactHrefFor = (product: ContactProduct): string =>
  `${ROUTES.home}?producto=${findContactProduct(product).queryValue}#${SECTION_IDS.contact}`;

export const asksForManagementSystem = (product: ContactProduct): boolean => product !== 'health';

export const asksForHealthInsurers = (product: ContactProduct): boolean => product === 'health' || product === 'both';
