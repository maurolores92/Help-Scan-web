import {
  AlertTriangle,
  Building2,
  ClipboardCheck,
  ClipboardList,
  FileDown,
  FileStack,
  HeartPulse,
  Layers,
  PenLine,
  Search,
  ShieldCheck,
  Split,
  Stethoscope,
  UserRound,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { IconTextItem } from './homeContent';

export const HEALTH_PAIN_POINTS: ReadonlyArray<IconTextItem> = [
  { icon: AlertTriangle, title: 'Débitos por un papel que faltó', text: 'El financiador rechaza o descuenta porque el expediente llegó incompleto.' },
  { icon: Layers, title: 'Lotes de hojas mezcladas', text: 'Pilas de papeles de varios pacientes que alguien tiene que separar a mano.' },
  { icon: ClipboardList, title: 'Cada financiador pide algo distinto', text: 'Qué documentos, en qué orden y en qué formato: depende de la prestación.' },
  { icon: Search, title: 'Historias clínicas difíciles de encontrar', text: 'Carpetas físicas, archivos sueltos y tiempo perdido buscando.' },
];

export interface WorkflowStep {
  icon: LucideIcon;
  title: string;
  text: string;
  points: ReadonlyArray<string>;
}

export const HEALTH_WORKFLOW: ReadonlyArray<WorkflowStep> = [
  {
    icon: FileStack,
    title: 'Escaneás el lote',
    text: 'Pasás toda la pila por el ScanJet HP, o la recibís por email o WhatsApp. No hace falta separar nada antes.',
    points: ['Lotes de muchas hojas en un solo escaneo', 'También desde email, WhatsApp o Telegram'],
  },
  {
    icon: Split,
    title: 'Se separa por paciente',
    text: 'La IA reconoce a cada paciente y cada tipo de documento, y te propone cómo dividir el lote. Vos confirmás o ajustás.',
    points: ['Detecta paciente, DNI y N° de afiliado', 'Podés descartar hojas que no corresponden'],
  },
  {
    icon: ClipboardCheck,
    title: 'El checklist te avisa qué falta',
    text: 'Cada expediente se arma según el tipo de prestación y marca lo que todavía no llegó, antes de presentar.',
    points: ['Requisitos y orden por tipo de prestación', 'Progreso visible de cada expediente'],
  },
  {
    icon: PenLine,
    title: 'Firmás y generás la entrega',
    text: 'Firmás digitalmente las hojas que correspondan y descargás la entrega como PDF único o archivos separados.',
    points: ['Firma por hoja, en una, varias o todas', 'La firma viaja también en cada descarga'],
  },
];

export const HEALTH_FEATURES: ReadonlyArray<IconTextItem> = [
  { icon: UserRound, title: 'Ficha del paciente', text: 'Datos, cobertura, N° de afiliado e historia clínica en un solo lugar.' },
  { icon: ClipboardList, title: 'Prestaciones configurables', text: 'Definí qué documentos pide cada financiador y en qué orden.' },
  { icon: Split, title: 'Separación de lotes con IA', text: 'Un escaneo con hojas de varios pacientes se reparte solo por paciente y tipo de documento.' },
  { icon: PenLine, title: 'Firma digital por hoja', text: 'Firmá una, varias o todas las hojas. La firma viaja con cada descarga.' },
  { icon: FileDown, title: 'Entrega en el formato pedido', text: 'PDF único o archivos separados, ordenados como lo exige cada financiador.' },
  { icon: ShieldCheck, title: 'Permisos y auditoría', text: 'Cada usuario ve lo que le corresponde y queda registro de cada acción.' },
];

export const HEALTH_AUDIENCE: ReadonlyArray<{ icon: LucideIcon; label: string }> = [
  { icon: Building2, label: 'Sanatorios y clínicas' },
  { icon: HeartPulse, label: 'Centros de diagnóstico' },
  { icon: Stethoscope, label: 'Consultorios y centros médicos' },
  { icon: Users, label: 'Prestadores de obras sociales y prepagas' },
  { icon: ClipboardCheck, label: 'Áreas de facturación y auditoría médica' },
];

export const CASE_FILE_PREVIEW = {
  patient: 'Paciente de ejemplo · HC 10234',
  benefitType: 'Obra social · Internación quirúrgica',
  progressPercent: 83,
  items: [
    { label: 'Autorización de la obra social', detail: '2 hojas', state: 'done' },
    { label: 'DNI del paciente', detail: '1 hoja', state: 'done' },
    { label: 'Protocolo quirúrgico', detail: 'Firmado', state: 'signed' },
    { label: 'Epicrisis / resumen de alta', detail: 'Firmado', state: 'signed' },
    { label: 'Registro anestésico', detail: 'Falta', state: 'missing' },
  ],
} as const;
