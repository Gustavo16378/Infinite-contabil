// Metadados gerais do site + itens de navegação.

export interface NavLink {
  label: string;
  href: string;
  /** Exibe no menu desktop (o menu mobile mostra todos os itens). */
  desktop: boolean;
  /** Rótulo alternativo no rodapé (ex.: 'Datas e obrigações'). */
  footerLabel?: string;
}

export const SITE = {
  brand: 'INFINITE',
  brandAccent: 'CONTÁBIL',
  accountant: 'Euripedes Jr',
  crc: 'CRC TO 2431',
  location: 'Palmas — TO',
  copyrightYear: 2026,
  // Crédito do desenvolvedor no rodapé.
  credit: { label: 'Site por Gustavo Dev', url: 'https://gustavodev.dev' },
} as const;

// Âncoras de navegação (ordem v2). Hrefs são hash puro (#secao); a página de
// artigo prefixa '/' via useAnchorNav. Os ids das seções DEVEM casar com estes.
export const NAV_LINKS: NavLink[] = [
  { label: 'Atuação', href: '#atuacao', desktop: true },
  { label: 'Para quem', href: '#para-quem', desktop: true },
  { label: 'Obrigações', href: '#obrigacoes', desktop: true, footerLabel: 'Datas e obrigações' },
  { label: 'O contador', href: '#contador', desktop: true },
  { label: 'Alcance', href: '#alcance', desktop: true },
  { label: 'Artigos', href: '#artigos', desktop: true },
  { label: 'FAQ', href: '#faq', desktop: true },
  { label: 'Localização', href: '#localizacao', desktop: false },
];
