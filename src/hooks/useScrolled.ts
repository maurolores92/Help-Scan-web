import { useEffect, useState } from 'react';

/** Indica si la página bajó más de `threshold` píxeles (para compactar el menú fijo). */
export const useScrolled = (threshold = 20): boolean => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrolled;
};
