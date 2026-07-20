interface SectionCornerProps {
  label: string;
  /** Deslocamento vertical (px) — algumas seções usam valores negativos. */
  top?: number;
}

// Marcador de índice no canto superior direito (ex.: "03 — ATUAÇÃO").
// Oculto no mobile via `data-hide-m` (regra em index.css).
export function SectionCorner({ label, top = 0 }: SectionCornerProps) {
  return (
    <span
      data-hide-m=""
      aria-hidden="true"
      className="absolute font-mono"
      style={{
        top,
        right: 'clamp(20px, 4vw, 48px)',
        fontSize: 10,
        letterSpacing: '0.3em',
        color: 'rgba(174,131,64,.6)',
      }}
    >
      {label}
    </span>
  );
}
