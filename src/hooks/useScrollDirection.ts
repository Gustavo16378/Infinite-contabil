import { useEffect, useRef, useState } from 'react';

export type ScrollDirection = 'up' | 'down';

export interface ScrollState {
  direction: ScrollDirection;
  y: number;
}

// Histerese: só troca de direção após 8px de movimento — evita jitter,
// mas mantém a reação imediata ao inverter o sentido do scroll.
const THRESHOLD = 8;

/**
 * Hook próprio de direção de scroll. A navbar usa o resultado para esconder
 * no scroll down e reaparecer imediatamente no scroll up, em qualquer ponto
 * da página. `lastY` fica num ref (mutado só no callback de rAF) e o updater
 * de estado é puro — evita corrupção sob React.StrictMode (double-invoke).
 */
export function useScrollDirection(): ScrollState {
  const [state, setState] = useState<ScrollState>({ direction: 'up', y: 0 });
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      const diff = y - lastY.current;

      if (Math.abs(diff) >= THRESHOLD) {
        const direction: ScrollDirection = diff > 0 ? 'down' : 'up';
        lastY.current = y;
        setState((prev) =>
          prev.direction === direction && prev.y === y ? prev : { direction, y },
        );
      } else {
        // Movimento abaixo do limiar: atualiza só `y` (usado para o estado
        // "scrolled"), mantendo a direção anterior.
        setState((prev) => (prev.y === y ? prev : { direction: prev.direction, y }));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return state;
}
