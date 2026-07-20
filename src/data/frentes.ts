// Frentes de atuação (seção 03) — 4 painéis alternados.

export const FRENTES_HEADING = {
  eyebrow: 'Frentes de atuação',
  title: ['Quatro frentes.', 'O mesmo rigor.'],
  intro:
    'Cada área exige um conhecimento próprio — todas recebem o mesmo padrão: método, fundamentação técnica e prazo cumprido.',
} as const;

export interface Frente {
  /** Numeração editorial (outline gigante). */
  number: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
  /** Lado da imagem no desktop — alterna esquerda/direita. */
  imageSide: 'left' | 'right';
}

export const FRENTES: Frente[] = [
  {
    number: '01',
    title: 'Perícias e Cálculos',
    description:
      'Perícia contábil, cálculos judiciais e revisionais elaborados com fundamentação técnica. Laudos claros, que sustentam decisões — e resistem a contestação.',
    items: [
      'Perícia contábil judicial e extrajudicial',
      'Cálculos trabalhistas, cíveis e de liquidação',
      'Revisionais de financiamentos e contratos',
    ],
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Documentos e caneta sobre mesa de trabalho',
    imageSide: 'left',
  },
  {
    number: '02',
    title: 'Contabilidade Empresarial',
    description:
      'Rotina fiscal, folha de pagamento e planejamento tributário conduzidos como devem ser: sem atraso, sem surpresa, sem retrabalho.',
    items: [
      'Abertura, rotina fiscal e obrigações acessórias',
      'Folha de pagamento e pró-labore',
      'Planejamento e escolha de regime tributário',
    ],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Escritório corporativo em tons sóbrios',
    imageSide: 'right',
  },
  {
    number: '03',
    title: 'Contabilidade Rural',
    description:
      'Do produtor pessoa física à operação estruturada: o enquadramento correto e as obrigações em dia para quem vive do campo.',
    items: [
      'Livro Caixa Digital do Produtor Rural (LCDPR)',
      'ITR e declarações do produtor',
      'Gestão fiscal da atividade rural, PF e PJ',
    ],
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Campo rural ao entardecer',
    imageSide: 'left',
  },
  {
    number: '04',
    title: 'Clínicas e Saúde',
    description:
      'Contabilidade para médicos, clínicas e laboratórios — incluindo equiparação hospitalar, que pode redefinir a carga tributária da sua operação.',
    items: [
      'Equiparação hospitalar para clínicas',
      'PJ médica, carnê-leão e livro-caixa',
      'Folha e obrigações da equipe da clínica',
    ],
    image:
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Corredor de clínica de saúde',
    imageSide: 'right',
  },
];
