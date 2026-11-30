import { RefObject, useEffect } from 'react';

const SCROLL_THRESHOLD = 20;

const supportsScrollTimeline = () =>
  CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

/**
 * Fallback del header "compacto al scrollear". Donde hay scroll-driven animations
 * lo resuelve CSS sin JS; en el resto marca `data-scrolled` con un listener pasivo.
 */
export const useHeaderScrollFallback = (headerRef: RefObject<HTMLElement>) => {
  useEffect(() => {
    const header = headerRef.current;
    if (!header || supportsScrollTimeline()) return;

    const update = () => header.setAttribute('data-scrolled', String(window.scrollY > SCROLL_THRESHOLD));
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [headerRef]);
};
