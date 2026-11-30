import React from 'react';

export interface ResponsiveImage {
  /** Ruta base sin sufijo: se completa como `${basePath}-${width}.webp`. */
  basePath: string;
  widths: ReadonlyArray<number>;
  width: number;
  height: number;
  alt: string;
  sizes: string;
}

interface MediaFrameProps {
  image: ResponsiveImage;
  className?: string;
  /** Imagen candidata a LCP: carga prioritaria, sin lazy. */
  priority?: boolean;
  showScanBeam?: boolean;
  badge?: React.ReactNode;
  overlay?: React.ReactNode;
}

const buildSrcSet = ({ basePath, widths }: ResponsiveImage) =>
  widths.map((width) => `${basePath}-${width}.webp ${width}w`).join(', ');

/** Marco de imagen con srcset WebP, prioridad de carga y overlays opcionales. */
export const MediaFrame: React.FC<MediaFrameProps> = ({
  image,
  className = '',
  priority = false,
  showScanBeam = false,
  badge,
  overlay,
}) => {
  const largestWidth = image.widths[image.widths.length - 1];
  const priorityProps = priority
    ? ({ fetchpriority: 'high' } as Record<string, string>)
    : ({ loading: 'lazy' } as const);

  return (
    <figure className={`media-frame ${className}`}>
      <img
        src={`${image.basePath}-${largestWidth}.webp`}
        srcSet={buildSrcSet(image)}
        sizes={image.sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        decoding="async"
        {...priorityProps}
      />
      {showScanBeam && <div className="scan-beam" aria-hidden="true" />}
      {badge && <div className="media-frame__badge badge-on-media">{badge}</div>}
      {overlay && <div className="media-frame__overlay">{overlay}</div>}
    </figure>
  );
};
