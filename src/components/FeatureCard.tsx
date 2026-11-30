import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EXTRACTED_SAMPLE, Feature } from '../content/featuresContent';

/** Muestra ilustrativa de datos extraídos de un comprobante, en tipografía mono. */
const ExtractedDataSample: React.FC = () => (
  <dl className="data-sample data-mono" aria-label="Ejemplo de datos extraídos de una factura">
    {EXTRACTED_SAMPLE.map((field) => (
      <div key={field.label} className="data-sample__row">
        <dt>{field.label}</dt>
        <dd>
          {field.value}
          <CheckCircle2 size={13} aria-label="validado" role="img" />
        </dd>
      </div>
    ))}
  </dl>
);

export const FeatureCard: React.FC<{ feature: Feature }> = ({ feature }) => {
  const { icon: Icon, tag, title, desc, featured } = feature;

  return (
    <li className={`card feature-card reveal${featured ? ' feature-card--featured' : ''}`}>
      <span className="icon-tile">
        <Icon size={20} aria-hidden="true" />
      </span>
      <p className="feature-card__tag">{tag}</p>
      <h3>{title}</h3>
      <p>{desc}</p>
      {featured && <ExtractedDataSample />}
    </li>
  );
};
