import React from 'react';

interface SectionHeadingProps {
  badge?: React.ReactNode;
  badgeVariant?: 'primary' | 'health';
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** id para asociar la sección con su título (aria-labelledby). */
  titleId?: string;
}

/** Encabezado centrado de sección: badge, título y bajada. */
export const SectionHeading: React.FC<SectionHeadingProps> = ({ badge, badgeVariant = 'primary', title, lead, titleId }) => (
  <div className="section-heading">
    {badge && <div className={`badge-pill ${badgeVariant === 'health' ? 'badge-pill--health' : ''}`}>{badge}</div>}
    <h2 id={titleId} className="section-heading__title">
      {title}
    </h2>
    {lead && <p className="section-heading__lead">{lead}</p>}
  </div>
);
