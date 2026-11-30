import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MediaFrame, ResponsiveImage } from './MediaFrame';
import { IntegrationsStrip } from './IntegrationsStrip';

interface HeroProps {
  onRequestDemo: () => void;
}

const HERO_IMAGE: ResponsiveImage = {
  basePath: '/images/optimized/hero-banner',
  widths: [640, 1024],
  width: 1024,
  height: 1024,
  alt: 'HelpScan recibe comprobantes desde el ScanJet de HP, WhatsApp, correo electrónico, Telegram y API hacia un tablero ordenado.',
  sizes: '(max-width: 960px) 100vw, 560px',
};

const ASSURANCES = [
  'Sin cambiar tu sistema actual',
  'Equipos HP + respaldo HelpCopies SRL',
  'Demo en vivo con tus comprobantes',
];

export const Hero: React.FC<HeroProps> = ({ onRequestDemo }) => (
  <section id="inicio" className="hero" tabIndex={-1} aria-labelledby="hero-title">
    <div className="container">
      <div className="hero__grid">
        <div className="hero-enter">
          <p className="eyebrow">HelpCopies SRL · Control sin carga manual</p>
          <h1 id="hero-title" className="hero__title">
            Tu administración al día sin <span className="text-gradient">cargar comprobantes a mano</span>
          </h1>
          <p className="hero__lead">
            Recibí facturas, remitos y recibos por <strong>correo</strong>, <strong>WhatsApp</strong>,{' '}
            <strong>Telegram</strong>, <strong>ScanJet de HP</strong> o <strong>API</strong>. HelpScan ordena, valida y
            deja cada dato listo para buscar o pasar a tu sistema, sin descargar ni tipear.
          </p>

          <div className="hero__actions">
            <button type="button" onClick={onRequestDemo} className="btn btn--primary btn--lg">
              <span>Solicitar demostración</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <a href="#demos" className="btn btn--secondary btn--lg">
              Ver demos
            </a>
          </div>

          <ul className="hero__assurances plain-list">
            {ASSURANCES.map((text) => (
              <li key={text}>
                <CheckCircle2 size={16} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-enter hero-enter--delayed">
          <MediaFrame image={HERO_IMAGE} className="hero__media" priority showScanBeam />
        </div>
      </div>

      <IntegrationsStrip />
    </div>
  </section>
);
