/** Datos del formulario único de contacto. */
export interface ContactFormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  managementSystem: string;
  healthInsurers: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

/** Contrato del endpoint público POST /demo-requests (igual en Admin y en Salud). */
export interface DemoRequestPayload {
  fullName: string;
  companyName: string;
  email: string;
  phone?: string;
  managementSystem?: string;
  scannersCount?: string;
  selectedDemo?: string;
  message?: string;
  source?: 'demo_modal' | 'contact_section';
}

/** Pregunta frecuente: se muestra en la página y en el JSON-LD de cada HTML. */
export interface FaqEntry {
  question: string;
  answer: string;
}
