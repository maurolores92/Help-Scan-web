import React from 'react';
import { contactHrefFor } from '../config/contactProducts';
import { HEALTH_FAQ } from '../content/faqContent';
import { HEALTH_PAIN_POINTS } from '../content/healthContent';
import { HealthAudienceSection } from '../components/health/HealthAudienceSection';
import { HealthFeaturesSection } from '../components/health/HealthFeaturesSection';
import { HealthHero } from '../components/health/HealthHero';
import { HealthWorkflowSection } from '../components/health/HealthWorkflowSection';
import { PageShell } from '../components/layout/PageShell';
import { PainPointsSection } from '../components/product/PainPointsSection';
import { ProductCtaBanner } from '../components/product/ProductCtaBanner';
import { FaqSection } from '../components/ui/FaqSection';

/** HelpScan Salud (/salud/): historias clínicas y expedientes para obras sociales y prepagas. */
export const HealthPage: React.FC = () => (
  <PageShell currentPage="health" contactHref={contactHrefFor('health')}>
    <HealthHero />
    <PainPointsSection title="Lo que hoy le cuesta plata a tu institución" items={HEALTH_PAIN_POINTS} variant="health" />
    <HealthWorkflowSection />
    <HealthFeaturesSection />
    <HealthAudienceSection />
    <FaqSection items={HEALTH_FAQ} variant="health" />
    <ProductCtaBanner
      variant="health"
      title="Probalo con los expedientes de tu institución"
      text="Te mostramos HelpScan Salud en vivo y te pasamos una propuesta a medida."
    />
  </PageShell>
);
