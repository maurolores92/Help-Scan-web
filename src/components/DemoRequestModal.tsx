import React, { useCallback, useRef } from 'react';
import { Video, X } from 'lucide-react';
import { DemoRequestForm, DemoRequestSuccess } from './DemoRequestForm';
import { useDemoRequestForm } from '../hooks/useDemoRequestForm';
import { useModalDialog } from '../hooks/useModalDialog';

interface DemoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDemo: string | null;
}

/** `closedby` todavía no está en los tipos de React 18; el fallback de Safari vive en useModalDialog. */
const lightDismissAttrs = { closedby: 'any' } as Record<string, string>;

export const DemoRequestModal: React.FC<DemoRequestModalProps> = ({ isOpen, onClose, selectedDemo }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const form = useDemoRequestForm('demo_modal', selectedDemo);
  const { reset } = form;

  const handleClose = useCallback(() => {
    reset();
    onClose();
  }, [reset, onClose]);

  useModalDialog(dialogRef, isOpen, handleClose);

  const closeDialog = () => dialogRef.current?.close();

  return (
    <dialog ref={dialogRef} className="demo-dialog" aria-labelledby="demo-dialog-title" {...lightDismissAttrs}>
      <button type="button" className="demo-dialog__close" onClick={closeDialog} aria-label="Cerrar">
        <X size={20} aria-hidden="true" />
      </button>

      {form.sentEmail ? (
        <>
          <h2 id="demo-dialog-title" className="visually-hidden">
            Solicitud enviada
          </h2>
          <DemoRequestSuccess email={form.sentEmail} actionLabel="Cerrar" onAction={closeDialog} />
        </>
      ) : (
        <>
          <div className="demo-dialog__header">
            <p className="eyebrow">Demostración en vivo</p>
            <h2 id="demo-dialog-title">Solicitar demostración</h2>
            <p>
              Completá tus datos y te mostramos HelpScan con comprobantes reales de tu empresa, sin cambiar tu sistema
              contable.
            </p>
            {selectedDemo && (
              <p className="selected-demo">
                <Video size={16} aria-hidden="true" />
                <span>Demo seleccionada: {selectedDemo}</span>
              </p>
            )}
          </div>

          {isOpen && (
            <DemoRequestForm
              form={form}
              autoFocusFirstField
              submitLabel="Enviar solicitud"
              messageLabel="¿Qué querés ver en la demo?"
              messagePlaceholder="Ej: recibimos facturas por mail y remitos por WhatsApp, usamos Tango…"
            />
          )}
        </>
      )}
    </dialog>
  );
};
