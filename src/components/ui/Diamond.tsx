import type { CSSProperties } from 'react';

interface DiamondProps {
  /** Lado do quadrado (px) antes da rotação. */
  size?: number;
  /** Cor do losango (decorativo → cor-mãe; acento → caramelo). */
  color?: string;
  /** Preenchido (background) ou contornado (border). */
  filled?: boolean;
  style?: CSSProperties;
}

// Marcador losango (45°). Recorrente no protótipo: preenchido nas entregas das
// Frentes e no público das Obrigações; contornado no Método/segmentos.
export function Diamond({ size = 8, color = 'var(--gold)', filled = false, style }: DiamondProps) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'block',
        width: size,
        height: size,
        transform: 'rotate(45deg)',
        flexShrink: 0,
        ...(filled ? { background: color } : { border: `1px solid ${color}` }),
        ...style,
      }}
    />
  );
}
