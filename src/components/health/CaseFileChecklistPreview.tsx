import React from 'react';
import { AlertTriangle, CheckCircle2, PenLine } from 'lucide-react';
import { CASE_FILE_PREVIEW } from '../../content/healthContent';

type ItemState = (typeof CASE_FILE_PREVIEW.items)[number]['state'];

const ITEM_CLASS: Record<ItemState, string> = {
  done: '',
  signed: 'checklist-preview__item--signed',
  missing: 'checklist-preview__item--missing',
};

const ItemIcon: React.FC<{ state: ItemState }> = ({ state }) => {
  if (state === 'missing') return <AlertTriangle size={15} aria-hidden="true" />;
  if (state === 'signed') return <PenLine size={15} color="var(--color-health)" aria-hidden="true" />;
  return <CheckCircle2 size={15} color="var(--color-health)" aria-hidden="true" />;
};

/** Maqueta del checklist de un expediente: qué documentos están, cuáles firmados y cuál falta. */
export const CaseFileChecklistPreview: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`light-card checklist-preview ${className}`} role="img" aria-label="Ejemplo de checklist de un expediente con un documento faltante">
    <div className="checklist-preview__head">
      <strong>{CASE_FILE_PREVIEW.patient}</strong>
      <span className="checklist-preview__status">En curso</span>
    </div>
    <p className="checklist-preview__meta">{CASE_FILE_PREVIEW.benefitType}</p>
    <div className="checklist-preview__progress" aria-hidden="true">
      <span style={{ width: `${CASE_FILE_PREVIEW.progressPercent}%` }} />
    </div>

    <ul className="checklist-preview__list" aria-hidden="true">
      {CASE_FILE_PREVIEW.items.map((item) => (
        <li key={item.label} className={`checklist-preview__item ${ITEM_CLASS[item.state]}`}>
          <span>
            <ItemIcon state={item.state} />
            {item.label}
          </span>
          <small>{item.detail}</small>
        </li>
      ))}
    </ul>

    <div className="checklist-preview__action" aria-hidden="true">
      Generar entrega · PDF único
    </div>
  </div>
);
