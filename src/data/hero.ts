// Conteúdo do Hero (seção 01).

import { IMAGENS } from './imagens';

export const HERO = {
  eyebrow: 'Contabilidade e perícia contábil',
  // v2: headline em uma linha + acento. O <em> é itálico (peso 340) na MESMA
  // cor da headline (off-white) — não é dourado. O ponto final é renderizado
  // no componente, após o acento.
  headline: 'Contabilidade que protege',
  headlineAccent: 'patrimônio',
  subtitle:
    'Contabilidade empresarial, rural, clínicas médicas e perícia contábil em Palmas–TO.',
  cta: 'Falar no WhatsApp',
  // Imagem de fundo é decorativa (o overlay carrega o contraste).
  imageAlt: '',
  // Barra de credenciais na base do hero (3 itens na v2).
  credentials: ['CRC TO 2431', 'Palmas–TO', 'Atendimento em todo o Tocantins'],
} as const;

export const HERO_IMAGE = IMAGENS.heroArquitetura;
