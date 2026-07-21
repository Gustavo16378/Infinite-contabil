// Seção Obrigações (NOVA, escura) — agenda fiscal com tabs por regime.
// Uma obrigação pode pertencer a vários regimes (ex.: FGTS Digital aos três).

import type { Regime } from './types';

export interface Obrigacao {
  /** Dia do mês (serifada gigante dourada no layout). */
  dia: string;
  obrigacao: string;
  competencia: string;
  publico: string;
  regimes: Regime[];
}

export interface RegimeTab {
  id: Regime;
  label: string;
}

export const OBRIGACOES_HEADING = {
  eyebrow: 'Agenda fiscal',
  title: 'Datas e obrigações',
  month: 'Julho · 2026',
  footnote: 'Calendário atualizado mensalmente pela Infinite Contábil.',
} as const;

export const REGIME_TABS: RegimeTab[] = [
  { id: 'mei', label: 'MEI' },
  { id: 'simples', label: 'Simples Nacional' },
  { id: 'presumido', label: 'Lucro Presumido' },
];

export const OBRIGACOES: Obrigacao[] = [
  { dia: '07', obrigacao: 'Pagamento de salários', competencia: 'Folha de junho/2026 — CLT', publico: 'Empresas com funcionários', regimes: ['simples', 'presumido'] },
  { dia: '15', obrigacao: 'EFD-Reinf', competencia: 'Eventos da competência junho/2026', publico: 'Tomadores de serviço com retenção', regimes: ['simples', 'presumido'] },
  { dia: '20', obrigacao: 'DAS-MEI', competencia: 'Guia mensal — competência junho/2026', publico: 'Microempreendedor individual', regimes: ['mei'] },
  { dia: '20', obrigacao: 'Relatório mensal de receitas brutas', competencia: 'Preenchimento e arquivo — junho/2026', publico: 'Microempreendedor individual', regimes: ['mei'] },
  { dia: '20', obrigacao: 'DAS — Simples Nacional', competencia: 'Competência junho/2026', publico: 'ME e EPP do Simples', regimes: ['simples'] },
  { dia: '20', obrigacao: 'FGTS Digital', competencia: 'Competência junho/2026', publico: 'Empregadores com funcionário', regimes: ['mei', 'simples', 'presumido'] },
  { dia: '25', obrigacao: 'DCTFWeb', competencia: 'Competência junho/2026', publico: 'Empregadores e contribuintes', regimes: ['simples', 'presumido'] },
  { dia: '25', obrigacao: 'DARF PIS/COFINS', competencia: 'Competência junho/2026', publico: 'Lucro Presumido', regimes: ['presumido'] },
  { dia: '31', obrigacao: 'DARF IRPJ e CSLL', competencia: '2º trimestre/2026 — quota única ou 1ª quota', publico: 'Lucro Presumido', regimes: ['presumido'] },
];

export const obrigacoesPorRegime = (regime: Regime): Obrigacao[] =>
  OBRIGACOES.filter((o) => o.regimes.includes(regime));
