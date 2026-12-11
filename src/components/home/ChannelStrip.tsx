import React from 'react';
import { INTAKE_CHANNELS } from '../../content/homeContent';

/** Franja oscura con los canales por los que entran los documentos. */
export const ChannelStrip: React.FC = () => (
  <section className="channel-strip" aria-label="Canales de recepción de documentos">
    <div className="container">
      <ul className="channel-strip__list">
        <li className="channel-strip__label">Recibí documentos desde</li>
        {INTAKE_CHANNELS.map(({ icon: Icon, label }) => (
          <li key={label}>
            <Icon size={17} color="#4ade80" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  </section>
);
