import {
  Cpu,
  FolderOpen,
  Mail,
  MessageCircle,
  Plug,
  Printer,
  ScanLine,
  Send,
  ShieldCheck,
  Truck,
  Webhook,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface IconTextItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const INTAKE_CHANNELS: ReadonlyArray<{ icon: LucideIcon; label: string }> = [
  { icon: Printer, label: 'ScanJet HP' },
  { icon: Mail, label: 'Email' },
  { icon: MessageCircle, label: 'WhatsApp' },
  { icon: Send, label: 'Telegram' },
  { icon: Webhook, label: 'API / ERP' },
];

export const HOW_IT_WORKS_STEPS: ReadonlyArray<IconTextItem> = [
  {
    icon: ScanLine,
    title: 'Capturá',
    text: 'Un toque en el ScanJet HP, o reenviás por email, WhatsApp o Telegram. Todo llega a un mismo lugar.',
  },
  {
    icon: Cpu,
    title: 'La IA lee',
    text: 'Reconoce el tipo de documento y extrae los datos clave, aunque lleguen lotes mezclados.',
  },
  {
    icon: ShieldCheck,
    title: 'Se ordena y valida',
    text: 'Cada hoja queda clasificada, controlada y con trazabilidad de quién hizo qué.',
  },
  {
    icon: FolderOpen,
    title: 'Lo usás',
    text: 'Lo encontrás en segundos, lo pasás a tu sistema o lo presentás como expediente completo.',
  },
];

export const SUPPORT_HIGHLIGHTS: ReadonlyArray<IconTextItem> = [
  { icon: Printer, title: 'Equipos HP en comodato', text: 'Escáneres ScanJet con mantenimiento e insumos cubiertos.' },
  { icon: Truck, title: 'Instalación en todo el país', text: 'Entregamos, configuramos y capacitamos a tu equipo.' },
  { icon: Plug, title: 'Sin cambiar tu sistema', text: 'Se suma a cómo ya trabajás, con integración por API.' },
  { icon: ShieldCheck, title: 'Privado y auditado', text: 'Espacio aislado por empresa, permisos por usuario y registro de cada acción.' },
];

export const COMPANY_STATS: ReadonlyArray<{ value: string; label: string; tone: 'primary' | 'cyan' | 'health' }> = [
  { value: '+30 años', label: 'de trayectoria de HelpCopies SRL', tone: 'primary' },
  { value: '+4.000', label: 'equipos instalados', tone: 'cyan' },
  { value: '+1.000', label: 'clientes que confían en nosotros', tone: 'health' },
];
