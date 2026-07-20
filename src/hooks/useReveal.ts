import { useEffect } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * Reveal on scroll reutilizável: observa todos os `[data-reveal]` e faz
 * fade + translate leve ao entrarem na viewport. O atraso (ms) vem do valor
 * do atributo `data-reveal`. Com `prefers-reduced-motion`, os elementos
 * permanecem visíveis sem animação.
 */
export function useReveal(): void {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    );

    // Movimento reduzido: nada de ocultar/animar — deixa tudo à mostra.
    if (reduced) {
      elements.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0px)';
          io.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );

    elements.forEach((el) => {
      const delay = el.getAttribute('data-reveal') || '0';
      el.style.opacity = '0';
      el.style.transform = 'translateY(26px)';
      el.style.transition =
        `opacity .9s ease ${delay}ms, ` +
        `transform .9s cubic-bezier(.22,.61,.36,1) ${delay}ms`;
      io.observe(el);
    });

    return () => io.disconnect();
  }, [reduced]);
}
