import React from 'react';
import { CheckCircle2, ScanLine } from 'lucide-react';

const EXTRACTED_FIELDS = [
  { label: 'Tipo detectado', value: 'Factura A · Orden médica' },
  { label: 'Datos clave', value: 'CUIT · Paciente · Fechas' },
  { label: 'Destino', value: 'Tu sistema o el expediente' },
];

/** Ilustración del escaneo inteligente: hoja con láser a la izquierda y datos leídos a la derecha. */
export const ScanPreviewCard: React.FC = () => (
  <div className="light-card scan-preview animate-float-slow" aria-label="Ejemplo de documento escaneado y leído con IA" role="img">
    <div className="scan-preview__header">
      <span className="mono">ScanJet HP · lote_0412.pdf</span>
      <span className="scan-preview__status">
        <span className="live-dot" aria-hidden="true" /> Leyendo con IA
      </span>
    </div>

    <div className="scan-preview__body">
      <div className="scan-preview__sheet" aria-hidden="true">
        <div className="scan-preview__line scan-preview__line--strong" />
        <div className="scan-preview__line" style={{ width: '92%' }} />
        <div className="scan-preview__line" style={{ width: '78%' }} />
        <div className="scan-preview__line" style={{ width: '86%' }} />
        <div className="scan-preview__block" />
        <div className="scan-preview__line" style={{ width: '60%' }} />
        <div className="scan-preview__line" style={{ width: '70%' }} />
        <div className="scan-beam-line" />
      </div>

      <div className="scan-preview__fields" aria-hidden="true">
        {EXTRACTED_FIELDS.map((field, index) => (
          <div key={field.label} className="scan-preview__field" style={{ animationDelay: `${0.4 + index * 0.35}s` }}>
            <span>{field.label}</span>
            {field.value}
          </div>
        ))}
        <div className="scan-preview__result">
          <CheckCircle2 size={16} /> Ordenado y ubicable
        </div>
      </div>
    </div>

    <p style={{ marginTop: '1rem', fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
      <ScanLine size={14} aria-hidden="true" /> Del papel al dato, sin tipear.
    </p>
  </div>
);
