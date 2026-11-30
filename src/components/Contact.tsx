import React from 'react';
import { SectionHeader } from './SectionHeader';
import { ContactDetails } from './ContactDetails';
import { DemoRequestForm, DemoRequestSuccess } from './DemoRequestForm';
import { useDemoRequestForm } from '../hooks/useDemoRequestForm';

export const Contact: React.FC = () => {
  const form = useDemoRequestForm('contact_section');

  return (
    <section id="contacto" className="section" tabIndex={-1} aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader
          eyebrow="Demostración y asesoramiento"
          titleId="contact-title"
          title={
            <>
              Coordiná una demostración adaptada a <span className="text-accent">tu administración</span>
            </>
          }
          lead="Contanos cómo reciben y cargan hoy los comprobantes y coordinamos una demostración en vivo, sin cambiar tu sistema contable ni asumir compromisos."
        />

        <div className="contact-grid">
          <ContactDetails />

          <div className="card contact-form-card reveal">
            {form.sentEmail ? (
              <DemoRequestSuccess email={form.sentEmail} actionLabel="Enviar otra consulta" onAction={form.reset} />
            ) : (
              <DemoRequestForm
                form={form}
                submitLabel="Solicitar demostración"
                messageLabel="Mensaje o consulta"
                messagePlaceholder="Contanos qué comprobantes reciben (facturas, remitos, transferencias, tickets…) y qué sistema contable usan"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
