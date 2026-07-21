// Frentes de atuação (seção #atuacao) — 4 painéis full-bleed alternados.
// Ordem editorial: Empresarial (I) → Clínicas (II) → Perícia (III) → Rural (IV).

import { waLink } from './contato';
import { IMAGENS } from './imagens';

export interface FrenteCta {
  /** Rótulo do micro-CTA (com a seta do protótipo). */
  label: string;
  /** WhatsApp com mensagem pré-preenchida (waLink). */
  href: string;
}

export interface Frente {
  /** Numeral romano editorial ('I'..'IV'). */
  number: string;
  /** Início do título serifado. */
  title: string;
  /** Trecho final enfatizado (<em>) do título. */
  titleEm: string;
  description: string;
  /** Três entregas por frente (marcadas com losango). */
  entregas: string[];
  image: string;
  imageAlt: string;
  /** Lado da imagem no desktop — alterna esquerda/direita (row-reverse). */
  imageSide: 'left' | 'right';
  cta: FrenteCta;
}

export const FRENTES: Frente[] = [
  {
    number: 'I',
    title: 'Contabilidade',
    titleEm: 'Empresarial',
    description:
      'Abertura de empresas, enquadramento no Simples Nacional ou Lucro Presumido, folha de pagamento e planejamento tributário. A rotina fiscal conduzida com método — e lida com você, número a número.',
    entregas: ['Abertura e legalização', 'Folha e pró-labore', 'Planejamento tributário'],
    image: IMAGENS.empresarial,
    imageAlt: 'Escritório corporativo',
    imageSide: 'left',
    cta: {
      label: 'Falar sobre contabilidade empresarial →',
      href: waLink('Olá! Vim pelo site e quero falar sobre contabilidade empresarial.'),
    },
  },
  {
    number: 'II',
    title: 'Clínicas Médicas',
    titleEm: 'e Saúde',
    description:
      'Contabilidade especializada para clínicas, consultórios e profissionais de saúde. Equiparação hospitalar, tributação de PJ médica e estruturação societária — para quem não pode perder tempo, nem margem.',
    entregas: [
      'PJ médica e equiparação hospitalar',
      'Tributação de serviços de saúde',
      'Rotina fiscal da clínica',
    ],
    image: IMAGENS.clinicas,
    imageAlt: 'Ambiente clínico',
    imageSide: 'right',
    cta: {
      label: 'Falar sobre clínicas e saúde →',
      href: waLink('Olá! Vim pelo site e quero falar sobre contabilidade para clínicas e saúde.'),
    },
  },
  {
    number: 'III',
    title: 'Perícia Contábil',
    titleEm: 'e Cálculos',
    description:
      'Assistência técnica em processos judiciais, cálculos trabalhistas e cíveis, laudos e pareceres. O rigor da linguagem jurídica com a precisão do número — uma frente rara no mercado do Tocantins.',
    entregas: [
      'Laudos e pareceres técnicos',
      'Cálculos trabalhistas e cíveis',
      'Assistência técnica em juízo',
    ],
    image: IMAGENS.pericia,
    imageAlt: 'Estátua da Justiça',
    imageSide: 'left',
    cta: {
      label: 'Falar sobre perícia contábil →',
      href: waLink('Olá! Vim pelo site e quero falar sobre perícia contábil e cálculos.'),
    },
  },
  {
    number: 'IV',
    title: 'Contabilidade',
    titleEm: 'Rural',
    description:
      'Produtor rural pessoa física e jurídica, ITR, LCDPR e planejamento tributário do agronegócio. A fazenda tratada com a mesma disciplina de uma empresa — porque é uma.',
    entregas: ['ITR e LCDPR', 'Produtor PF e PJ', 'Planejamento fiscal da safra'],
    image: IMAGENS.rural,
    imageAlt: 'Campo ao entardecer',
    imageSide: 'right',
    cta: {
      label: 'Falar sobre contabilidade rural →',
      href: waLink('Olá! Vim pelo site e quero falar sobre contabilidade rural.'),
    },
  },
];
