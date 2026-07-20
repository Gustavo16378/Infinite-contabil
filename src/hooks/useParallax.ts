import { useEffect } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * Parallax sutil nas imagens das frentes. Cada `[data-parallax]` desloca-se
 * levemente conforme a posição do seu container na viewport. Desativado com
 * `prefers-reduced-motion`.
 */
export function useParallax(): void {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax]'),
    );
    if (elements.length === 0) return;

    let raf = 0;

    const apply = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of elements) {
        const parent = el.parentElement;
        if (!parent) continue;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const p = (rect.top + rect.height / 2 - vh / 2) / (vh + rect.height);
        el.style.transform = `translateY(${(p * -9).toFixed(2)}%)`;
      }
    };

    const onScrollOrResize = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    apply();

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);
}
