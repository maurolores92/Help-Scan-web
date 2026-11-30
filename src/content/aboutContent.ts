import { AlertTriangle, Clock, FolderOpen, RefreshCw, type LucideIcon } from 'lucide-react';

export interface PainPoint {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface SolutionPillar {
  title: string;
  desc: string;
}

export const PAIN_POINTS: ReadonlyArray<PainPoint> = [
  {
    icon: FolderOpen,
    title: 'Comprobantes por todos lados',
    desc: 'Facturas y remitos que llegan por mail, WhatsApp o papel y nadie sabe dónde quedaron.',
  },
  {
    icon: Clock,
    title: 'Horas de carga manual',
    desc: 'Personal descargando adjuntos, cargando importes a mano o buscando entre archivos sueltos.',
  },
  {
    icon: AlertTriangle,
    title: 'Riesgo de cargar mal o duplicar',
    desc: 'Pasar mal un importe o una fecha, duplicar un gasto o demorar el control del mes.',
  },
  {
    icon: RefreshCw,
    title: 'Miedo a cambiar de sistema',
    desc: 'La molestia de pensar en cambiar tu sistema contable o ERP, o armar procesos complejos.',
  },
];

export const SOLUTION_PILLARS: ReadonlyArray<SolutionPillar> = [
  {
    title: 'Entra solo, sin importar el canal',
    desc: 'Lo que llega por correo, WhatsApp, Telegram, escáner HP o integración pasa directo al circuito, sin descargar archivos uno por uno.',
  },
  {
    title: 'Queda ordenado y legible al instante',
    desc: 'Cada comprobante deja de ser un archivo suelto y pasa a tener sus datos clave ordenados para validar importes y fechas.',
  },
  {
    title: 'Listo para tu gestión, con respaldo',
    desc: 'Ubicás cualquier comprobante en segundos o llevás la información a tu sistema habitual, con equipos HP y puesta en marcha de HelpCopies SRL.',
  },
];
