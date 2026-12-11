import { RefObject, useEffect, useRef, useState } from 'react';

/**
 * Abre/cierra un menú desplegable y lo cierra al hacer clic afuera o presionar Escape.
 * Devuelve la referencia que hay que poner en el contenedor del menú.
 */
export const useDisclosure = <T extends HTMLElement>(): {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
  containerRef: RefObject<T>;
} => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<T>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointer = (event: PointerEvent) => {
      if (containerRef.current?.contains(event.target as Node)) return;
      setIsOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  return {
    isOpen,
    toggle: () => setIsOpen((current) => !current),
    close: () => setIsOpen(false),
    containerRef,
  };
};
