import { AlertTriangle, Clock, Cpu, FolderOpen, Lock, Mail, MessageCircle, Printer, RefreshCw, SlidersHorizontal, Webhook, Zap } from 'lucide-react';
import type { IconTextItem } from './homeContent';
import type { FeatureItem } from '../components/ui/FeatureCard';

export const ADMIN_PAIN_POINTS: ReadonlyArray<IconTextItem> = [
  { icon: FolderOpen, title: 'Comprobantes por todos lados', text: 'Facturas y remitos que llegan por mail, WhatsApp o papel y nadie sabe dónde quedaron.' },
  { icon: Clock, title: 'Horas de carga manual', text: 'Personal descargando adjuntos, cargando importes a mano o buscando entre archivos sueltos.' },
  { icon: AlertTriangle, title: 'Riesgo de cargar mal o duplicar', text: 'Pasar mal un importe o una fecha, duplicar un gasto o demorar el control del mes.' },
  { icon: RefreshCw, title: 'Miedo a cambiar de sistema', text: 'La molestia de pensar en cambiar tu ERP actual o armar procesos complejos.' },
];

export const ADMIN_FEATURES: ReadonlyArray<FeatureItem> = [
  { icon: Printer, accent: '#32a048', tag: 'Equipos HP + Soporte', title: 'Acompañamiento real de HelpCopies SRL', text: 'No te dejamos solo con un software: equipos HP con mantenimiento e insumos cubiertos y puesta en marcha real.' },
  { icon: Zap, accent: '#0284c7', tag: 'Del papel al control', title: 'Escaneás con un toque y ya queda validado', text: 'Apoyás facturas o remitos en el ScanJet de HP, tocás un botón y cada comprobante entra directo a tu tablero ordenado.' },
  { icon: Mail, accent: '#059669', tag: 'Correo electrónico', title: 'Olvidate de descargar facturas del mail', text: 'Todo lo que mandan tus proveedores a la casilla, incluso comprobantes de transferencia, entra solo y queda clasificado.' },
  { icon: MessageCircle, accent: '#16a34a', tag: 'WhatsApp y Telegram', title: 'Comprobantes desde calle, obra o depósito', text: 'Mandan la foto de un remito o ticket, el sistema confirma la recepción y administración lo ve listo para revisar.' },
  { icon: Cpu, accent: '#7c3aed', tag: 'Cero carga manual', title: 'Evitá errores de tipeo y gastos duplicados', text: 'Validamos proveedor, CUIT, tipo de comprobante, vencimiento, orden de compra e importes.' },
  { icon: Webhook, accent: '#b45309', tag: 'Sin cambiar de ERP', title: 'Se adapta al sistema que ya usás', text: 'Seguí con Tango, Bejerman, SAP o tu sistema propio. Llevás los datos validados por API cuando los necesites.' },
  { icon: SlidersHorizontal, accent: '#0369a1', tag: 'Ubicación inmediata', title: '¿Dónde quedó ese comprobante? Encontralo ya', text: 'Ubicá cualquier factura o remito en segundos por proveedor, CUIT, orden de compra, fecha o canal de llegada.' },
  { icon: Lock, accent: '#0f172a', tag: 'Control total', title: 'Trazabilidad clara para quien revisa', text: 'Espacio privado con permisos por usuario: qué llegó, quién lo validó y en qué estado está.' },
];

export const COMPATIBLE_SYSTEMS: ReadonlyArray<string> = ['Tango', 'Bejerman', 'Softland', 'SAP', 'Colppy', 'Odoo', 'Tu sistema propio'];
