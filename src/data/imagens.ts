// Fonte única das imagens (Unsplash) usadas nas seções e reaproveitadas pelos
// cards de Artigos com crop distinto.
// Regra: nenhuma imagem FULL-BLEED de seção (hero, Perícia, CTA) se repete.
// As imagens das Frentes são painéis (não full-bleed) e PODEM ser reusadas pelos
// cards de Artigos, com aspect-ratio/object-position diferentes.

const unsplash = (id: string, w = 1600): string =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const IMAGENS = {
  // Full-bleed do hero (foto do protótipo, sem blur).
  heroArquitetura: unsplash('photo-1450101499163-c8848c66ca85', 1920),
  // Painéis das Frentes (reutilizados pelos cards de Artigos com outro crop).
  empresarial: unsplash('photo-1497366216548-37526070297c'),
  clinicas: unsplash('photo-1538108149393-fbbd81895907'),
  rural: unsplash('photo-1500382017468-9049fed747ef'),
  // Perícia = estátua da Justiça (full-bleed, não se repete).
  pericia: unsplash('photo-1589829545856-d10d557cf95f'),
} as const;
