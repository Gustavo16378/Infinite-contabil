// Salto instantâneo até uma âncora (sem rolagem suave), compensando a altura
// da navbar fixa (78px) para o título não ficar escondido atrás do header.
// As seções também têm `scroll-margin-top: 78px` para os links nativos.
const NAV_HEIGHT = 78;

export function scrollToAnchor(href: string): void {
  const el = document.querySelector(href);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
  window.scrollTo({ top, behavior: 'auto' });
}
