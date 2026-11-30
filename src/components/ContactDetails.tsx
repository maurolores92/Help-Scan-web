import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../constants/contactInfo';

/** Columna informativa de Contacto: menos peso visual que el formulario. */
export const ContactDetails: React.FC = () => (
  <div className="contact-details reveal">
    <h3>Información comercial y soporte</h3>
    <p>
      <strong>HelpCopies SRL</strong> te da cobertura integral en instalación, mantenimiento y reemplazo de escáneres en
      24 horas.
    </p>

    <ul className="contact-list">
      <li className="contact-item">
        <span className="icon-tile">
          <Mail size={20} aria-hidden="true" />
        </span>
        <div>
          <span className="contact-item__label">Correo comercial</span>
          <a className="contact-item__value" href={`mailto:${CONTACT_INFO.email}`}>
            {CONTACT_INFO.email}
          </a>
        </div>
      </li>
      <li className="contact-item">
        <span className="icon-tile">
          <Phone size={20} aria-hidden="true" />
        </span>
        <div>
          <span className="contact-item__label">Teléfono / WhatsApp</span>
          <a className="contact-item__value" href={CONTACT_INFO.phoneHref}>
            {CONTACT_INFO.phoneDisplay}
          </a>
        </div>
      </li>
      <li className="contact-item">
        <span className="icon-tile icon-tile--neutral">
          <MapPin size={20} aria-hidden="true" />
        </span>
        <div>
          <span className="contact-item__label">Cobertura</span>
          <span className="contact-item__value">Instalación y entrega de equipos en todo el país</span>
        </div>
      </li>
    </ul>

    <div className="contact-callout">
      <strong>¿Preferís que te llamemos?</strong>
      <p>Completá el formulario y un especialista te contacta en menos de 2 horas hábiles.</p>
    </div>
  </div>
);
