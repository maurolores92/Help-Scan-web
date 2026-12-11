import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { CheckCircle2 } from 'lucide-react';

export interface FeatureItem {
  icon: LucideIcon;
  /** Color de acento de la tarjeta (borde, ícono y etiqueta). */
  accent: string;
  tag: string;
  title: string;
  text: string;
}

type AccentStyle = React.CSSProperties & { '--feature-accent': string; '--feature-soft': string };

/** Tarjeta de beneficio con etiqueta de color, igual a la de la web original de HelpScan. */
export const FeatureCard: React.FC<{ feature: FeatureItem }> = ({ feature }) => {
  const { icon: Icon, accent, tag, title, text } = feature;
  const style: AccentStyle = { '--feature-accent': accent, '--feature-soft': `${accent}1a` };

  return (
    <article className="tech-card feature-card" style={style}>
      <div className="feature-card__head">
        <span className="icon-tile" style={{ backgroundColor: `${accent}1a`, color: accent }} aria-hidden="true">
          <Icon size={20} />
        </span>
        <span className="feature-card__tag">{tag}</span>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <span
        style={{
          marginTop: 'auto',
          paddingTop: '0.7rem',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          color: accent,
          fontSize: '0.75rem',
          fontWeight: 600,
        }}
      >
        <CheckCircle2 size={14} aria-hidden="true" /> Listo para tu operatoria diaria
      </span>
    </article>
  );
};
