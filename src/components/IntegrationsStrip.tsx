import React from 'react';
import { Mail, MessageCircle, Printer, Send, Webhook, type LucideIcon } from 'lucide-react';

const CHANNELS: ReadonlyArray<{ icon: LucideIcon; label: string }> = [
  { icon: Printer, label: 'ScanJet de HP' },
  { icon: Mail, label: 'Correo' },
  { icon: MessageCircle, label: 'WhatsApp' },
  { icon: Send, label: 'Telegram' },
  { icon: Webhook, label: 'API' },
];

const COMPATIBLE_ERPS = ['Tango', 'Bejerman', 'SAP', 'Softland', 'Colppy', 'Odoo'];

/** Prueba visual: por dónde entran los comprobantes y con qué sistemas convive. */
export const IntegrationsStrip: React.FC = () => (
  <div className="integrations reveal">
    <p className="integrations__label">Canales de entrada</p>
    <ul className="integrations__list" aria-label="Canales de entrada">
      {CHANNELS.map(({ icon: Icon, label }) => (
        <li key={label} className="chip">
          <Icon size={15} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>

    <p className="integrations__label">Convive con tu ERP</p>
    <ul className="integrations__list" aria-label="Sistemas de gestión compatibles">
      {COMPATIBLE_ERPS.map((name) => (
        <li key={name} className="erp-name">
          {name}
        </li>
      ))}
      <li className="erp-name">y tu sistema propio</li>
    </ul>
  </div>
);
