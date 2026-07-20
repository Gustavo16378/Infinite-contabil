import type { CSSProperties, ReactNode } from 'react';

interface GoldButtonProps {
  href: string;
  children: ReactNode;
  /** Preenchimento interno (varia por seção no protótipo). */
  padding?: string;
  /** Ocupa a largura total (usado no rodapé do menu mobile). */
  block?: boolean;
  style?: CSSProperties;
}

// Botão sólido dourado (CTA principal do WhatsApp). Hover para #C09355
// tratado por `.btn-gold` em index.css. Sempre abre em nova aba.
export function GoldButton({
  href,
  children,
  padding = '18px 38px',
  block = false,
  style,
}: GoldButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="btn-gold"
      style={{
        display: block ? 'block' : 'inline-block',
        textAlign: block ? 'center' : undefined,
        color: '#1C1B1A',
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
