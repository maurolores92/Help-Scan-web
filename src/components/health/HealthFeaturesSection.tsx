import React from 'react';
import { HEALTH_FEATURES } from '../../content/healthContent';
import { IconCard } from '../ui/IconCard';
import { SectionHeading } from '../ui/SectionHeading';

/** Funciones de HelpScan Salud para facturación y archivo. */
export const HealthFeaturesSection: React.FC = () => (
  <section className="section section--surface" aria-labelledby="health-features-title">
    <div className="container">
      <SectionHeading
        titleId="health-features-title"
        title="Todo lo que necesita tu área de facturación y archivo"
        lead="Cada paciente, cada prestación y cada hoja en su lugar, con la trazabilidad que pide una auditoría."
      />
      <div className="features-grid-3">
        {HEALTH_FEATURES.map((feature) => (
          <IconCard key={feature.title} className="pain-card" tone="health" icon={feature.icon} title={feature.title} text={feature.text} />
        ))}
      </div>
    </div>
  </section>
);
