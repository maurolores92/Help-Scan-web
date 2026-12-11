import React from 'react';
import { SUPPORT_HIGHLIGHTS } from '../../content/homeContent';
import { IconCard } from '../ui/IconCard';
import { SectionHeading } from '../ui/SectionHeading';

/** Lo que HelpCopies suma además del software: equipos, instalación, integración y seguridad. */
export const SupportSection: React.FC = () => (
  <section className="section section--surface" aria-labelledby="support-title">
    <div className="container">
      <SectionHeading
        titleId="support-title"
        title="No es solo un software: te lo dejamos funcionando"
        lead="HelpCopies SRL instala los equipos, configura los canales y acompaña a tu equipo desde el primer día."
      />
      <div className="support-grid">
        {SUPPORT_HIGHLIGHTS.map((item) => (
          <IconCard key={item.title} plain className="support-item" icon={item.icon} title={item.title} text={item.text} />
        ))}
      </div>
    </div>
  </section>
);
