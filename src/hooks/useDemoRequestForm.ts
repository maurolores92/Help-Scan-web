import { FormEvent, useCallback, useState } from 'react';
import { ContactFormData, DemoRequestPayload } from '../types';
import { sendDemoRequest } from '../services/api';
import { MANAGEMENT_SYSTEM_OPTIONS } from '../constants/managementSystems';

type DemoRequestSource = NonNullable<DemoRequestPayload['source']>;

const createEmptyForm = (): ContactFormData => ({
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  managementSystem: MANAGEMENT_SYSTEM_OPTIONS[0].value,
  message: '',
});

const DEFAULT_ERROR = 'No se pudo enviar tu solicitud. Intentá nuevamente.';

/** Estado y envío del formulario de solicitud de demo (compartido por Contacto y el diálogo). */
export const useDemoRequestForm = (source: DemoRequestSource, selectedDemo?: string | null) => {
  const [values, setValues] = useState<ContactFormData>(createEmptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentEmail, setSentEmail] = useState<string | null>(null);

  const setField = useCallback(<K extends keyof ContactFormData>(field: K, value: ContactFormData[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await sendDemoRequest({ ...values, selectedDemo: selectedDemo || undefined, source });
      setSentEmail(values.email);
    } catch (err: unknown) {
      setError(err instanceof Error && err.message ? err.message : DEFAULT_ERROR);
    } finally {
      setLoading(false);
    }
  };

  const reset = useCallback(() => {
    setValues(createEmptyForm());
    setError(null);
    setSentEmail(null);
  }, []);

  return { values, setField, submit, reset, loading, error, sentEmail };
};
