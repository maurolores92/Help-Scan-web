import { RefObject, useEffect } from 'react';

const isPointerOutside = (event: PointerEvent, dialog: HTMLDialogElement) => {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
};

/**
 * Sincroniza un <dialog> nativo con un estado `isOpen` de React.
 * - Abre con showModal() (top layer, foco contenido, Esc y página inerte los da el navegador).
 * - Reporta cualquier cierre (Esc, botón, backdrop) vía `onClose`.
 * - Fallback de light-dismiss donde `closedby="any"` no existe (Safari).
 */
export const useModalDialog = (
  dialogRef: RefObject<HTMLDialogElement>,
  isOpen: boolean,
  onClose: () => void,
) => {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      // React no emite el atributo `autofocus`: se enfoca el control marcado explícitamente
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!isOpen && dialog.open) dialog.close();
  }, [dialogRef, isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, [dialogRef, onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    // Exige press y release fuera para no cerrar al terminar una selección de texto sobre el backdrop
    let pressedOutside = false;
    const handleDown = (event: PointerEvent) => {
      pressedOutside = isPointerOutside(event, dialog);
    };
    const handleUp = (event: PointerEvent) => {
      if (pressedOutside && isPointerOutside(event, dialog)) dialog.close();
    };

    dialog.addEventListener('pointerdown', handleDown);
    dialog.addEventListener('pointerup', handleUp);
    return () => {
      dialog.removeEventListener('pointerdown', handleDown);
      dialog.removeEventListener('pointerup', handleUp);
    };
  }, [dialogRef]);
};
