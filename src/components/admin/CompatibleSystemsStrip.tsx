import React from 'react';
import { COMPATIBLE_SYSTEMS } from '../../content/adminContent';

/** Sistemas de gestión con los que convive HelpScan Admin. */
export const CompatibleSystemsStrip: React.FC = () => (
  <section className="section--surface erp-strip" aria-labelledby="erp-title">
    <div className="container">
      <h2 id="erp-title" className="erp-strip__label">
        Funciona junto al sistema que ya usás
      </h2>
      <ul className="erp-strip__list">
        {COMPATIBLE_SYSTEMS.map((system) => (
          <li key={system}>{system}</li>
        ))}
      </ul>
    </div>
  </section>
);
