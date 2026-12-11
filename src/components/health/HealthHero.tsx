import React from 'react';
import { ArrowRight, CheckCircle2, HeartPulse, MessageCircle } from 'lucide-react';
import { contactHrefFor } from '../../config/contactProducts';
import { buildWhatsAppUrl } from '../../config/siteConfig';
import { ImageSlot } from '../ui/ImageSlot';
import { CaseFileChecklistPreview } from './CaseFileChecklistPreview';

/** Hero de HelpScan Salud: expedientes completos para presentar al financiador. */
export const HealthHero: React.FC = () => (
  <section className="hero">
    <div className="hero__halo hero__halo--start hero__halo--health" aria-hidden="true" />
    <div className="hero__halo hero__halo--end" aria-hidden="true" />

    <div className="container hero-split-grid animate-fade-up">
      <div>
        <span className="badge-pill badge-pill--health">
          <HeartPulse size={14} aria-hidden="true" />
          HelpScan Salud · Para clínicas, sanatorios y prestadores
        </span>
        <h1 className="hero__title">
          Expedientes completos, <span className="gradient-text-health">listos para presentar</span> a la obra social
        </h1>
        <p className="hero__lead">
          Escaneá la documentación de tus pacientes en lote. <strong>HelpScan Salud</strong> la separa por paciente, la ordena
          según cada prestación, te avisa qué falta y genera la entrega con <strong>firma digital</strong>.
        </p>

        <div className="hero__actions">
          <a href={contactHrefFor('health')} className="btn-health" style={{ fontSize: '1.02rem', padding: '0.95rem 2rem' }}>
            Solicitar demostración
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a
            href={buildWhatsAppUrl('Hola, quiero consultar por HelpScan Salud.')}
            className="btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: '1.02rem', padding: '0.95rem 1.7rem' }}
          >
            <MessageCircle size={18} aria-hidden="true" />
            Consultar por WhatsApp
          </a>
        </div>

        <ul className="check-list">
          <li><CheckCircle2 size={16} color="var(--color-health)" aria-hidden="true" /> Menos débitos por papeles faltantes</li>
          <li><CheckCircle2 size={16} color="var(--color-health)" aria-hidden="true" /> Firma digital por hoja</li>
          <li><CheckCircle2 size={16} color="var(--color-secondary)" aria-hidden="true" /> Equipos HP incluidos</li>
        </ul>
      </div>

      <ImageSlot label="Expediente de un paciente con su checklist de documentos" minHeight="auto">
        <div style={{ position: 'relative', zIndex: 3, padding: '2rem' }}>
          <CaseFileChecklistPreview className="animate-float-slow" />
        </div>
      </ImageSlot>
    </div>
  </section>
);
