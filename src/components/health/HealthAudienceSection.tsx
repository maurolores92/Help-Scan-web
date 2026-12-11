import React from 'react';
import { HEALTH_AUDIENCE } from '../../content/healthContent';
import { SectionHeading } from '../ui/SectionHeading';

/** Para quién es HelpScan Salud. */
export const HealthAudienceSection: React.FC = () => (
  <section className="section" aria-labelledby="audience-title" style={{ paddingBottom: 0 }}>
    <div className="container">
      <SectionHeading titleId="audience-title" title="Pensado para instituciones de salud" />
      <ul className="audience-list">
        {HEALTH_AUDIENCE.map(({ icon: Icon, label }) => (
          <li key={label} className="light-card">
            <Icon size={18} color="var(--color-health)" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  </section>
);
