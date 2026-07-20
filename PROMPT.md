# PROMPT — Infinite Contábil (Claude Code)

Implemente o site **Infinite Contábil** em React a partir do protótipo navegável na raiz do projeto (`prototipo.html`). O protótipo é a referência visual e de conteúdo definitiva: replicar fielmente layout, paleta, tipografia, textos, espaçamentos e animações — não reinterpretar o design.

**Stack:** Vite + React + TypeScript + Tailwind CSS. Deploy alvo: Cloudflare Pages (build estático, `npm run build` → `dist`).

**Contexto do projeto:** site institucional one-page de um escritório de contabilidade em Palmas–TO (Euripedes Jr, CRC TO 2431). Estética dark luxury editorial: charcoal profundo (#1C1B1A–#232120), dourado da logo (#AE8340), off-white (#F2EFE9), serifada editorial para títulos (Fraunces via Google Fonts), sans limpa para corpo. Tom sobre tom, linhas douradas de 1px, muito respiro.

## Arquitetura (padrão obrigatório)

- Todo o conteúdo em arrays/objetos tipados em `/src/data` (ex.: `frentes.ts`, `numeros.ts`, `segmentos.ts`, `faq.ts`, `metodo.ts`, `contato.ts`, `site.ts` com metadados gerais). Componentes NUNCA hardcodam texto — tudo vem de `/data`.
- Componentes organizados por seção em `/src/components/sections`, componentes compartilhados em `/src/components/ui`.
- Assets (logo SVG, og-image, favicon) em `/public` e `/src/assets` conforme uso.

## Navbar (kit obrigatório, exatamente assim)

- Hook `useScrollDirection` próprio: navbar esconde no scroll down, reaparece no scroll up.
- Transições APENAS em `transition-[transform,background-color,backdrop-filter,border-color]` — NUNCA `transition-all`.
- Transparente no topo da página; ao rolar: background charcoal translúcido + `backdrop-blur`. `border-b` SEMPRE presente no DOM (transparente no topo, dourado sutil `rgba(174,131,64,.25)` ao rolar).
- Desktop: logo à esquerda, âncoras (Início, Atuação, Para quem, O contador, Método, FAQ, Localização, Contato — conforme protótipo + Localização), CTA WhatsApp destacado em dourado.
- Mobile: hambúrguer → menu fullscreen via `ReactDOM.createPortal` direto no `document.body`. Overlay z-index 9998, painel 9999, estilos inline no overlay e painel. Scroll lock iOS via `position: fixed` + `top: -${scrollY}px` no body (NUNCA `overflow: hidden`), restaurando a posição ao fechar. Links grandes em serifada, animação suave de entrada/saída, CTA WhatsApp fixo na base do menu.

## Seções (na ordem do protótipo)

1. **Hero** — fullscreen, imagem de fundo com overlay gradiente, eyebrow, headline gigante com itálico dourado ("Seu patrimônio, em ordem." conforme protótipo), sub, CTA WhatsApp, barra de credenciais na base, indicador de scroll animado.
2. **Em números** — contadores animados disparados por IntersectionObserver (valores em `/data/numeros.ts`, marcados com comentário `// PLACEHOLDER — validar com cliente`).
3. **Marquee** — faixa "Perícia · Empresarial · Rural · Clínicas" em outline dourado, animação CSS infinita, `aria-hidden`.
4. **Frentes de atuação** — 4 painéis altos (~70vh) com imagem parallax sutil, numeração editorial gigante em outline, título serifado, parágrafo, subserviços com marcador losango. Alternância esquerda/direita. Dados em `/data/frentes.ts`.
5. **Para quem** — grid de segmentos (`/data/segmentos.ts`).
6. **Depoimento** — citação grande em serifada itálica (marcar como placeholder).
7. **O contador** — retrato (placeholder duotone, será substituído), CRC, texto em primeira pessoa, citação destacada.
8. **Método** — 3 passos (Diagnóstico → Organização → Acompanhamento contínuo).
9. **FAQ** — accordion acessível (button + aria-expanded, ícone + rotacionando, animação de altura suave). Dados em `/data/faq.ts`. A resposta de "Quanto custa o honorário mensal?" deve ser neutra: honorário depende do porte e regime da empresa, convite ao diagnóstico — sem valores.
10. **Localização (NOVA — não existe no protótipo, criar no mesmo idioma visual):** título serifado "Onde estamos", endereço completo placeholder (Palmas–TO, a validar), horário de atendimento, iframe do Google Maps com wrapper de borda dourada 1px e filtro CSS (`grayscale(1) invert(0.9) contrast(0.9)` ou ajuste fino similar) para o mapa sentar na paleta charcoal, bloco lateral com endereço + WhatsApp + Instagram + botão "Como chegar" (link de rota do Google Maps). Lazy-load do iframe. Adicionar "Localização" na navbar (desktop e mobile).
11. **CTA final** — infinito dourado ao fundo, convite ao WhatsApp.
12. **Footer** — logo, CRC, Instagram (https://www.instagram.com/infinitecontabilto), WhatsApp, © 2026, e crédito: "Site por Gustavo Dev" → https://gustavodev.dev (pequeno, off-white com opacidade reduzida, hover dourado).

## Links

WhatsApp sempre https://wa.me/556399661444 (centralizado em `/data/contato.ts`). Âncoras com scroll suave.

## Animações

Reveal on scroll (fade + translate leve) via IntersectionObserver reutilizável, parallax sutil nas imagens das frentes, contadores, marquee. Respeitar `prefers-reduced-motion` desativando animações. Nada carnavalesco.

## Logo

Recriar/usar como SVG inline (dois losangos entrelaçados formando infinito — um contornado off-white, um preenchido dourado). Componente `<Logo />` parametrizável por tamanho.

## SEO e Link Preview (desde o primeiro commit)

No `index.html`:

- `<title>`: "Infinite Contábil — Contabilidade, Perícias e Cálculos em Palmas–TO"
- `<meta name="description">`: descrição com Euripedes Jr, CRC TO 2431, contabilidade empresarial, rural e clínicas em Palmas–TO.
- Open Graph completo: `og:title`, `og:description`, `og:type` website, `og:url` com placeholder `https://SUBSTITUIR-URL-PRODUCAO.com.br`, `og:image` → `/og-image.jpg` (GERAR o asset: 1200x630, fundo #1C1B1A, logo centralizada, tagline em serifada), `og:locale` pt_BR, `og:site_name` Infinite Contábil.
- Twitter Card: `summary_large_image` + title/description/image.
- `<link rel="canonical">` com o mesmo placeholder.
- Favicon SVG a partir da logo + fallback PNG + `apple-touch-icon`.
- Comentário `<!-- TODO: substituir URL de produção após deploy -->` em todos os pontos com placeholder.
- `lang="pt-BR"` no html.

## Imagens

O protótipo tem as imagens embutidas em base64. Se a extração for trabalhosa, usar diretamente estas URLs do Unsplash (todas verificadas, com `object-cover`):

- Hero: https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1920&auto=format&fit=crop
- Perícias e Cálculos: https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop
- Contabilidade Empresarial: https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop
- Contabilidade Rural: https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop
- Clínicas e Saúde: https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1600&auto=format&fit=crop
- Retrato placeholder: https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop
- Textura de apoio: https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=1920&auto=format&fit=crop
- CTA final (opcional): https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop

Todas com overlay charcoal e leve dessaturação para sentar na paleta tom sobre tom.

## Qualidade

- Mobile-first impecável — a apresentação ao cliente pode acontecer no celular.
- Imagens com `loading="lazy"` (exceto hero), `object-cover`, dimensões definidas para evitar layout shift.
- Semântica correta (header, main, section, footer, headings hierárquicos), contraste AA no que for texto funcional.
- Lighthouse alvo: 90+ em Performance, Accessibility, Best Practices e SEO.
- Zero warnings no console. Código limpo, componentes pequenos, tipos explícitos.

Ao final: `npm run build` funcionando e instruções de deploy no Cloudflare Pages no README.
