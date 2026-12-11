import React from 'react';
import { AlertTriangle } from 'lucide-react';
import type { IconTextItem } from '../../content/homeContent';
import { IconCard } from '../ui/IconCard';
import { SectionHeading } from '../ui/SectionHeading';

interface PainPointsSectionProps {
  title: string;
  lead?: string;
  items: ReadonlyArray<IconTextItem>;
  variant?: 'primary' | 'health';
}

/** Problemas que resuelve la solución, en cuatro tarjetas. */
export const PainPointsSection: React.FC<PainPointsSectionProps> = ({ title, lead, items, variant = 'primary' }) => (
  <section className="section section--surface" aria-labelledby="pain-title">
    <div className="container">
      <SectionHeading
        titleId="pain-title"
        badgeVariant={variant}
        badge={
          <>
            <AlertTriangle size={14} aria-hidden="true" />
            ¿Te pasa esto?
          </>
        }
        title={title}
        lead={lead}
      />
      <div className="pain-grid">
        {items.map((item) => (
          <IconCard key={item.title} className="pain-card" tone={variant} icon={item.icon} title={item.title} text={item.text} />
        ))}
      </div>
    </div>
  </section>
);
