import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  titleId?: string;
  align?: 'center' | 'start';
  children?: React.ReactNode;
}

/** Encabezado estándar de sección: eyebrow + H2 + bajada. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  lead,
  titleId,
  align = 'center',
  children,
}) => (
  <header className={`section-header reveal${align === 'start' ? ' section-header--start' : ''}`}>
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={titleId} className="section-title">
      {title}
    </h2>
    {lead && <p className="section-lead">{lead}</p>}
    {children}
  </header>
);
