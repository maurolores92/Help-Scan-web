import { FormEvent, useEffect, useState } from 'react';
import {
  ContactProduct,
  DEFAULT_CONTACT_PRODUCT,
  asksForHealthInsurers,
  asksForManagementSystem,
  findContactProduct,
  readContactProductFromUrl,
} from '../config/contactProducts';
import { MANAGEMENT_SYSTEM_OPTIONS } from '../constants/managementSystems';
import { sendDemoRequestTo } from '../services/demoRequestApi';
import { ContactFormErrors, ContactFormValues, DemoRequestPayload } from '../types';

const EMPTY_VALUES: ContactFormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  managementSystem: MANAGEMENT_SYSTEM_OPTIONS[0].value,
  healthInsurers: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateContactForm = (values: ContactFormValues): ContactFormErrors => {
  const errors: ContactFormErrors = {};
  if (!values.fullName.trim()) errors.fullName = 'Ingresá tu nombre y apellido.';
  if (!values.companyName.trim()) errors.companyName = 'Ingresá la empresa o institución.';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Ingresá un correo electrónico válido.';
  return errors;
};

/** Arma el cuerpo de /demo-requests según el producto elegido. */
export const buildDemoRequestPayload = (product: ContactProduct, values: ContactFormValues): DemoRequestPayload => {
  const insurersLine = asksForHealthInsurers(product) && values.healthInsurers.trim()
    ? `Obras sociales / prepagas: ${values.healthInsurers.trim()}`
    : '';
  const message = [insurersLine, values.message.trim()].filter(Boolean).join('\n\n');

  return {
    fullName: values.fullName.trim(),
    companyName: values.companyName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim() || undefined,
    managementSystem: asksForManagementSystem(product) ? values.managementSystem : undefined,
    selectedDemo: findContactProduct(product).leadLabel,
    message: message || undefined,
    source: 'contact_section',
  };
};

/** Estado, validación y envío del formulario único de contacto. */
export const useContactForm = () => {
  const [product, setProduct] = useState<ContactProduct>(DEFAULT_CONTACT_PRODUCT);
  const [values, setValues] = useState<ContactFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setProduct(readContactProductFromUrl(window.location.search));
  }, []);

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await sendDemoRequestTo(findContactProduct(product).apiUrls, buildDemoRequestPayload(product, values));
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No se pudo enviar tu consulta.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const reset = () => {
    setValues(EMPTY_VALUES);
    setIsSubmitted(false);
  };

  return { product, setProduct, values, errors, submitError, isSubmitting, isSubmitted, updateField, submit, reset };
};
