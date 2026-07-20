import type { CSSProperties } from 'react';

interface InfinityMarkProps {
  /** Cor (com opacidade) do traço dos losangos. */
  strokeColor: string;
  /** Posicionamento absoluto definido pela seção. */
  style?: CSSProperties;
}

// Versão decorativa do símbolo infinito (dois losangos contornados),
// usada como marca d'água em várias seções.
export function InfinityMark({ strokeColor, style }: InfinityMarkProps) {
  return (
    <svg
      viewBox="0 0 280 160"
      aria-hidden="true"
      className="absolute h-auto"
      style={style}
    >
      <polygon
        points="25,80 95,10 165,80 95,150"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <polygon
        points="115,80 185,10 255,80 185,150"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
