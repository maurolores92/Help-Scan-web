import React from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants/contactInfo';

interface CtaBannerProps {
  onRequestDemo: () => void;
}

const ASSURANCES = ['Demo guiada en vivo', 'No cambiás tu ERP', 'Puesta en marcha asistida'];

export const CtaBanner: React.FC<CtaBannerProps> = ({ onRequestDemo }) => (
  <section className="section" aria-labelledby="cta-title">
    <div className="container">
      <div className="cta-panel reveal">
        <p className="eyebrow">Demostración personalizada</p>
        <h2 id="cta-title" className="cta-panel__title">
          Probalo con tus propios comprobantes y <em>mirá cuánto tiempo ahorrás</em>
        </h2>
        <p className="cta-panel__lead">
          Te mostramos en vivo cómo tus facturas, remitos y recibos que entran por correo, WhatsApp, Telegram o ScanJet de
          HP quedan validados, ordenados y listos para tu gestión.
        </p>

        <div className="cta-panel__actions">
          <button type="button" onClick={onRequestDemo} className="btn btn--primary btn--lg">
            <span>Solicitar demostración</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <a href={CONTACT_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light btn--lg">
            <MessageCircle size={18} aria-hidden="true" />
            <span>Consultar por WhatsApp</span>
          </a>
        </div>

        <ul className="cta-panel__assurances">
          {ASSURANCES.map((text) => (
            <li key={text}>
              <Check size={14} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
