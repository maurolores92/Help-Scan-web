import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { MediaFrame, ResponsiveImage } from './MediaFrame';
import { FeatureCard } from './FeatureCard';
import { FEATURES } from '../content/featuresContent';

const FEATURES_BANNER: ResponsiveImage = {
  basePath: '/images/optimized/features-banner',
  widths: [960, 1600, 2400],
  width: 2400,
  height: 883,
  alt: 'Equipo ScanJet de HP configurado y operativo por HelpCopies SRL junto al portal HelpScan.',
  sizes: '(max-width: 1248px) 100vw, 1200px',
};

export const Features: React.FC = () => (
  <section id="por-que-elegirnos" className="section" tabIndex={-1} aria-labelledby="features-title">
    <div className="container">
      <SectionHeader
        eyebrow="Tiempo ganado para tu equipo"
        titleId="features-title"
        title={
          <>
            Menos carga repetitiva, <span className="text-accent">más control en cada cierre</span>
          </>
        }
        lead={
          <>
            Quien revisa o carga comprobantes necesita saber si el dato está bien, qué dice y dónde encontrarlo.{' '}
            <strong>HelpCopies SRL</strong> instala tus equipos HP y deja todo funcionando desde el primer día.
          </>
        }
      />

      <MediaFrame
        image={FEATURES_BANNER}
        className="features-banner reveal"
        badge={
          <>
            <span className="live-dot" aria-hidden="true" />
            ScanJet de HP · Email · WhatsApp · Telegram · ERP
          </>
        }
        overlay={
          <div className="floating-note">
            <CheckCircle2 size={20} aria-hidden="true" />
            <div>
              <strong>Cada comprobante validado y ubicable en segundos</strong>
              <span>Sin descargas, sin tipeo ni cambios de sistema</span>
            </div>
          </div>
        }
      />

      <ul className="bento plain-list">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </ul>
    </div>
  </section>
);
