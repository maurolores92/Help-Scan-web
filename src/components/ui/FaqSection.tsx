import React from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FaqEntry } from '../../types';
import { SectionHeading } from './SectionHeading';

interface FaqSectionProps {
  items: ReadonlyArray<FaqEntry>;
  variant?: 'primary' | 'health';
}

/** Preguntas frecuentes con <details> nativo (accesible y legible para buscadores). */
export const FaqSection: React.FC<FaqSectionProps> = ({ items, variant = 'primary' }) => (
  <section className="section" aria-labelledby="faq-title">
    <div className="container">
      <SectionHeading
        titleId="faq-title"
        badgeVariant={variant}
        badge={
          <>
            <HelpCircle size={14} aria-hidden="true" />
            <span>Preguntas frecuentes</span>
          </>
        }
        title="Lo que suelen preguntarnos"
      />
      <div className="faq-list">
        {items.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>
              {item.question}
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
