import { RefObject, useEffect } from 'react';

const ACTIVE_CLASS = 'target-current';

const supportsNativeScrollSpy = () => CSS.supports('scroll-target-group: auto');

const getLinks = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));

/**
 * Scrollspy: el estilo visual lo resuelve CSS con `:target-current` (nativo) o la clase
 * `.target-current` (fallback con IntersectionObserver). En ambos casos se refleja el
 * estado en `aria-current` para lectores de pantalla.
 */
export const useScrollSpy = (navRef: RefObject<HTMLElement>) => {
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    if (supportsNativeScrollSpy()) {
      const syncAriaCurrent = () => {
        const current = nav.querySelector('a:target-current');
        getLinks(nav).forEach((link) => link.setAttribute('aria-current', String(link === current)));
      };
      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent);
      return () => document.removeEventListener('scrollend', syncAriaCurrent);
    }

    const markActive = (id: string) => {
      getLinks(nav).forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle(ACTIVE_CLASS, isActive);
        link.setAttribute('aria-current', String(isActive));
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => markActive(entry.target.id));
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    );

    getLinks(nav)
      .map((link) => document.querySelector(link.getAttribute('href') ?? ''))
      .filter((section): section is Element => section !== null)
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [navRef]);
};
