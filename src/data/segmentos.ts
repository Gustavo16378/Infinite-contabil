// Para quem (seção 04) — grid de segmentos atendidos.

export interface Segmento {
  title: string;
  description: string;
}

export const SEGMENTOS: Segmento[] = [
  { title: 'Empresas e comércio', description: 'Do MEI ao lucro real, com rotina fiscal completa.' },
  { title: 'Médicos e clínicas', description: 'PJ médica, equiparação hospitalar e folha.' },
  {
    title: 'Produtores rurais',
    description: 'ITR, LCDPR e a contabilidade da porteira para dentro.',
  },
  { title: 'Pessoas físicas', description: 'Imposto de renda, pensões e cálculos revisionais.' },
  {
    title: 'Advogados e escritórios',
    description: 'Cálculos judiciais e assistência técnica pericial.',
  },
];

// Card final do grid (convite ao contato).
export const SEGMENTOS_CTA = {
  question: 'Não se encontrou na lista?',
  cta: 'Fale direto com o contador →',
} as const;

export const PARA_QUEM_HEADING = {
  eyebrow: 'Para quem',
  title: 'Quem o escritório atende',
} as const;
