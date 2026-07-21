// Para quem (seção 05) — grid de segmentos atendidos.

export interface Segmento {
  title: string;
  description: string;
}

export const SEGMENTOS: Segmento[] = [
  {
    title: 'Empresários e sociedades',
    description: 'Do Simples ao Lucro Presumido, com folha e obrigações em dia.',
  },
  {
    title: 'Médicos e clínicas',
    description: 'PJ médica, equiparação hospitalar e tributação da saúde.',
  },
  {
    title: 'Produtores rurais',
    description: 'ITR, LCDPR e o planejamento fiscal do ano-safra.',
  },
  {
    title: 'Advogados e partes em litígio',
    description: 'Cálculos judiciais e assistência técnica pericial.',
  },
  {
    title: 'Profissionais liberais',
    description: 'Autônomos que faturam como PJ e precisam do regime certo.',
  },
  {
    title: 'MEI em transição para ME',
    description: 'O salto de enquadramento sem susto fiscal.',
  },
];

export const PARA_QUEM_HEADING = {
  eyebrow: 'Para quem',
  title: 'Quem confia os números à Infinite.',
} as const;
