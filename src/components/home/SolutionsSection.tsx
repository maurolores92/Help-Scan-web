import React from 'react';
import { Layers } from 'lucide-react';
import { ROUTES, SECTION_IDS } from '../../config/siteConfig';
import { CaseFileChecklistPreview } from '../health/CaseFileChecklistPreview';
import { ImageSlot } from '../ui/ImageSlot';
import { SectionHeading } from '../ui/SectionHeading';
import { SolutionBanner } from './SolutionBanner';

/** Las dos soluciones de HelpScan, cada una con su banner y acceso a su página. */
export const SolutionsSection: React.FC = () => (
  <section id={SECTION_IDS.solutions} className="section" aria-labelledby="solutions-title" style={{ paddingTop: 0 }}>
    <div className="container">
      <SectionHeading
        titleId="solutions-title"
        badge={
          <>
            <Layers size={14} aria-hidden="true" />
            Soluciones HelpScan
          </>
        }
        title={
          <>
            Dos soluciones, <span className="gradient-text-tech">un mismo respaldo</span>
          </>
        }
        lead="Elegí la que se ajusta a tu operación, o combiná las dos sobre el mismo escaneo inteligente."
      />

      <div className="solution-stack">
        <SolutionBanner
          variant="admin"
          eyebrow="HELPSCAN ADMIN"
          title="Tu administración al día sin cargar comprobantes a mano"
          text="Facturas, remitos y recibos validados y listos para Tango, Bejerman, SAP o el sistema que ya usás."
          bullets={['Valida proveedor, CUIT, importes y vencimientos', 'Detecta duplicados antes del cierre', 'Encontrás cualquier comprobante en segundos']}
          ctaLabel="Conocer HelpScan Admin"
          href={ROUTES.admin}
          visual={
            <ImageSlot
              label="Un archivo escaneado sin datos se convierte en un comprobante con tipo, CUIT, orden de compra y total listos para el ERP"
              imageSrc="/images/BannerAboutTransformation-square.webp"
              aspectRatio="1 / 1"
              minHeight="auto"
              lazy
            />
          }
        />

        <SolutionBanner
          variant="health"
          visualFirst
          eyebrow="HELPSCAN SALUD"
          title="Expedientes completos, listos para presentar"
          text="Escaneás el lote, se separa por paciente, el checklist de cada prestación te avisa qué falta y generás la entrega firmada."
          bullets={['Separación de lotes por paciente con IA', 'Checklist por tipo de prestación', 'Firma digital por hoja y entrega en el formato pedido']}
          ctaLabel="Conocer HelpScan Salud"
          href={ROUTES.health}
          visual={<CaseFileChecklistPreview />}
        />
      </div>
    </div>
  </section>
);
