import React from 'react';
import type { LucideIcon } from 'lucide-react';

export type IconTone = 'primary' | 'health' | 'cyan';

interface IconCardProps {
  icon: LucideIcon;
  title: string;
  text: string;
  tone?: IconTone;
  /** Etiqueta chica arriba a la derecha (ej: "01" en los pasos). */
  eyebrow?: string;
  className?: string;
  /** Sin borde ni sombra (para bloques sobre fondo blanco). */
  plain?: boolean;
}

const TONE_CLASS: Record<IconTone, string> = {
  primary: '',
  health: 'icon-tile--health',
  cyan: 'icon-tile--cyan',
};

/** Tarjeta con ícono, título y texto. Base de problemas, pasos, beneficios y respaldo. */
export const IconCard: React.FC<IconCardProps> = ({ icon: Icon, title, text, tone = 'primary', eyebrow, className = '', plain = false }) => (
  <article className={`${plain ? '' : 'tech-card'} ${className}`}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span className={`icon-tile ${TONE_CLASS[tone]}`} aria-hidden="true">
        <Icon size={20} />
      </span>
      {eyebrow && <span className="mono step-card__number">{eyebrow}</span>}
    </div>
    <h3>{title}</h3>
    <p>{text}</p>
  </article>
);
