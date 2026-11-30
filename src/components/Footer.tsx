import React from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import { NAV_LINKS, PORTAL_LOGIN_URL } from '../constants/contactInfo';

const PLATFORM_ITEMS = ['Equipos HP en comodato', 'Canales Email, WhatsApp y Telegram', 'Integración ERP vía API'];

export const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <img
            src="/images/optimized/helpscan-logo-64.webp"
            srcSet="/images/optimized/helpscan-logo-64.webp 1x, /images/optimized/helpscan-logo-128.webp 2x"
            width={285}
            height={64}
            alt="HelpScan por HelpCopies SRL"
            loading="lazy"
          />
          <p>
            Controlá facturas, remitos y recibos sin cargar datos a mano. Ingreso automático desde equipos HP, correo,
            WhatsApp, Telegram y API hacia tu sistema habitual.
          </p>
        </div>

        <nav className="footer-col" aria-label="Secciones">
          <h4>Navegación</h4>
          <ul className="footer-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h4>Plataforma</h4>
          <ul className="footer-links">
            <li>
              <a href={PORTAL_LOGIN_URL} className="footer-link--primary">
                Acceso clientes (login) →
              </a>
            </li>
            {PLATFORM_ITEMS.map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Compromiso</h4>
          <p>Tus datos y comprobantes están resguardados con cifrado y acceso privado exclusivo para tu empresa.</p>
          <span className="footer-security">
            <ShieldCheck size={16} aria-hidden="true" />
            Entorno privado y conexiones seguras
          </span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} <strong>HelpScan</strong>. Desarrollado por <strong>HelpCopies SRL</strong>.
        </p>
        <p>Recepción, validación y control de comprobantes.</p>
      </div>
    </div>
  </footer>
);
