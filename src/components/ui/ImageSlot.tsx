import React from 'react';

interface ImageSlotProps {
  /** Texto alternativo de la imagen (también describe el espacio si no hay imagen). */
  label: string;
  imageSrc?: string;
  aspectRatio?: string;
  minHeight?: string;
  imageFit?: 'cover' | 'contain';
  showLaserBeam?: boolean;
  /** Carga diferida para imágenes que no están en la primera pantalla. */
  lazy?: boolean;
  topLeftBadge?: React.ReactNode;
  bottomRightCard?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Marco visual de la marca: fondo tecnológico oscuro, halos verde/celeste y láser de escaneo.
 * Puede mostrar una imagen real o contenido propio (children).
 */
export const ImageSlot: React.FC<ImageSlotProps> = ({
  label,
  imageSrc,
  aspectRatio,
  minHeight = '340px',
  imageFit = 'cover',
  showLaserBeam = true,
  lazy = false,
  topLeftBadge,
  bottomRightCard,
  className = '',
  children,
}) => (
  <div
    className={`image-slot-backdrop tech-grid-dark ${className}`}
    style={{ minHeight, aspectRatio, width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
  >
    {imageSrc && (
      <img
        src={imageSrc}
        alt={label}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: imageFit, zIndex: 0 }}
      />
    )}

    {showLaserBeam && <div className="scan-beam-line" aria-hidden="true" />}

    {topLeftBadge && (
      <div
        className="glass-dark-pill animate-float-slow"
        style={{
          position: 'absolute',
          top: '1.25rem',
          left: '1.25rem',
          zIndex: 4,
          borderRadius: '9999px',
          padding: '0.45rem 0.9rem',
          fontSize: '0.75rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        {topLeftBadge}
      </div>
    )}

    {children}

    {bottomRightCard && (
      <div
        className="glass-floating animate-float-reverse"
        style={{
          position: 'absolute',
          bottom: '1.25rem',
          right: '1.25rem',
          zIndex: 4,
          borderRadius: '0.9rem',
          padding: '0.85rem 1.1rem',
          maxWidth: '290px',
        }}
      >
        {bottomRightCard}
      </div>
    )}
  </div>
);
