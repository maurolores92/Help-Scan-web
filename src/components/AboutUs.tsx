import React from 'react';
import { ArrowDown } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { MediaFrame, ResponsiveImage } from './MediaFrame';
import { PAIN_POINTS, SOLUTION_PILLARS } from '../content/aboutContent';

const TRANSFORMATION_IMAGE: ResponsiveImage = {
  basePath: '/images/optimized/about-transformation',
  widths: [640, 1024],
  width: 1024,
  height: 1024,
  alt: 'Un comprobante en papel se transforma en datos estructurados listos para el ERP con HelpScan.',
  sizes: '(max-width: 720px) 100vw, 560px',
};

export const AboutUs: React.FC = () => (
  <section id="nosotros" className="section section--band" tabIndex={-1} aria-labelledby="about-title">
    <div className="container">
      <SectionHeader
        eyebrow="El problema de todos los días"
        titleId="about-title"
        title="Controlar comprobantes sin perder horas"
        lead="Un escáner común o un PDF guardado no resuelve el día a día de administración. Lo que ahorra tiempo es validar lo que llegó, evitar errores de carga y ubicar cada dato al instante."
      >
        <div className="backed-by">
          <span>Respaldado por</span>
          <img
            src="/images/optimized/helpcopies-logo-64.webp"
            srcSet="/images/optimized/helpcopies-logo-64.webp 1x, /images/optimized/helpcopies-logo-128.webp 2x"
            width={253}
            height={64}
            alt="HelpCopies SRL"
            loading="lazy"
          />
        </div>
      </SectionHeader>

      {/* Antes: los dolores */}
      <h3 className="pain-heading reveal">
        <span className="pain-heading__tag">Hoy</span>
        ¿Así es tu día a día?
      </h3>
      <ul className="pain-grid plain-list">
        {PAIN_POINTS.map(({ icon: Icon, title, desc }) => (
          <li key={title} className="card pain-card reveal">
            <span className="icon-tile icon-tile--warning">
              <Icon size={20} aria-hidden="true" />
            </span>
            <h4>{title}</h4>
            <p>{desc}</p>
          </li>
        ))}
      </ul>

      <p className="transition-divider" aria-hidden="true">
        <span>
          <ArrowDown size={15} />
          Con HelpScan
        </span>
      </p>

      {/* Después: cómo se resuelve */}
      <div className="solution-split">
        <div className="reveal">
          <p className="eyebrow">Cómo lo resolvemos</p>
          <h3 className="solution-split__title">Se adapta a tu forma de trabajar, sin cambiar tu sistema contable</h3>
          <p className="solution-split__lead">
            Los escáneres tradicionales solo guardan archivos mudos. Con <strong>HelpScan</strong>, cada comprobante entra
            por tu canal habitual y queda validado, ordenado y listo para tu gestión.
          </p>
          <ol className="pillar-list">
            {SOLUTION_PILLARS.map((pillar) => (
              <li key={pillar.title} className="pillar">
                <div>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="reveal">
          <MediaFrame image={TRANSFORMATION_IMAGE} className="about-media" />
        </div>
      </div>
    </div>
  </section>
);
