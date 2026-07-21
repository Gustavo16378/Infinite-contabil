import type { CSSProperties } from 'react';

interface SectionEyebrowProps {
  label: string;
  /** Cor do texto do rótulo — varia com o fundo (off-white no escuro,
   *  charcoal no creme, caramelo em destaque). */
  color?: string;
  /** Cor do traço (decorativo). */
  lineColor?: string;
  style?: CSSProperties;
}

// Rótulo de seção: traço dourado (decorativo, cor-mãe) + label em maiúsculas
// (Archivo). O texto usa tom escolhido pela seção para respeitar contraste.
export function SectionEyebrow({
  label,
  color = 'rgba(242,239,233,.62)',
  lineColor = 'var(--gold)',
  style,
}: SectionEyebrowProps) {
  return (
    <div className="flex items-center gap-4" style={style}>
      <span className="block h-px w-11" style={{ background: lineColor }} />
      <p
        className="m-0 font-sans font-medium uppercase"
        style={{ fontSize: 11.5, letterSpacing: '0.3em', color }}
      >
        {label}
      </p>
    </div>
  );
}
