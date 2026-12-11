import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { useDisclosure } from '../../hooks/useDisclosure';
import { NavMenuItem } from '../../content/navigationContent';

interface NavDropdownProps {
  label: string;
  items: ReadonlyArray<NavMenuItem>;
  /** Alinea el panel al borde derecho (para el último menú de la barra). */
  alignEnd?: boolean;
  isActive?: boolean;
  buttonClassName?: string;
}

/** Menú desplegable accesible: botón con aria-expanded y lista de enlaces. */
export const NavDropdown: React.FC<NavDropdownProps> = ({ label, items, alignEnd = false, isActive = false, buttonClassName }) => {
  const { isOpen, toggle, close, containerRef } = useDisclosure<HTMLDivElement>();
  const panelId = useId();

  return (
    <div className="dropdown" ref={containerRef}>
      <button
        type="button"
        className={buttonClassName ?? `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={toggle}
      >
        {label}
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      {isOpen && (
        <div id={panelId} className={`dropdown__panel ${alignEnd ? 'dropdown__panel--end' : ''}`}>
          {items.map((item) => (
            <a key={item.href} href={item.href} className="dropdown__item" onClick={close}>
              <span>
                <span className="dropdown__item-title">{item.title}</span>
                <span className="dropdown__item-text">{item.text}</span>
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
