import React from 'react';
import { Cpu } from 'lucide-react';
import { SECTION_IDS } from '../../config/siteConfig';
import { HOW_IT_WORKS_STEPS } from '../../content/homeContent';
import { IconCard, IconTone } from '../ui/IconCard';
import { SectionHeading } from '../ui/SectionHeading';

const STEP_TONES: IconTone[] = ['primary', 'primary', 'cyan', 'cyan'];

/** Los cuatro pasos del escaneo inteligente, comunes a las dos soluciones. */
export const HowItWorksSection: React.FC = () => (
  <section id={SECTION_IDS.howItWorks} className="section" aria-labelledby="how-title">
    <div className="container">
      <SectionHeading
        titleId="how-title"
        badge={
          <>
            <Cpu size={14} aria-hidden="true" />
            El mismo motor para las dos soluciones
          </>
        }
        title={
          <>
            Cómo funciona el <span className="gradient-text-tech">escaneo inteligente</span>
          </>
        }
        lead="Cuatro pasos que reemplazan horas de descargar archivos, tipear datos y buscar papeles."
      />
      <div className="steps-grid">
        {HOW_IT_WORKS_STEPS.map((step, index) => (
          <IconCard
            key={step.title}
            className="step-card"
            icon={step.icon}
            title={step.title}
            text={step.text}
            tone={STEP_TONES[index]}
            eyebrow={String(index + 1).padStart(2, '0')}
          />
        ))}
      </div>
    </div>
  </section>
);
