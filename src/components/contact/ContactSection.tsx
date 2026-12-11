import React from 'react';
import { Headphones, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, SECTION_IDS, buildWhatsAppUrl } from '../../config/siteConfig';
import { ContactForm } from './ContactForm';

const CONTACT_ITEMS = [
  { icon: Mail, label: 'Correo comercial', value: CONTACT_INFO.email, color: '#4ade80' },
  { icon: Phone, label: 'Teléfono / WhatsApp', value: CONTACT_INFO.phoneLabel, color: '#5eead4' },
  { icon: MapPin, label: 'Cobertura', value: 'Instalación y entrega en todo el país', color: '#38bdf8' },
];

/** Sección de contacto de la Home: datos comerciales, WhatsApp y el formulario único. */
export const ContactSection: React.FC = () => (
  <section id={SECTION_IDS.contact} className="section contact-section tech-grid-dark" aria-labelledby="contact-title">
    <div className="container contact-grid">
      <div>
        <span className="badge-pill badge-pill--dark">
          <Headphones size={14} aria-hidden="true" />
          Consultas y demostraciones
        </span>
        <h2 id="contact-title" className="contact-info__title">
          Contanos qué papeles <span className="gradient-text-tech">querés ordenar</span>
        </h2>
        <p className="contact-info__lead">
          Te armamos una demostración en vivo con tus propios documentos y te pasamos una propuesta a medida, sin compromiso.
        </p>
        <a href={buildWhatsAppUrl('Hola, quiero consultar por HelpScan.')} className="btn-whatsapp" target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} aria-hidden="true" />
          Consultar por WhatsApp
        </a>

        <ul className="contact-info__list">
          {CONTACT_ITEMS.map(({ icon: Icon, label, value, color }) => (
            <li key={label}>
              <Icon size={20} color={color} aria-hidden="true" />
              <div>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <ContactForm />
    </div>
  </section>
);
