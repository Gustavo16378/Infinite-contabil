# Infinite Contábil

Site institucional da **Infinite Contábil** — escritório de contabilidade e perícia contábil em Palmas–TO (Euripedes Jr, CRC TO 2431). Estética dark luxury editorial: charcoal profundo, dourado cor-mãe `#9E6302` com apoio caramelo `#C99753`, serifada _Fraunces_ para títulos e _Archivo_ para o corpo.

Os protótipos navegáveis que originaram o layout, a paleta, a tipografia e as animações não são mais versionados — permanecem recuperáveis no histórico (`git show 8a3029c:prototipo.html`, `git show ae78a22:artigo-mei-ou-me.html`). A fonte da verdade atual é o código em `src/`.

## Stack

- **Vite** + **React 18** + **TypeScript** (strict)
- **react-router-dom** 6 (home `/` + página de artigo `/artigos/:slug`)
- **Tailwind CSS** 3
- Deploy alvo: **Cloudflare Pages** (build estático → `dist`, com SPA fallback)

## Rodando localmente

```bash
npm install
npm run dev        # servidor de desenvolvimento (http://localhost:5173)
npm run build      # build de produção em /dist (tsc -b && vite build)
npm run preview    # pré-visualiza o build de produção
npm run typecheck  # checagem de tipos sem emitir
```

## Arquitetura

Todo o conteúdo textual vive tipado em [`src/data/`](src/data/) — os componentes **nunca** hardcodam texto.

```
src/
  data/            Conteúdo tipado: site, contato, hero, marquee, frentes,
                   segmentos, obrigacoes, depoimento, contador, metodo, faq,
                   alcance, localizacao, cta, artigos, imagens, types
  hooks/           useScrollDirection, useReveal, useCounters, useParallax,
                   usePrefersReducedMotion, useDocumentMeta
  lib/             scroll.ts (salto instantâneo até âncoras),
                   anchorHref.ts (links de âncora route-aware)
  components/
    ui/            Logo, Diamond, SectionEyebrow, InfinityMark, GoldButton
    layout/        Navbar, MobileMenu (portal), Footer
    sections/      Hero, Marquee, Frentes (+ FrentePanel), ParaQuem,
                   Obrigacoes, Depoimento, Contador, Metodo,
                   Alcance (+ MapaTocantins), Artigos, FAQ (+ FaqItem),
                   Localizacao, CtaFinal
  pages/           Home (one-page v2), Artigo (/artigos/:slug)
  App.tsx          Rotas: / (Home) e /artigos/:slug (Artigo)
  main.tsx         Entrada React (BrowserRouter + StrictMode)
  index.css        Tokens (:root), base, keyframes, utilitários, responsivo
public/           Publicado como está — nada aqui além do que o site serve
  _redirects       SPA fallback do Cloudflare (/* /index.html 200)
  favicon.svg, apple-touch-icon.svg, og-image.jpg
scripts/          Ferramentas de build — NÃO vão para dist/
  gen-og.mjs, og-image.svg (fonte do OG image)
```

### Tokens de cor (contraste)

Definidos em `:root` (em [`src/index.css`](src/index.css)) e espelhados no [`tailwind.config.js`](tailwind.config.js):
`--gold #9E6302` (cor-mãe, **decorativa**: filetes, bordas, números/ícones grandes, scrollbar) e `--gold-bright #C99753` (caramelo, **texto dourado pequeno** — eyebrows, labels, categorias, links — e acentos). Em fundo creme: `--gold-ink` (numerais) e `--caramel-ink` (apoio). A regra existe por acessibilidade: o dourado escuro sobre charcoal não tem contraste suficiente para texto pequeno.

### Roteamento e âncoras

A home é uma página só (`/`) com âncoras (`#atuacao`, `#para-quem`, `#obrigacoes`, …). A página de artigo vive em `/artigos/:slug`. Os links da navbar/rodapé são _route-aware_ ([`anchorHref.ts`](src/lib/anchorHref.ts)): na home saltam instantaneamente para a âncora; a partir de um artigo, navegam para `/#secao` e a Home rola até a âncora após montar. O deep-link/refresh de `/artigos/:slug` depende do `_redirects` (abaixo).

### Ponto único de contato

WhatsApp e demais canais centralizados em [`src/data/contato.ts`](src/data/contato.ts) (`https://wa.me/556399661444`), com o helper `waLink(texto)` para CTAs com mensagem pré-preenchida.

### Acessibilidade e movimento

Reveals, contadores, parallax, marquee e as animações do mapa do Tocantins (pulso de Palmas, linhas tracejadas) respeitam `prefers-reduced-motion`. FAQ é accordion acessível (`button` + `aria-expanded`); o `<MapaTocantins />` tem `role="img"` + `aria-label`. SEO da rota de artigo é dinâmico via [`useDocumentMeta`](src/hooks/useDocumentMeta.ts) (`title`, `description`, `canonical`, Open Graph), restaurando os valores institucionais ao voltar para a home.

## Geração do OG image

O `public/og-image.jpg` (1200×630) já está versionado. Para regenerá-lo a partir de `scripts/og-image.svg` (o SVG-fonte fica fora de `public/` justamente para não ser publicado):

```bash
npm i -D sharp
npm run gen:og
```

## Deploy no Cloudflare Pages

O `public/_redirects` (`/* /index.html 200`) é copiado para `dist/` no build e faz o **SPA fallback** — sem ele, abrir/atualizar `/artigos/:slug` direto retorna 404.

### Via dashboard (Git)

1. Faça push do repositório para o GitHub/GitLab.
2. No painel do Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** e selecione o repositório.
3. Configure o build:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables:** `NODE_VERSION = 20` (ou 18+)
4. **Save and Deploy.** Cada push na branch de produção gera um novo deploy.

### Via Wrangler (CLI)

```bash
npm install -g wrangler
npm run build
wrangler pages deploy dist --project-name infinite-contabil
```

## Pendências após o deploy

- **URL de produção** configurada como `https://infinite-contabil.pages.dev` em [`index.html`](index.html) (canonical, `og:url`, `og:image`, `twitter:image`) e nos canonicais de artigo. Ao migrar para o domínio definitivo (ex.: `infinitecontabil.com.br`), atualizar esses pontos.
- **Validar com o cliente**: endereço completo e horário de atendimento (placeholder em [`src/data/contato.ts`](src/data/contato.ts)); os depoimentos e o retrato do contador (ilustrativos).
- **Artigos**: `mei-ou-me-quando-migrar` está completo; `equiparacao-hospitalar` e `itr-2026` entram com blocos "em breve" — popular na rotina editorial mensal em [`src/data/artigos.ts`](src/data/artigos.ts).

> As vulnerabilidades reportadas por `npm audit` referem-se ao servidor de desenvolvimento (Vite/esbuild) e **não afetam** a saída estática publicada.

---

Site por [Gustavo Dev](https://gustavodev.dev).
