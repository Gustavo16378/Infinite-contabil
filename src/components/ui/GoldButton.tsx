import type { CSSProperties, ReactNode } from 'react';

type Variant = 'gold' | 'caramelo' | 'ghost';

interface GoldButtonProps {
  href: string;
  children: ReactNode;
  /**
   * gold: sólido cor-mãe (#9E6302) · caramelo: sólido caramelo (#C99753,
   * CTA primário do hero) · ghost: contorno caramelo (CTA secundário).
   */
  variant?: Variant;
  /** Preenchimento interno (varia por seção no protótipo). */
  padding?: string;
  /** Ocupa a largura total (usado no rodapé do menu mobile). */
  block?: boolean;
  style?: CSSProperties;
}

const CLASS: Record<Variant, string> = {
  gold: 'btn-gold',
  caramelo: 'btn-caramelo',
  ghost: 'btn-ghost',
};

// CTA do WhatsApp — sempre externo, abre em nova aba. Hover tratado nas classes
// .btn-* em index.css (transita só filter/background — nunca transition-all).
export function GoldButton({
  href,
  children,
  variant = 'gold',
  padding = '18px 38px',
  block = false,
  style,
}: GoldButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={CLASS[variant]}
      style={{
        display: block ? 'block' : 'inline-block',
        textAlign: block ? 'center' : undefined,
        color: variant === 'ghost' ? 'var(--gold-bright)' : '#1C1B1A',
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        padding,
        borderRadius: 2,
        ...style,
      }}
    >
      {children}
    </a>
  );
}
