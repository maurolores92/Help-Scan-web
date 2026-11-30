import React from 'react';
import { AlertCircle, Loader2, Send } from 'lucide-react';
import { FormField } from './FormField';
import { MANAGEMENT_SYSTEM_OPTIONS } from '../constants/managementSystems';
import { useDemoRequestForm } from '../hooks/useDemoRequestForm';

type DemoRequestFormState = ReturnType<typeof useDemoRequestForm>;

interface DemoRequestFormProps {
  form: DemoRequestFormState;
  submitLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  /** Pone el foco inicial en el primer campo (usado dentro del diálogo). */
  autoFocusFirstField?: boolean;
}

/** Campos y envío de la solicitud de demo; el estado vive en useDemoRequestForm. */
export const DemoRequestForm: React.FC<DemoRequestFormProps> = ({
  form,
  submitLabel,
  messageLabel,
  messagePlaceholder,
  autoFocusFirstField = false,
}) => {
  const { values, setField, submit, loading, error } = form;

  return (
    <form className="form" onSubmit={submit}>
      {error && (
        <div className="form-alert" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="form-row">
        <FormField label="Nombre y apellido" required errorMessage="Ingresá tu nombre y apellido.">
          {(props) => (
            <input
              {...props}
              type="text"
              name="name"
              autoComplete="name"
              data-autofocus={autoFocusFirstField || undefined}
              value={values.fullName}
              onChange={(e) => setField('fullName', e.target.value)}
              placeholder="Ej: Juan Pérez"
            />
          )}
        </FormField>
        <FormField label="Empresa / razón social" required errorMessage="Ingresá el nombre de tu empresa.">
          {(props) => (
            <input
              {...props}
              type="text"
              name="organization"
              autoComplete="organization"
              value={values.companyName}
              onChange={(e) => setField('companyName', e.target.value)}
              placeholder="Ej: Logística Austral S.A."
            />
          )}
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="Correo electrónico" required errorMessage="Ingresá un correo con el formato nombre@empresa.com.">
          {(props) => (
            <input
              {...props}
              type="email"
              name="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => setField('email', e.target.value)}
              placeholder="juan@tuempresa.com"
            />
          )}
        </FormField>
        <FormField label="Teléfono / WhatsApp">
          {(props) => (
            <input
              {...props}
              type="tel"
              name="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => setField('phone', e.target.value)}
              placeholder="+54 9 11 1234-5678"
            />
          )}
        </FormField>
      </div>

      <FormField label="Sistema de gestión">
        {(props) => (
          <select
            {...props}
            name="managementSystem"
            value={values.managementSystem}
            onChange={(e) => setField('managementSystem', e.target.value)}
          >
            {MANAGEMENT_SYSTEM_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField label={messageLabel}>
        {(props) => (
          <textarea
            {...props}
            name="message"
            rows={3}
            value={values.message}
            onChange={(e) => setField('message', e.target.value)}
            placeholder={messagePlaceholder}
          />
        )}
      </FormField>

      <button type="submit" disabled={loading} className="btn btn--primary btn--lg btn--block">
        {loading ? <Loader2 size={18} className="spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
        <span>{loading ? 'Enviando…' : submitLabel}</span>
      </button>
      <p className="form-hint">Te respondemos en menos de 2 horas hábiles. Sin compromiso.</p>
    </form>
  );
};

interface DemoRequestSuccessProps {
  email: string;
  actionLabel: string;
  onAction: () => void;
}

export const DemoRequestSuccess: React.FC<DemoRequestSuccessProps> = ({ email, actionLabel, onAction }) => (
  <div className="form-success" role="status">
    <div className="form-success__icon">
      <Send size={28} aria-hidden="true" />
    </div>
    <h3>¡Solicitud enviada!</h3>
    <p>
      Gracias por tu interés en <strong>HelpScan</strong>. El equipo comercial de <strong>HelpCopies SRL</strong> te va a
      escribir a <strong>{email}</strong> para coordinar una demostración con tus comprobantes.
    </p>
    <button type="button" onClick={onAction} className="btn btn--secondary">
      {actionLabel}
    </button>
  </div>
);
