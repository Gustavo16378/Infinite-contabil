// Metadados gerais do site + itens de navegação.

export interface NavLink {
  label: string;
  href: string;
  /** Exibe no menu desktop (o menu mobile mostra todos os itens). */
  desktop: boolean;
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

// Âncoras de navegação. O protótipo mantém o menu desktop enxuto (estética
// luxury); "Para quem" aparece só no mobile e "Localização" é a seção nova.
// TODO: o PROMPT lista também "Início" e "Para quem" no desktop; mantidos fora
// para preservar o respiro do protótipo — basta marcar `desktop: true` p/ exibir.
export const NAV_LINKS: NavLink[] = [
  { label: 'Atuação', href: '#atuacao', desktop: true },
  { label: 'Para quem', href: '#paraquem', desktop: false },
  { label: 'O contador', href: '#contador', desktop: true },
  { label: 'Método', href: '#metodo', desktop: true },
  { label: 'FAQ', href: '#faq', desktop: true },
  { label: 'Localização', href: '#localizacao', desktop: true },
  { label: 'Contato', href: '#contato', desktop: true },
];
