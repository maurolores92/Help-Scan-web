import React from 'react';
import { CONTACT_PRODUCT_OPTIONS, ContactProduct } from '../../config/contactProducts';

interface ProductSelectorProps {
  value: ContactProduct;
  onChange: (product: ContactProduct) => void;
}

/** Botones para elegir por qué solución consulta el visitante. */
export const ProductSelector: React.FC<ProductSelectorProps> = ({ value, onChange }) => (
  <fieldset className="contact-form__full" style={{ border: 0 }}>
    <legend className="form-field__label">¿Qué te interesa?</legend>
    <div className="product-selector">
      {CONTACT_PRODUCT_OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          className="product-selector__option"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  </fieldset>
);
