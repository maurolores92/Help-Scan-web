import React, { useId, useState } from 'react';
import { AlertCircle } from 'lucide-react';

type ControlElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

interface FormFieldProps {
  label: string;
  /** Mensaje mostrado cuando el campo queda inválido tras interactuar. */
  errorMessage?: string;
  required?: boolean;
  children: (controlProps: {
    id: string;
    required?: boolean;
    'aria-invalid'?: boolean;
    'aria-describedby'?: string;
    className: string;
    onBlur: (event: React.FocusEvent<ControlElement>) => void;
    onInvalid: () => void;
    onInput: (event: React.FormEvent<ControlElement>) => void;
  }) => React.ReactNode;
}

/**
 * Campo con label asociado y validación nativa "después de interactuar":
 * CSS muestra el error con :user-invalid y el hook enlaza el mensaje vía
 * aria-describedby solo mientras el campo es inválido.
 */
export const FormField: React.FC<FormFieldProps> = ({ label, errorMessage, required, children }) => {
  const id = useId();
  const errorId = `${id}-error`;
  const [invalid, setInvalid] = useState(false);

  const controlProps = {
    id,
    required,
    className: 'field__control',
    'aria-invalid': invalid || undefined,
    'aria-describedby': invalid && errorMessage ? errorId : undefined,
    onBlur: (event: React.FocusEvent<ControlElement>) => setInvalid(!event.currentTarget.validity.valid),
    onInvalid: () => setInvalid(true),
    onInput: (event: React.FormEvent<ControlElement>) => {
      if (invalid) setInvalid(!event.currentTarget.validity.valid);
    },
  };

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
        {required && (
          <span className="field__required" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children(controlProps)}
      {errorMessage && (
        <p id={errorId} className="field__error">
          <AlertCircle size={14} aria-label="Error" role="img" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  );
};
