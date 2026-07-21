// Artigos (página /artigos/:slug). O artigo "MEI ou ME" está populado com o
// texto exato do protótipo; os outros dois entram com blocos mínimos ("em breve")
// e ganham corpo na rotina editorial mensal.

import type { Bloco } from './types';
import { IMAGENS } from './imagens';

export interface Artigo {
  slug: string;
  categoria: string;
  titulo: string;
  /** Palavra em itálico serifado no título (ex.: 'migrar'). */
  tituloEnfase?: string;
  /** Meta description (SEO) + resumo curto. */
  descricao: string;
  /** Data editorial exibida (ex.: '12 · Jul · 2026'). */
  data: string;
  /** Data ISO para article:published_time. */
  dataISO: string;
  tempoLeitura: string;
  /** Imagem do card — reutiliza imagens das Frentes com crop distinto. */
  imagem: string;
  /** object-position do card (crop diferente do uso nas Frentes). */
  imagemPosition?: string;
  imagemAlt: string;
  blocos: Bloco[];
}

const emBreve = (assunto: string): Bloco[] => [
  {
    tipo: 'paragrafo',
    texto: `Este conteúdo sobre ${assunto} está em preparação e será publicado em breve na rotina editorial mensal da Infinite Contábil.`,
  },
];

export const ARTIGOS_HEADING = {
  eyebrow: 'Artigos',
  title: 'Leituras para o',
  titleAccent: 'empresário',
};

export const ARTIGOS: Artigo[] = [
  {
    slug: 'mei-ou-me-quando-migrar',
    categoria: 'Empresarial',
    titulo: 'MEI ou ME: quando migrar?',
    tituloEnfase: 'migrar',
    descricao:
      'Quando o MEI deixa de caber e vale virar ME: limites de faturamento, o que muda no Simples Nacional e como antecipar a migração sem recálculo retroativo de impostos.',
    data: '12 · Jul · 2026',
    dataISO: '2026-07-12',
    tempoLeitura: '6 min',
    imagem: IMAGENS.empresarial,
    imagemPosition: 'center 30%',
    imagemAlt: '',
    blocos: [
      {
        tipo: 'paragrafo',
        capitular: true,
        texto:
          'O MEI foi desenhado para o começo: um CNPJ simples, imposto fixo mensal e quase nenhuma burocracia. O problema é que negócio bom cresce — e o enquadramento que protegia passa a limitar. Saber a hora de virar ME é a diferença entre uma transição planejada e um recálculo retroativo de impostos.',
      },
      { tipo: 'subtitulo', texto: 'Os limites que o MEI não pode ignorar' },
      {
        tipo: 'paragrafo',
        texto:
          'O desenquadramento não é uma escolha — é consequência. Você deixa de caber no MEI quando qualquer um destes pontos acontece:',
      },
      {
        tipo: 'lista',
        itens: [
          'Faturamento acima de **R$ 81 mil no ano** (proporcional no ano de abertura)',
          'Contratação de mais de um funcionário',
          'Entrada de sócio ou abertura de filial',
          'Exercício de atividade não permitida ao MEI',
        ],
      },
      { tipo: 'subtitulo', texto: 'O que muda quando você vira ME' },
      {
        tipo: 'paragrafo',
        texto:
          'A ME abre espaço: teto de R$ 360 mil no Simples Nacional, quantos funcionários a operação pedir, emissão de notas sem trava e acesso real a crédito PJ. Em troca, entram obrigações que o MEI não tinha — folha estruturada, declarações mensais e contabilidade formal.',
      },
      {
        tipo: 'citacao',
        texto: 'Migrar no momento certo custa menos do que ser desenquadrado de ofício pela Receita.',
        autor: 'Euripedes Jr · CRC TO 2431',
      },
      {
        tipo: 'paragrafo',
        texto:
          'Por isso a decisão não deve esperar o limite estourar. O acompanhamento mensal do faturamento mostra, com meses de antecedência, quando a migração se paga.',
      },
      {
        tipo: 'destaque',
        titulo: 'Na prática',
        texto:
          'Quem excede o teto em até 20% (R$ 97,2 mil) paga um DAS complementar e migra em janeiro do ano seguinte. Quem passa de 20% é desenquadrado com efeito retroativo a janeiro do próprio ano — com imposto recalculado sobre tudo o que já faturou.',
      },
      { tipo: 'subtitulo', texto: 'Quando antecipar a migração' },
      {
        tipo: 'paragrafo',
        texto:
          'Três sinais de que vale migrar antes do teto: margem para contratar o segundo funcionário, clientes PJ que exigem nota com retenções, e faturamento médio mensal acima de R$ 6 mil com tendência de alta. Nesses cenários, a ME no Simples costuma custar menos do que parece — e destrava o crescimento.',
      },
      {
        tipo: 'paragrafo',
        nota: true,
        texto: 'Conteúdo informativo — cada caso pede análise individual do enquadramento.',
      },
    ],
  },
  {
    slug: 'equiparacao-hospitalar',
    categoria: 'Saúde',
    titulo: 'Equiparação hospitalar: o que sua clínica paga a mais',
    descricao:
      'Como a equiparação hospitalar pode reduzir a carga tributária de clínicas e laboratórios — e os requisitos para se enquadrar.',
    data: '05 · Jul · 2026',
    dataISO: '2026-07-05',
    tempoLeitura: '5 min',
    imagem: IMAGENS.clinicas,
    imagemPosition: 'center 65%',
    imagemAlt: '',
    blocos: emBreve('equiparação hospitalar'),
  },
  {
    slug: 'itr-2026',
    categoria: 'Rural',
    titulo: 'ITR 2026: os erros que custam caro ao produtor',
    descricao:
      'Os erros mais comuns na declaração do ITR 2026 e como o produtor rural pode evitá-los antes do prazo.',
    data: '28 · Jun · 2026',
    dataISO: '2026-06-28',
    tempoLeitura: '5 min',
    imagem: IMAGENS.rural,
    imagemPosition: 'center 20%',
    imagemAlt: '',
    blocos: emBreve('o ITR 2026'),
  },
];

export const getArtigo = (slug: string): Artigo | undefined =>
  ARTIGOS.find((a) => a.slug === slug);

/** Outros artigos (para o bloco "Continue lendo"), na ordem, exceto o atual. */
export const artigosRelacionados = (slug: string, limite = 2): Artigo[] =>
  ARTIGOS.filter((a) => a.slug !== slug).slice(0, limite);
