import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SECTION_IDS } from '../../config/siteConfig';
import { ProductPickCards } from './ProductPickCards';
import { ScanPreviewCard } from './ScanPreviewCard';

/** Hero de la Home: escaneo inteligente como propuesta central y acceso a las dos soluciones. */
export const HomeHero: React.FC = () => (
  <section id={SECTION_IDS.hero} className="hero">
    <div className="hero__halo hero__halo--start" aria-hidden="true" />
    <div className="hero__halo hero__halo--end" aria-hidden="true" />

    <div className="container hero-split-grid animate-fade-up">
      <div>
        <span className="badge-pill">
          <Sparkles size={14} aria-hidden="true" />
          Escaneo inteligente con IA · Equipos HP
        </span>
        <h1 className="hero__title">
          Del papel a la información ordenada, <span className="gradient-text-tech">sin cargar nada a mano</span>
        </h1>
        <p className="hero__lead">
          Escaneás con un toque o lo recibís por <strong>email</strong>, <strong>WhatsApp</strong> o <strong>Telegram</strong>.{' '}
          <strong>HelpScan</strong> lee cada hoja con IA, la ordena y la deja lista para usar: en tu administración o en los
          expedientes de tus pacientes.
        </p>

        <ProductPickCards />

        <div className="hero__actions">
          <a href={`#${SECTION_IDS.contact}`} className="btn-primary" style={{ fontSize: '1.02rem', padding: '0.95rem 2rem' }}>
            Quiero una demostración
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href={`#${SECTION_IDS.howItWorks}`} className="btn-secondary" style={{ fontSize: '1.02rem', padding: '0.95rem 1.7rem' }}>
            Ver cómo funciona
          </a>
        </div>

        <ul className="check-list">
          <li><CheckCircle2 size={16} color="var(--color-primary)" aria-hidden="true" /> Sin cambiar tu sistema actual</li>
          <li><CheckCircle2 size={16} color="var(--color-primary)" aria-hidden="true" /> Equipos HP en comodato</li>
          <li><CheckCircle2 size={16} color="var(--color-secondary)" aria-hidden="true" /> +30 años de HelpCopies SRL</li>
        </ul>
      </div>

      <ScanPreviewCard />
    </div>
  </section>
);
