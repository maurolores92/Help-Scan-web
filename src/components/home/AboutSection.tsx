import React from 'react';
import { Building2 } from 'lucide-react';
import { SECTION_IDS } from '../../config/siteConfig';
import { COMPANY_STATS } from '../../content/homeContent';
import { ImageSlot } from '../ui/ImageSlot';

const TONE_COLOR: Record<(typeof COMPANY_STATS)[number]['tone'], string> = {
  primary: '#4ade80',
  cyan: '#38bdf8',
  health: '#5eead4',
};

/** Quiénes somos: trayectoria de HelpCopies SRL y por qué nace HelpScan. */
export const AboutSection: React.FC = () => (
  <section id={SECTION_IDS.about} className="section" aria-labelledby="about-title">
    <div className="container about-grid">
      <ImageSlot label="HelpCopies SRL en números" minHeight="auto" showLaserBeam>
        <div className="about-stats">
          {COMPANY_STATS.map((stat) => (
            <div key={stat.label} className="about-stat glass-dark-pill">
              <strong className="about-stat__value" style={{ color: TONE_COLOR[stat.tone] }}>
                {stat.value}
              </strong>
              <span className="about-stat__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </ImageSlot>

      <div className="about__text">
        <span className="badge-pill">
          <Building2 size={14} aria-hidden="true" />
          Quiénes somos
        </span>
        <h2 id="about-title" className="section-heading__title" style={{ textAlign: 'left' }}>
          Más de 30 años poniendo <span className="gradient-text-tech">equipos a trabajar</span>
        </h2>
        <p>
          <strong>HelpCopies SRL</strong> acompaña a empresas e instituciones de todo el país con soluciones de impresión y
          digitalización: más de 4.000 equipos instalados y más de 1.000 clientes que confían en nuestro servicio técnico.
        </p>
        <p>
          <strong>HelpScan</strong> nace de esa experiencia. Sabemos cómo llegan los papeles a una oficina o a una clínica, y
          cómo hacer que dejen de ser un problema: con el equipo correcto, un software que lee por vos y alguien que responde
          cuando lo necesitás.
        </p>
      </div>
    </div>
  </section>
);
