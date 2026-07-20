import type { CSSProperties } from 'react';

interface DiamondProps {
  /** Lado do quadrado (px) antes da rotação. */
  size?: number;
  style?: CSSProperties;
}

// Marcador losango: quadrado de 1px dourado rotacionado 45°. Recorrente no
// protótipo (credenciais, listas de subserviços, segmentos).
export function Diamond({ size = 8, style }: DiamondProps) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'block',
        width: size,
        height: size,
        border: '1px solid #AE8340',
        transform: 'rotate(45deg)',
        flexShrink: 0,
        ...style,
      }}
    />
  );
}
