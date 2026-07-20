// Método (seção 07) — como o escritório trabalha.

export interface MetodoPasso {
  /** Rótulo mono (ex.: "01 — DIAGNÓSTICO"). */
  step: string;
  title: string;
  description: string;
}

export const METODO_HEADING = {
  eyebrow: 'Método',
  title: 'Como trabalhamos',
} as const;

export const METODO: MetodoPasso[] = [
  {
    step: '01 — DIAGNÓSTICO',
    title: 'Leitura completa da sua situação',
    description:
      'Fiscal, societária e patrimonial. Antes de mover qualquer peça, entendemos o tabuleiro inteiro.',
  },
  {
    step: '02 — ORGANIZAÇÃO',
    title: 'Cada documento no lugar',
    description:
      'Rotinas, regimes e obrigações estruturados. Cada prazo sob controle, cada escolha fundamentada.',
  },
  {
    step: '03 — ACOMPANHAMENTO',
    title: 'Ao seu lado, mês após mês',
    description:
      'Contabilidade não termina na entrega. Seguimos acompanhando, com o rigor do primeiro dia.',
  },
];
