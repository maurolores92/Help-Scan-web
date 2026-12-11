import React from 'react';
import { contactHrefFor } from '../config/contactProducts';
import { ADMIN_PAIN_POINTS } from '../content/adminContent';
import { AdminFeaturesSection } from '../components/admin/AdminFeaturesSection';
import { AdminHero } from '../components/admin/AdminHero';
import { CompatibleSystemsStrip } from '../components/admin/CompatibleSystemsStrip';
import { PageShell } from '../components/layout/PageShell';
import { PainPointsSection } from '../components/product/PainPointsSection';
import { ProductCtaBanner } from '../components/product/ProductCtaBanner';

/** HelpScan Admin (/admin/): comprobantes y administración. */
export const AdminPage: React.FC = () => (
  <PageShell currentPage="admin" contactHref={contactHrefFor('admin')}>
    <AdminHero />
    <PainPointsSection
      title="¿Te pasa esto en tu administración?"
      lead="Cómo lo resolvemos sin romper tu circuito: lo que llega por cualquier canal pasa directo a un tablero ordenado."
      items={ADMIN_PAIN_POINTS}
    />
    <AdminFeaturesSection />
    <CompatibleSystemsStrip />
    <ProductCtaBanner
      variant="admin"
      title="Mirá cuánto tiempo ahorrás con tus propios comprobantes"
      text="Te mostramos HelpScan Admin en vivo y te pasamos una propuesta a medida."
    />
  </PageShell>
);
