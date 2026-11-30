import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { DEMOS, DemoItem } from '../content/demosContent';

interface DemosSectionProps {
  onRequestDemo: (selectedDemo?: string) => void;
}

/** Portada de video provisoria: interfaz esquemática + play, con "Próximamente" discreto. */
const DemoPoster: React.FC<{ step: string }> = ({ step }) => (
  <div className="demo-poster" aria-hidden="true">
    <div className="demo-poster__rows">
      <span className="demo-poster__row" />
      <span className="demo-poster__row" />
      <span className="demo-poster__row" />
    </div>
    <span className="demo-poster__play">
      <Play size={22} fill="currentColor" />
    </span>
    <span className="demo-poster__step data-mono">{step}</span>
    <span className="demo-poster__soon">Video próximamente</span>
  </div>
);

const DemoCard: React.FC<{ demo: DemoItem; onSelect: (title: string) => void }> = ({ demo, onSelect }) => (
  <li>
    <button type="button" className="card card--interactive demo-card" onClick={() => onSelect(demo.title)}>
      <DemoPoster step={demo.step} />
      <div className="demo-card__body">
        <h3>{demo.title}</h3>
        <p>{demo.desc}</p>
        <span className="demo-card__cta">
          Ver esta demo en vivo
          <ArrowRight size={15} aria-hidden="true" />
        </span>
      </div>
    </button>
  </li>
);

export const DemosSection: React.FC<DemosSectionProps> = ({ onRequestDemo }) => (
  <section id="demos" className="section section--band" tabIndex={-1} aria-labelledby="demos-title">
    <div className="container">
      <SectionHeader
        eyebrow="Demos del circuito"
        titleId="demos-title"
        title="Mirá cómo funciona en el día a día"
        lead="Estamos preparando recorridos breves de cada etapa. Si querés verlo hoy con comprobantes reales de tu empresa, coordinamos una demostración en vivo."
      />

      <ul className="demos-grid plain-list reveal">
        {DEMOS.map((demo) => (
          <DemoCard key={demo.title} demo={demo} onSelect={onRequestDemo} />
        ))}
      </ul>

      <div className="section-footer-cta">
        <button type="button" onClick={() => onRequestDemo()} className="btn btn--primary btn--lg">
          <span>Solicitar demostración en vivo</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>
);
