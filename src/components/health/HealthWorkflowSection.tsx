import React, { useId, useState } from 'react';
import { CheckCircle2, Workflow } from 'lucide-react';
import { HEALTH_WORKFLOW } from '../../content/healthContent';
import { SectionHeading } from '../ui/SectionHeading';

const stepNumber = (index: number): string => String(index + 1).padStart(2, '0');

/** Los cuatro pasos de Salud como pestañas: del lote escaneado al expediente presentado. */
export const HealthWorkflowSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const active = HEALTH_WORKFLOW[activeIndex];
  const ActiveIcon = active.icon;

  const handleTabKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (activeIndex + move + HEALTH_WORKFLOW.length) % HEALTH_WORKFLOW.length;
    setActiveIndex(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <section className="section" aria-labelledby="workflow-title">
      <div className="container">
        <SectionHeading
          titleId="workflow-title"
          badgeVariant="health"
          badge={
            <>
              <Workflow size={14} aria-hidden="true" />
              Del lote escaneado al expediente presentado
            </>
          }
          title={
            <>
              Así funciona <span className="gradient-text-health">HelpScan Salud</span>
            </>
          }
        />

        <div className="workflow-grid">
          <div className="workflow-tabs" role="tablist" aria-label="Pasos de HelpScan Salud" aria-orientation="vertical" onKeyDown={handleTabKeys}>
            {HEALTH_WORKFLOW.map((step, index) => (
              <button
                key={step.title}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={index === activeIndex}
                aria-controls={`${baseId}-panel`}
                tabIndex={index === activeIndex ? 0 : -1}
                className="workflow-tab"
                onClick={() => setActiveIndex(index)}
              >
                <span className="mono workflow-tab__number">PASO {stepNumber(index)}</span>
                <span className="workflow-tab__title">{step.title}</span>
              </button>
            ))}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeIndex}`}
            className="light-card workflow-panel"
            key={activeIndex}
          >
            <span className="icon-tile icon-tile--health" aria-hidden="true">
              <ActiveIcon size={22} />
            </span>
            <h3 className="animate-fade-up">{active.title}</h3>
            <p>{active.text}</p>
            <ul className="workflow-panel__points">
              {active.points.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={17} color="var(--color-health)" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
