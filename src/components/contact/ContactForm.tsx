import React from 'react';
import { AlertCircle, Send } from 'lucide-react';
import { asksForHealthInsurers, asksForManagementSystem, findContactProduct } from '../../config/contactProducts';
import { MANAGEMENT_SYSTEM_OPTIONS } from '../../constants/managementSystems';
import { useContactForm } from '../../hooks/useContactForm';
import { ContactSuccess } from './ContactSuccess';
import { FormField } from './FormField';
import { ProductSelector } from './ProductSelector';

/** Formulario único del sitio: la consulta llega al backend del producto elegido. */
export const ContactForm: React.FC = () => {
  const { product, setProduct, values, errors, submitError, isSubmitting, isSubmitted, updateField, submit, reset } = useContactForm();
  const productLabel = findContactProduct(product).leadLabel;

  if (isSubmitted) {
    return (
      <div className="light-card contact-form">
        <ContactSuccess email={values.email} productLabel={productLabel} onReset={reset} />
      </div>
    );
  }

  return (
    <form className="light-card contact-form" onSubmit={submit} noValidate aria-label="Formulario de consulta">
      <ProductSelector value={product} onChange={setProduct} />

      {submitError && (
        <div className="form-alert contact-form__full" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          {submitError}
        </div>
      )}

      <FormField id="contact-name" label="Nombre y apellido *" error={errors.fullName}>
        {(describedBy) => (
          <input id="contact-name" className="form-field__control" autoComplete="name" value={values.fullName}
            aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy}
            onChange={(e) => updateField('fullName', e.target.value)} />
        )}
      </FormField>

      <FormField id="contact-company" label="Empresa / institución *" error={errors.companyName}>
        {(describedBy) => (
          <input id="contact-company" className="form-field__control" autoComplete="organization" value={values.companyName}
            aria-invalid={Boolean(errors.companyName)} aria-describedby={describedBy}
            onChange={(e) => updateField('companyName', e.target.value)} />
        )}
      </FormField>

      <FormField id="contact-email" label="Email *" error={errors.email}>
        {(describedBy) => (
          <input id="contact-email" type="email" className="form-field__control" autoComplete="email" value={values.email}
            aria-invalid={Boolean(errors.email)} aria-describedby={describedBy}
            onChange={(e) => updateField('email', e.target.value)} />
        )}
      </FormField>

      <FormField id="contact-phone" label="Teléfono / WhatsApp">
        {() => (
          <input id="contact-phone" type="tel" className="form-field__control" autoComplete="tel" value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)} />
        )}
      </FormField>

      {asksForManagementSystem(product) && (
        <FormField id="contact-erp" label="Sistema de gestión que usan" className="contact-form__full form-field--reveal">
          {() => (
            <select id="contact-erp" className="form-field__control" value={values.managementSystem}
              onChange={(e) => updateField('managementSystem', e.target.value)}>
              {MANAGEMENT_SYSTEM_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          )}
        </FormField>
      )}

      {asksForHealthInsurers(product) && (
        <FormField id="contact-insurers" label="Obras sociales o prepagas con las que trabajan" className="contact-form__full form-field--reveal">
          {() => (
            <input id="contact-insurers" className="form-field__control" placeholder="Ej: las 3 o 4 principales" value={values.healthInsurers}
              onChange={(e) => updateField('healthInsurers', e.target.value)} />
          )}
        </FormField>
      )}

      <FormField id="contact-message" label="Contanos qué documentos querés ordenar" className="contact-form__full">
        {() => (
          <textarea id="contact-message" className="form-field__control" rows={4} value={values.message}
            placeholder="Qué reciben, por qué canal y cuántos por mes, aproximadamente"
            onChange={(e) => updateField('message', e.target.value)} />
        )}
      </FormField>

      <button type="submit" className="btn-primary contact-form__full" disabled={isSubmitting}>
        <Send size={17} aria-hidden="true" />
        {isSubmitting ? 'Enviando...' : 'Enviar consulta'}
      </button>
      <p className="contact-form__full" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
        Tu consulta llega al equipo de <strong>{productLabel}</strong>. Sin costo ni compromiso.
      </p>
    </form>
  );
};
