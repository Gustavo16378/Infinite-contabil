// Tipos compartilhados da camada de dados (v2).
// Regime é consumido por obrigacoes.ts; Bloco por artigos.ts.

/** Regimes tributários — usados nas tabs e no filtro da seção Obrigações. */
export type Regime = 'mei' | 'simples' | 'presumido';

/**
 * Bloco tipado do corpo de um artigo (união discriminada por `tipo`).
 * Ênfase inline (negrito) em `texto`/`itens` é escrita com marcador `**...**`
 * e resolvida pelo renderer da página de artigo.
 */
export type Bloco =
  | { tipo: 'paragrafo'; texto: string; capitular?: boolean; nota?: boolean }
  | { tipo: 'subtitulo'; texto: string }
  | { tipo: 'citacao'; texto: string; autor?: string }
  | { tipo: 'lista'; itens: string[] }
  | { tipo: 'destaque'; titulo: string; texto: string };
