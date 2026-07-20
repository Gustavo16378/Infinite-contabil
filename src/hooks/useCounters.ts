import { useEffect } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

const DURATION = 1500;

/**
 * Contadores animados disparados por IntersectionObserver. Cada `[data-count]`
 * conta de 0 até o valor alvo (easeOutCubic), com `data-prefix` opcional.
 * Com `prefers-reduced-motion`, mostra o valor final imediatamente.
 */
export function useCounters(): void {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-count]'),
    );
    if (elements.length === 0) return;

    const format = (el: HTMLElement, value: number) => {
      const prefix = el.dataset.prefix || '';
      el.textContent = prefix + value;
    };

    if (reduced) {
      elements.forEach((el) => format(el, parseInt(el.dataset.count || '0', 10)));
      return;
    }

    const frames = new Set<number>();

    const animate = (el: HTMLElement) => {
      const target = parseInt(el.dataset.count || '0', 10);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        const eased = 1 - Math.pow(1 - t, 3);
        format(el, Math.round(target * eased));
        if (t < 1) frames.add(requestAnimationFrame(tick));
      };
      frames.add(requestAnimationFrame(tick));
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animate(entry.target as HTMLElement);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.5 },
    );

    elements.forEach((el) => {
      format(el, 0);
      io.observe(el);
    });

    return () => {
      io.disconnect();
      frames.forEach((id) => cancelAnimationFrame(id));
    };
  }, [reduced]);
}
