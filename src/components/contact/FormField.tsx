import React from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  className?: string;
  /** El control (input, select o textarea) con id={id}. */
  children: (describedBy: string | undefined) => React.ReactNode;
}

/** Etiqueta + control + mensaje de error asociado por aria-describedby. */
export const FormField: React.FC<FormFieldProps> = ({ id, label, error, className = '', children }) => {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="form-field__label">
        {label}
      </label>
      {children(errorId)}
      {error && (
        <span id={errorId} className="form-field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
