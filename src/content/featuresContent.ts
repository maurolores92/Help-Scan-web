import {
  Cpu,
  Lock,
  Mail,
  MessageCircle,
  Printer,
  SlidersHorizontal,
  Webhook,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export interface Feature {
  icon: LucideIcon;
  tag: string;
  title: string;
  desc: string;
  /** Las destacadas ocupan 2 columnas en la grilla bento y muestran datos de ejemplo. */
  featured?: boolean;
}

export interface ExtractedField {
  label: string;
  value: string;
}

/** Muestra de datos "extraídos" de un comprobante (contenido ilustrativo). */
export const EXTRACTED_SAMPLE: ReadonlyArray<ExtractedField> = [
  { label: 'Proveedor', value: 'Logística Austral S.A.' },
  { label: 'CUIT', value: '30-71234567-8' },
  { label: 'Comprobante', value: 'Factura A 0003-00012845' },
  { label: 'Total', value: '$ 1.284.350,00' },
];

export const FEATURES: ReadonlyArray<Feature> = [
  {
    icon: Zap,
    tag: 'Del papel al control',
    title: 'Escaneás con un toque y ya queda validado',
    desc: 'Apoyás facturas o remitos en el ScanJet de HP, tocás un botón y cada comprobante entra directo a tu tablero ordenado, sin carpetas compartidas.',
    featured: true,
  },
  {
    icon: Printer,
    tag: 'Equipos HP + soporte',
    title: 'Acompañamiento real de HelpCopies SRL',
    desc: 'Te proveemos equipos HP con mantenimiento e insumos cubiertos y te acompañamos en la puesta en marcha.',
  },
  {
    icon: Mail,
    tag: 'Correo electrónico',
    title: 'Olvidate de descargar facturas del mail',
    desc: 'Lo que mandan tus proveedores a la casilla, incluso transferencias, entra solo al circuito y queda clasificado.',
  },
  {
    icon: MessageCircle,
    tag: 'WhatsApp y Telegram',
    title: 'Comprobantes desde calle, obra o depósito',
    desc: 'Mandan la foto de un remito o ticket, el sistema confirma la recepción y administración lo ve listo para revisar.',
  },
  {
    icon: Cpu,
    tag: 'Cero carga manual',
    title: 'Evitá errores de tipeo y gastos duplicados',
    desc: 'Validamos proveedor, CUIT, tipo de comprobante, vencimiento, orden de compra e importes para saber al instante si llegó bien.',
    featured: true,
  },
  {
    icon: Webhook,
    tag: 'Sin cambiar de ERP',
    title: 'Se adapta al sistema que ya usás',
    desc: 'Seguí con Tango, Bejerman, SAP o tu sistema propio. Llevás los datos validados por API cuando los necesites.',
  },
  {
    icon: SlidersHorizontal,
    tag: 'Ubicación inmediata',
    title: 'Encontrá cualquier comprobante ya',
    desc: 'Ubicá facturas o remitos en segundos por proveedor, CUIT, orden de compra, fecha o canal de llegada.',
  },
  {
    icon: Lock,
    tag: 'Control total',
    title: 'Trazabilidad clara para quien revisa',
    desc: 'Espacio privado con permisos por usuario: qué llegó, quién lo validó y en qué estado está.',
  },
];
