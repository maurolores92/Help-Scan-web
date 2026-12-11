import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface SolutionBannerProps {
  variant: 'admin' | 'health';
  eyebrow: string;
  title: string;
  text: string;
  bullets: ReadonlyArray<string>;
  ctaLabel: string;
  href: string;
  visual: React.ReactNode;
  /** Muestra la imagen a la izquierda y el texto a la derecha. */
  visualFirst?: boolean;
}

/** Banner oscuro de una solución con su visual y el enlace a su página. */
export const SolutionBanner: React.FC<SolutionBannerProps> = ({
  variant,
  eyebrow,
  title,
  text,
  bullets,
  ctaLabel,
  href,
  visual,
  visualFirst = false,
}) => {
  const checkColor = variant === 'health' ? '#5eead4' : '#86efac';

  const copy = (
    <div>
      <span className="mono solution-banner__eyebrow">{eyebrow}</span>
      <h3 className="solution-banner__title">{title}</h3>
      <p className="solution-banner__text">{text}</p>
      <ul className="solution-banner__list">
        {bullets.map((bullet) => (
          <li key={bullet}>
            <CheckCircle2 size={16} color={checkColor} aria-hidden="true" />
            {bullet}
          </li>
        ))}
      </ul>
      <a href={href} className="btn-light">
        {ctaLabel}
        <ArrowRight size={17} aria-hidden="true" />
      </a>
    </div>
  );

  return (
    <article className={`solution-banner ${variant === 'health' ? 'solution-banner--health' : ''}`}>
      {visualFirst ? visual : copy}
      {visualFirst ? copy : visual}
    </article>
  );
};
