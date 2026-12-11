/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** API de HelpScan Admin (recibe las consultas de Admin). */
  readonly VITE_API_URL?: string;
  /** API de HelpScan Salud (recibe las consultas de Salud). */
  readonly VITE_HEALTH_API_URL?: string;
  /** Portal de clientes de HelpScan Admin. */
  readonly VITE_ADMIN_PORTAL_URL?: string;
  /** Portal de clientes de HelpScan Salud. */
  readonly VITE_HEALTH_PORTAL_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
