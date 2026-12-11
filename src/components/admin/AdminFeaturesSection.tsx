import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { ADMIN_FEATURES } from '../../content/adminContent';
import { FeatureCard } from '../ui/FeatureCard';
import { ImageSlot } from '../ui/ImageSlot';
import { SectionHeading } from '../ui/SectionHeading';

/** Beneficios de HelpScan Admin: banner panorámico y las ocho tarjetas de la web original. */
export const AdminFeaturesSection: React.FC = () => (
  <section className="section" aria-labelledby="admin-features-title">
    <div className="container">
      <SectionHeading
        titleId="admin-features-title"
        badge={
          <>
            <Sparkles size={14} aria-hidden="true" />
            Tranquilidad y tiempo ganado para tu equipo
          </>
        }
        title={
          <>
            Menos carga repetitiva, <span className="gradient-text-tech">más control en cada cierre</span>
          </>
        }
        lead="Quien revisa o carga comprobantes necesita saber si el dato está bien, qué dice y dónde encontrarlo sin demoras. HelpCopies SRL instala tus equipos HP y deja todo funcionando desde el día uno."
      />

      <div className="features-banner">
        <ImageSlot
          label="Técnico de HelpCopies SRL dejando configurado un equipo HP junto a una administrativa que ve sus comprobantes en HelpScan"
          imageSrc="/images/banner-tercero.webp"
          minHeight="auto"
          aspectRatio="3392 / 1248"
          lazy
          topLeftBadge={
            <>
              <span className="live-dot" aria-hidden="true" />
              ScanJet de HP · Email · WhatsApp · Telegram · ERP
            </>
          }
          bottomRightCard={
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <CheckCircle2 size={20} color="var(--color-primary)" aria-hidden="true" />
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>Cada comprobante validado y ubicable en segundos</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Sin descargas manuales, sin tipeo ni cambios de sistema</div>
              </div>
            </div>
          }
        />
      </div>

      <div className="features-grid-4">
        {ADMIN_FEATURES.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </div>
    </div>
  </section>
);
