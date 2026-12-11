import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { contactHrefFor } from '../../config/contactProducts';
import { buildWhatsAppUrl } from '../../config/siteConfig';
import { ImageSlot } from '../ui/ImageSlot';

/** Hero de HelpScan Admin: el mismo mensaje y banner de la web original. */
export const AdminHero: React.FC = () => (
  <section className="hero">
    <div className="hero__halo hero__halo--start" aria-hidden="true" />
    <div className="hero__halo hero__halo--end" aria-hidden="true" />

    <div className="container hero-split-grid animate-fade-up">
      <div>
        <span className="badge-pill">
          <Sparkles size={14} aria-hidden="true" />
          HelpScan Admin · Control y orden sin carga manual
        </span>
        <h1 className="hero__title">
          Tu administración al día sin <span className="gradient-text-tech">cargar comprobantes a mano</span>
        </h1>
        <p className="hero__lead">
          Recibí facturas, remitos y recibos por <strong>correo</strong>, <strong>WhatsApp</strong>, <strong>Telegram</strong>,{' '}
          <strong>ScanJet de HP</strong> o <strong>API</strong>. HelpScan ordena, valida y deja cada dato listo para buscar o pasar
          a tu sistema sin perder tiempo descargando ni tipeando.
        </p>

        <div className="hero__actions">
          <a href={contactHrefFor('admin')} className="btn-primary" style={{ fontSize: '1.02rem', padding: '0.95rem 2rem' }}>
            Solicitar demostración
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a
            href={buildWhatsAppUrl('Hola, quiero consultar por HelpScan Admin.')}
            className="btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: '1.02rem', padding: '0.95rem 1.7rem' }}
          >
            <MessageCircle size={18} aria-hidden="true" />
            Consultar por WhatsApp
          </a>
        </div>

        <ul className="check-list">
          <li><CheckCircle2 size={16} color="var(--color-primary)" aria-hidden="true" /> Sin cambiar tu sistema actual</li>
          <li><CheckCircle2 size={16} color="var(--color-primary)" aria-hidden="true" /> Equipos HP + respaldo HelpCopies SRL</li>
          <li><CheckCircle2 size={16} color="var(--color-secondary)" aria-hidden="true" /> Demo en vivo con tus comprobantes</li>
        </ul>
      </div>

      <ImageSlot
        label="HelpScan recibe comprobantes desde la impresora HP, WhatsApp, correo electrónico, Telegram y API"
        imageSrc="/images/BannerPrincipal-square.webp"
        minHeight="auto"
        aspectRatio="5 / 4"
      />
    </div>
  </section>
);
