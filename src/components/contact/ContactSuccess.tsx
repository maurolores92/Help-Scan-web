import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ContactSuccessProps {
  email: string;
  productLabel: string;
  onReset: () => void;
}

/** Mensaje de confirmación después de enviar la consulta. */
export const ContactSuccess: React.FC<ContactSuccessProps> = ({ email, productLabel, onReset }) => (
  <div className="contact-success" role="status">
    <CheckCircle2 size={52} color="var(--color-accent)" aria-hidden="true" />
    <h3>¡Recibimos tu consulta!</h3>
    <p>
      Gracias por tu interés en <strong>{productLabel}</strong>. Te vamos a escribir a <em>{email}</em> para coordinar una
      demostración con tus propios documentos.
    </p>
    <button type="button" className="btn-secondary" onClick={onReset}>
      Enviar otra consulta
    </button>
  </div>
);
